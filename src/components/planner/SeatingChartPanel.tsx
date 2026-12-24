import React, { useMemo, useRef, useState } from 'react';
import { Plus, Trash2, Printer } from 'lucide-react';
import { GuestRecord, SeatingTable, TableShape } from '../../types';
import {
  canAssignGuestToTable,
  clampCoordinate,
  getTableOccupancy,
} from '../../utils/plannerMath';

interface SeatingChartPanelProps {
  tables: SeatingTable[];
  guests: GuestRecord[];
  onSaveTable: (table: Omit<SeatingTable, 'id' | 'ownerId'>, existingId?: string) => Promise<void>;
  onDeleteTable: (tableId: string, seatedGuestIds: string[]) => Promise<void>;
  onAssignGuest: (guest: GuestRecord, tableId: string) => Promise<void>;
}

const ROOM_W = 860;
const ROOM_H = 520;

export const SeatingChartPanel: React.FC<SeatingChartPanelProps> = ({
  tables,
  guests,
  onSaveTable,
  onDeleteTable,
  onAssignGuest,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [newLabel, setNewLabel] = useState('');
  const [newShape, setNewShape] = useState<TableShape>('Round');
  const [newCapacity, setNewCapacity] = useState(8);
  const [feedback, setFeedback] = useState('');
  const [dragState, setDragState] = useState<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    curX: number;
    curY: number;
  } | null>(null);

  const boardRef = useRef<HTMLDivElement>(null);

  const selectedTable = useMemo(
    () => tables.find((t) => t.id === selectedId) || null,
    [tables, selectedId],
  );

  const seatedAtSelected = useMemo(
    () => (selectedId ? guests.filter((g) => g.tableId === selectedId && g.rsvp !== 'Declined') : []),
    [guests, selectedId],
  );

  const unassignedEligible = useMemo(
    () => guests.filter((g) => !g.tableId && g.rsvp !== 'Declined'),
    [guests],
  );

  const totalSeats = tables.reduce((s, t) => s + t.capacity, 0);
  const totalOccupied = guests
    .filter((g) => g.tableId && g.rsvp !== 'Declined')
    .reduce((s, g) => s + g.partySize, 0);

  const handleAddTable = async (e: React.FormEvent) => {
    e.preventDefault();
    const label = newLabel.trim() || `Table ${tables.length + 1}`;
    const col = tables.length % 4;
    const row = Math.floor(tables.length / 4);
    await onSaveTable({
      label,
      shape: newShape,
      capacity: Math.max(2, Math.min(30, Number(newCapacity) || 8)),
      x: clampCoordinate(110 + col * 190, 60, ROOM_W - 80),
      y: clampCoordinate(120 + row * 150, 60, ROOM_H - 80),
    });
    setNewLabel('');
  };

  const handlePointerDown = (e: React.PointerEvent, table: SeatingTable) => {
    if (!boardRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setSelectedId(table.id);
    setFeedback('');
    setDragState({
      id: table.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: table.x,
      origY: table.y,
      curX: table.x,
      curY: table.y,
    });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragState || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const scaleX = ROOM_W / rect.width;
    const scaleY = ROOM_H / rect.height;
    const dx = (e.clientX - dragState.startX) * scaleX;
    const dy = (e.clientY - dragState.startY) * scaleY;
    const snappedX = Math.round((dragState.origX + dx) / 10) * 10;
    const snappedY = Math.round((dragState.origY + dy) / 10) * 10;
    setDragState({
      ...dragState,
      curX: clampCoordinate(snappedX, 50, ROOM_W - 50),
      curY: clampCoordinate(snappedY, 50, ROOM_H - 50),
    });
  };

  const handlePointerUp = async () => {
    if (!dragState) return;
    const tbl = tables.find((t) => t.id === dragState.id);
    const { curX, curY, origX, origY } = dragState;
    setDragState(null);
    if (tbl && (curX !== origX || curY !== origY)) {
      await onSaveTable(
        {
          label: tbl.label,
          shape: tbl.shape,
          capacity: tbl.capacity,
          x: curX,
          y: curY,
        },
        tbl.id,
      );
    }
  };

  const tryAssign = async (guest: GuestRecord) => {
    if (!selectedTable) return;
    const check = canAssignGuestToTable(guest, selectedTable, guests);
    if (!check.allowed) {
      setFeedback(check.reason || 'Cannot assign guest to this table.');
      return;
    }
    setFeedback('');
    await onAssignGuest(guest, selectedTable.id);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 no-print">
        <div>
          <h2 className="font-display text-3xl font-semibold text-[#5C1022]">Interactive Seating Chart Builder</h2>
          <p className="text-sm text-[#665156] mt-0.5">
            Drag tables onto the tent floor plan, then click any table to assign confirmed guests.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-[#665156]">
          <span className="font-mono tabular-nums text-[#241418]">
            {totalOccupied} / {totalSeats} seats filled
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#E5DAC9] bg-white text-sm text-[#241418] hover:bg-[#F2ECE1] cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Print Layout
          </button>
        </div>
      </div>

      {/* Add table toolbar */}
      <form
        onSubmit={handleAddTable}
        className="bg-white border border-[#E5DAC9] p-4 flex flex-wrap items-end gap-3 no-print"
      >
        <div className="flex-1 min-w-[160px]">
          <label htmlFor="tbl-label" className="block text-xs font-medium text-[#665156] mb-1">Table Name</label>
          <input
            id="tbl-label"
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder={`e.g., Table ${tables.length + 1}`}
            className="w-full px-3 py-2 border border-[#E5DAC9] text-sm"
          />
        </div>
        <div>
          <label htmlFor="tbl-shape" className="block text-xs font-medium text-[#665156] mb-1">Shape</label>
          <select
            id="tbl-shape"
            value={newShape}
            onChange={(e) => setNewShape(e.target.value as TableShape)}
            className="px-3 py-2 border border-[#E5DAC9] text-sm"
          >
            <option value="Round">Round Table</option>
            <option value="Rectangle">Banquet Rectangle</option>
            <option value="Stage">Mandap / VIP Stage</option>
          </select>
        </div>
        <div className="w-28">
          <label htmlFor="tbl-cap" className="block text-xs font-medium text-[#665156] mb-1">Seats</label>
          <input
            id="tbl-cap"
            type="number"
            min={2}
            max={30}
            value={newCapacity}
            onChange={(e) => setNewCapacity(Number(e.target.value))}
            className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono tabular-nums"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Table
        </button>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Floor Plan Canvas */}
        <div className="lg:col-span-8 bg-white border border-[#E5DAC9] p-4">
          <div className="flex justify-between items-center text-xs text-[#665156] mb-2">
            <span>Tent Floor Plan (drag to reposition)</span>
            <span>86 ft × 52 ft view</span>
          </div>

          <div
            ref={boardRef}
            data-testid="seating-floor-plan"
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative w-full aspect-[860/520] bg-[#FAF7F2] border border-[#E5DAC9] overflow-hidden select-none touch-none"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(92,16,34,0.12) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          >
            {tables.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center pointer-events-none">
                <div>
                  <p className="font-display text-2xl text-[#5C1022]">Add your first table above</p>
                  <p className="text-xs text-[#665156] mt-1">Arrange round tables, banquet rows, and the VIP stage.</p>
                </div>
              </div>
            )}

            {tables.map((t) => {
              const isDragging = dragState?.id === t.id;
              const x = isDragging ? dragState.curX : t.x;
              const y = isDragging ? dragState.curY : t.y;
              const occ = getTableOccupancy(t.id, guests);
              const full = occ >= t.capacity;
              const selected = selectedId === t.id;

              const leftPct = (x / ROOM_W) * 100;
              const topPct = (y / ROOM_H) * 100;

              const shapeClass =
                t.shape === 'Round'
                  ? 'w-24 h-24 rounded-full'
                  : t.shape === 'Stage'
                    ? 'w-44 h-16 rounded-sm'
                    : 'w-32 h-16 rounded-sm';

              return (
                <button
                  key={t.id}
                  type="button"
                  onPointerDown={(e) => handlePointerDown(e, t)}
                  onClick={() => setSelectedId(t.id)}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  aria-label={`${t.label}, ${occ} of ${t.capacity} seats`}
                  className={`absolute ${shapeClass} flex flex-col items-center justify-center p-2 text-center border transition-shadow cursor-grab active:cursor-grabbing ${
                    t.shape === 'Stage'
                      ? 'bg-[#5C1022] text-white border-[#B88A3B]'
                      : full
                        ? 'bg-[#F2ECE1] text-[#5C1022] border-[#5C1022]'
                        : 'bg-white text-[#241418] border-[#B88A3B]/60'
                  } ${selected ? 'ring-2 ring-[#5C1022] ring-offset-2' : 'hover:shadow-md'}`}
                >
                  <span className="text-xs font-semibold leading-tight truncate max-w-full">
                    {t.label}
                  </span>
                  <span
                    className={`font-mono tabular-nums text-[11px] mt-0.5 ${
                      t.shape === 'Stage' ? 'text-[#E9D9B7]' : full ? 'text-[#A61C2E]' : 'text-[#665156]'
                    }`}
                  >
                    {occ}/{t.capacity}{full ? ' full' : ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Assignment Drawer */}
        <aside className="lg:col-span-4 bg-white border border-[#E5DAC9] p-5 space-y-5 no-print">
          {!selectedTable ? (
            <div className="py-8 text-center">
              <h3 className="font-display text-2xl font-semibold text-[#5C1022]">Select a table</h3>
              <p className="text-xs text-[#665156] mt-2 leading-relaxed">
                Click any table on the floor plan to assign guests, check remaining seat capacity, or remove the table.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#E5DAC9]">
                <div>
                  <p className="text-xs text-[#665156]">{selectedTable.shape}</p>
                  <h3 className="font-display text-2xl font-semibold text-[#5C1022]">
                    {selectedTable.label}
                  </h3>
                  <p className="font-mono tabular-nums text-xs text-[#241418] mt-1">
                    {getTableOccupancy(selectedTable.id, guests)} / {selectedTable.capacity} seats occupied
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${selectedTable.label}`}
                  onClick={() => {
                    const seatedIds = seatedAtSelected.map((g) => g.id);
                    onDeleteTable(selectedTable.id, seatedIds);
                    setSelectedId(null);
                  }}
                  className="p-2 text-[#665156] hover:text-[#A61C2E] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {feedback && (
                <p role="alert" className="text-xs text-[#A61C2E] bg-[#A61C2E]/8 border border-[#A61C2E]/30 px-3 py-2">
                  {feedback}
                </p>
              )}

              <div>
                <h4 className="text-xs font-semibold text-[#241418] mb-2">
                  Seated here ({seatedAtSelected.length})
                </h4>
                {seatedAtSelected.length === 0 ? (
                  <p className="text-xs text-[#665156]">No guests assigned yet.</p>
                ) : (
                  <ul className="space-y-1.5">
                    {seatedAtSelected.map((g) => (
                      <li
                        key={g.id}
                        className="flex items-center justify-between gap-2 text-xs py-1.5 border-b border-[#E5DAC9]/60"
                      >
                        <span className="text-[#241418] truncate">
                          {g.name} <span className="text-[#665156] font-mono">({g.partySize})</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => onAssignGuest(g, '')}
                          className="text-[#A61C2E] hover:underline shrink-0 cursor-pointer"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-3 border-t border-[#E5DAC9]">
                <h4 className="text-xs font-semibold text-[#241418] mb-2">
                  Unseated guests ({unassignedEligible.length})
                </h4>
                {unassignedEligible.length === 0 ? (
                  <p className="text-xs text-[#665156]">All confirmed/pending guests are seated or add more in Guest Management.</p>
                ) : (
                  <ul className="space-y-1.5 max-h-56 overflow-y-auto">
                    {unassignedEligible.map((g) => (
                      <li
                        key={g.id}
                        className="flex items-center justify-between gap-2 text-xs py-1.5 border-b border-[#E5DAC9]/60"
                      >
                        <span className="text-[#241418] truncate">
                          {g.name} <span className="text-[#665156] font-mono">({g.partySize})</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => tryAssign(g)}
                          className="text-[#5C1022] font-medium hover:underline shrink-0 cursor-pointer"
                        >
                          Seat here
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
};
