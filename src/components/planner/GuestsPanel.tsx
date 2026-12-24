import React, { useMemo, useState } from 'react';
import { Download, Plus, Trash2, Pencil } from 'lucide-react';
import { GuestRecord, GuestRsvp, GuestSide, MealPreference, SeatingTable } from '../../types';
import { buildCsvContent, summarizeGuests } from '../../utils/plannerMath';

interface GuestsPanelProps {
  guests: GuestRecord[];
  tables: SeatingTable[];
  onSave: (guest: Omit<GuestRecord, 'id' | 'ownerId'>, existingId?: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export const GuestsPanel: React.FC<GuestsPanelProps> = ({ guests, tables, onSave, onDelete }) => {
  const [search, setSearch] = useState('');
  const [rsvpFilter, setRsvpFilter] = useState<string>('All');
  const [sideFilter, setSideFilter] = useState<string>('All');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [side, setSide] = useState<GuestSide>('Bride');
  const [phone, setPhone] = useState('');
  const [rsvp, setRsvp] = useState<GuestRsvp>('Pending');
  const [meal, setMeal] = useState<MealPreference>('Veg');
  const [partySize, setPartySize] = useState(2);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const summary = useMemo(() => summarizeGuests(guests), [guests]);
  const tableNameById = useMemo(() => {
    const map = new Map<string, string>();
    tables.forEach((t) => map.set(t.id, t.label));
    return map;
  }, [tables]);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return guests.filter((g) => {
      if (rsvpFilter !== 'All' && g.rsvp !== rsvpFilter) return false;
      if (sideFilter !== 'All' && g.side !== sideFilter) return false;
      if (q && !g.name.toLowerCase().includes(q) && !g.phone.includes(q)) return false;
      return true;
    });
  }, [guests, search, rsvpFilter, sideFilter]);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setSide('Bride');
    setPhone('');
    setRsvp('Pending');
    setMeal('Veg');
    setPartySize(2);
    setNotes('');
    setShowForm(false);
  };

  const startEdit = (g: GuestRecord) => {
    setEditingId(g.id);
    setName(g.name);
    setSide(g.side);
    setPhone(g.phone);
    setRsvp(g.rsvp);
    setMeal(g.meal);
    setPartySize(g.partySize);
    setNotes(g.notes);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      const existing = editingId ? guests.find((g) => g.id === editingId) : undefined;
      await onSave(
        {
          name: name.trim(),
          side,
          phone: phone.trim(),
          rsvp,
          meal,
          partySize: Math.max(1, Math.min(20, Number(partySize) || 1)),
          tableId: rsvp === 'Declined' ? '' : existing?.tableId || '',
          notes: notes.trim(),
        },
        editingId || undefined,
      );
      resetForm();
    } finally {
      setSaving(false);
    }
  };

  const quickToggleRsvp = async (g: GuestRecord, next: GuestRsvp) => {
    await onSave(
      {
        name: g.name,
        side: g.side,
        phone: g.phone,
        rsvp: next,
        meal: g.meal,
        partySize: g.partySize,
        tableId: next === 'Declined' ? '' : g.tableId,
        notes: g.notes,
      },
      g.id,
    );
  };

  const exportCsv = () => {
    const csv = buildCsvContent(
      ['Guest / Family', 'Side', 'Phone', 'RSVP', 'Meal', 'Party Size', 'Table', 'Notes'],
      guests.map((g) => [
        g.name,
        g.side,
        g.phone,
        g.rsvp,
        g.meal,
        g.partySize,
        tableNameById.get(g.tableId) || 'Unseated',
        g.notes,
      ]),
    );
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sanam-wedding-guests.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-semibold text-[#5C1022]">Guest Management</h2>
          <p className="text-sm text-[#665156] mt-0.5">Manage invitations, family sides, RSVPs, meals, and seating links.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {guests.length > 0 && (
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#E5DAC9] bg-white text-sm hover:bg-[#F2ECE1] cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Guest
          </button>
        </div>
      </div>

      {/* Headcount Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E5DAC9] p-4">
          <p className="text-xs text-[#665156]">Total Invited Heads</p>
          <p className="font-mono tabular-nums text-xl font-medium text-[#241418] mt-1">
            {summary.totalHeadcount}
          </p>
          <p className="text-xs text-[#665156] mt-0.5">{summary.invitations} family entries</p>
        </div>
        <div className="bg-white border border-[#E5DAC9] p-4">
          <p className="text-xs text-[#665156]">Confirmed</p>
          <p className="font-mono tabular-nums text-xl font-medium text-[#1F6B48] mt-1">
            {summary.confirmedGuests}
          </p>
          <p className="text-xs text-[#665156] mt-0.5">{summary.seatedGuests} seated</p>
        </div>
        <div className="bg-white border border-[#E5DAC9] p-4">
          <p className="text-xs text-[#665156]">Pending / Declined</p>
          <p className="font-mono tabular-nums text-xl font-medium text-[#A66A14] mt-1">
            {summary.pendingGuests} / {summary.declinedGuests}
          </p>
        </div>
        <div className="bg-white border border-[#E5DAC9] p-4">
          <p className="text-xs text-[#665156]">Confirmed Meals</p>
          <p className="font-mono tabular-nums text-xs text-[#241418] mt-2 leading-relaxed">
            Veg {summary.meals.veg} · Jain {summary.meals.jain} · Non-Veg {summary.meals.nonVeg}
          </p>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-[#5C1022]/40 p-6 space-y-4">
          <h3 className="font-display text-2xl font-semibold text-[#5C1022]">
            {editingId ? 'Edit Guest Entry' : 'Add Guest or Family'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label htmlFor="gst-name" className="block text-xs font-medium text-[#665156] mb-1">Full Name / Family *</label>
              <input
                id="gst-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Katoch Family"
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm"
              />
            </div>
            <div>
              <label htmlFor="gst-side" className="block text-xs font-medium text-[#665156] mb-1">Family Side</label>
              <select
                id="gst-side"
                value={side}
                onChange={(e) => setSide(e.target.value as GuestSide)}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm"
              >
                <option value="Bride">Bride</option>
                <option value="Groom">Groom</option>
                <option value="Mutual">Mutual</option>
              </select>
            </div>
            <div>
              <label htmlFor="gst-party" className="block text-xs font-medium text-[#665156] mb-1">Party Size</label>
              <input
                id="gst-party"
                type="number"
                min={1}
                max={20}
                value={partySize}
                onChange={(e) => setPartySize(Number(e.target.value))}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="gst-rsvp" className="block text-xs font-medium text-[#665156] mb-1">RSVP Status</label>
              <select
                id="gst-rsvp"
                value={rsvp}
                onChange={(e) => setRsvp(e.target.value as GuestRsvp)}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm"
              >
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
                <option value="Declined">Declined</option>
              </select>
            </div>
            <div>
              <label htmlFor="gst-meal" className="block text-xs font-medium text-[#665156] mb-1">Meal Preference</label>
              <select
                id="gst-meal"
                value={meal}
                onChange={(e) => setMeal(e.target.value as MealPreference)}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm"
              >
                <option value="Veg">Veg</option>
                <option value="Jain">Jain</option>
                <option value="Non-Veg">Non-Veg</option>
              </select>
            </div>
            <div>
              <label htmlFor="gst-phone" className="block text-xs font-medium text-[#665156] mb-1">Phone (optional)</label>
              <input
                id="gst-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono"
              />
            </div>
          </div>
          <div className="flex gap-2 justify-end">
            <button type="button" onClick={resetForm} className="px-4 py-2 border border-[#E5DAC9] text-sm cursor-pointer">
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] cursor-pointer"
            >
              {saving ? 'Saving...' : editingId ? 'Update Guest' : 'Save Guest'}
            </button>
          </div>
        </form>
      )}

      {/* Search & Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          aria-label="Search guests"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search guest or phone..."
          className="px-3.5 py-2 border border-[#E5DAC9] bg-white text-sm min-w-[220px] flex-1 max-w-sm"
        />
        <select
          aria-label="Filter by RSVP status"
          value={rsvpFilter}
          onChange={(e) => setRsvpFilter(e.target.value)}
          className="px-3 py-2 border border-[#E5DAC9] bg-white text-sm"
        >
          <option value="All">All RSVPs</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Pending">Pending</option>
          <option value="Declined">Declined</option>
        </select>
        <select
          aria-label="Filter by family side"
          value={sideFilter}
          onChange={(e) => setSideFilter(e.target.value)}
          className="px-3 py-2 border border-[#E5DAC9] bg-white text-sm"
        >
          <option value="All">All Sides</option>
          <option value="Bride">Bride</option>
          <option value="Groom">Groom</option>
          <option value="Mutual">Mutual</option>
        </select>
      </div>

      {guests.length === 0 ? (
        <div className="bg-white border border-[#E5DAC9] p-12 text-center">
          <h3 className="font-display text-2xl font-semibold text-[#5C1022]">Your guest list is empty</h3>
          <p className="text-sm text-[#665156] mt-2">Add families and friends to track RSVPs, meal counts, and seating tables.</p>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="mt-5 px-5 py-2.5 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] cursor-pointer"
          >
            Add First Guest
          </button>
        </div>
      ) : (
        <div className="bg-white border border-[#E5DAC9] overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-[#E5DAC9] bg-[#F2ECE1]/60 text-xs text-[#665156]">
                <th className="py-3 px-4 font-medium">Guest / Family</th>
                <th className="py-3 px-4 font-medium">Side</th>
                <th className="py-3 px-4 font-medium text-right">Seats</th>
                <th className="py-3 px-4 font-medium">Meal</th>
                <th className="py-3 px-4 font-medium">Table</th>
                <th className="py-3 px-4 font-medium">RSVP</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((g) => (
                <tr key={g.id} className="border-b last:border-b-0 border-[#E5DAC9]/60 hover:bg-[#FAF7F2]/60">
                  <td className="py-3 px-4">
                    <div className="font-medium text-[#241418]">{g.name}</div>
                    {g.phone && <div className="text-xs font-mono text-[#665156]">{g.phone}</div>}
                  </td>
                  <td className="py-3 px-4 text-xs text-[#665156]">{g.side}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums">{g.partySize}</td>
                  <td className="py-3 px-4 text-xs text-[#665156]">{g.meal}</td>
                  <td className="py-3 px-4 text-xs text-[#241418]">
                    {g.tableId ? tableNameById.get(g.tableId) || 'Assigned' : '—'}
                  </td>
                  <td className="py-3 px-4">
                    <select
                      aria-label={`RSVP status for ${g.name}`}
                      value={g.rsvp}
                      onChange={(e) => quickToggleRsvp(g, e.target.value as GuestRsvp)}
                      className={`text-xs font-medium bg-transparent border border-[#E5DAC9] px-2 py-1 ${
                        g.rsvp === 'Confirmed'
                          ? 'text-[#1F6B48]'
                          : g.rsvp === 'Declined'
                            ? 'text-[#A61C2E]'
                            : 'text-[#A66A14]'
                      }`}
                    >
                      <option value="Confirmed">Confirmed</option>
                      <option value="Pending">Pending</option>
                      <option value="Declined">Declined</option>
                    </select>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      aria-label={`Edit ${g.name}`}
                      onClick={() => startEdit(g)}
                      className="p-1.5 text-[#665156] hover:text-[#5C1022] cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${g.name}`}
                      onClick={() => onDelete(g.id)}
                      className="p-1.5 text-[#665156] hover:text-[#A61C2E] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
