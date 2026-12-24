import React, { useMemo, useState } from 'react';
import { Download, Plus, Trash2, Pencil } from 'lucide-react';
import { ExpenseCategory, ExpenseItem, ExpenseStatus } from '../../types';
import { EXPENSE_CATEGORIES } from '../../data/catalog';
import { buildCsvContent, formatINR, summarizeBudget } from '../../utils/plannerMath';

interface BudgetPanelProps {
  targetBudgetInr: number;
  expenses: ExpenseItem[];
  onSave: (item: Omit<ExpenseItem, 'id' | 'ownerId'>, existingId?: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onSeedTemplate: () => Promise<void>;
}

export const BudgetPanel: React.FC<BudgetPanelProps> = ({
  targetBudgetInr,
  expenses,
  onSave,
  onDelete,
  onSeedTemplate,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('Tent & Canopy');
  const [plannedInr, setPlannedInr] = useState(50000);
  const [actualInr, setActualInr] = useState(0);
  const [status, setStatus] = useState<ExpenseStatus>('Planned');
  const [dueDate, setDueDate] = useState('');
  const [notes, setNotes] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const summary = useMemo(() => summarizeBudget(targetBudgetInr, expenses), [targetBudgetInr, expenses]);

  const visible =
    categoryFilter === 'All'
      ? expenses
      : expenses.filter((e) => e.category === categoryFilter);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Tent & Canopy');
    setPlannedInr(50000);
    setActualInr(0);
    setStatus('Planned');
    setDueDate('');
    setNotes('');
    setError('');
    setShowForm(false);
  };

  const startEdit = (item: ExpenseItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setCategory(item.category);
    setPlannedInr(item.plannedInr);
    setActualInr(item.actualInr);
    setStatus(item.status);
    setDueDate(item.dueDate);
    setNotes(item.notes);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter an expense title.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await onSave(
        {
          title: title.trim(),
          category,
          plannedInr: Math.max(0, Number(plannedInr) || 0),
          actualInr: Math.max(0, Number(actualInr) || 0),
          status,
          dueDate,
          notes: notes.trim(),
        },
        editingId || undefined,
      );
      resetForm();
    } catch {
      setError('Could not save expense item. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const exportCsv = () => {
    const csv = buildCsvContent(
      ['Title', 'Category', 'Planned (INR)', 'Actual (INR)', 'Status', 'Due Date', 'Notes'],
      expenses.map((e) => [e.title, e.category, e.plannedInr, e.actualInr, e.status, e.dueDate, e.notes]),
    );
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sanam-wedding-budget.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-semibold text-[#5C1022]">Budget Tracker (INR)</h2>
          <p className="text-sm text-[#665156] mt-0.5">Track planned allocations against actual payments across every wedding category.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {expenses.length > 0 && (
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#E5DAC9] bg-white text-sm text-[#241418] hover:bg-[#F2ECE1] cursor-pointer"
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
            Add Expense
          </button>
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E5DAC9] p-4">
          <p className="text-xs text-[#665156]">Target Budget</p>
          <p className="font-mono tabular-nums text-xl font-medium text-[#241418] mt-1">
            {formatINR(summary.totalBudget)}
          </p>
        </div>
        <div className="bg-white border border-[#E5DAC9] p-4">
          <p className="text-xs text-[#665156]">Total Planned</p>
          <p className="font-mono tabular-nums text-xl font-medium text-[#241418] mt-1">
            {formatINR(summary.totalPlanned)}
          </p>
        </div>
        <div className="bg-white border border-[#E5DAC9] p-4">
          <p className="text-xs text-[#665156]">Actual Paid</p>
          <p className="font-mono tabular-nums text-xl font-medium text-[#5C1022] mt-1">
            {formatINR(summary.totalActual)}
          </p>
        </div>
        <div className="bg-white border border-[#E5DAC9] p-4">
          <p className="text-xs text-[#665156]">Remaining</p>
          <p
            className={`font-mono tabular-nums text-xl font-medium mt-1 ${
              summary.isOverBudget ? 'text-[#A61C2E]' : 'text-[#1F6B48]'
            }`}
          >
            {formatINR(summary.remainingFromTarget)}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      {summary.byCategory.length > 0 && (
        <div className="bg-white border border-[#E5DAC9] p-5 space-y-3">
          <h3 className="text-sm font-semibold text-[#241418]">Category Spend Breakdown</h3>
          <div className="space-y-3">
            {summary.byCategory.map((row) => {
              const pct = row.planned > 0 ? Math.min(100, Math.round((row.actual / row.planned) * 100)) : 0;
              const over = row.actual > row.planned && row.planned > 0;
              return (
                <div key={row.category}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#241418] font-medium">{row.category}</span>
                    <span className="font-mono tabular-nums text-[#665156]">
                      {formatINR(row.actual)} / {formatINR(row.planned)}
                      {over ? ' · Over budget' : ''}
                    </span>
                  </div>
                  <div className="h-2 bg-[#F2ECE1] overflow-hidden">
                    <div
                      className={`h-full ${over ? 'bg-[#A61C2E]' : 'bg-[#5C1022]'}`}
                      style={{ width: `${Math.max(row.actual > 0 ? 3 : 0, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add/Edit Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-[#5C1022]/40 p-6 space-y-4">
          <h3 className="font-display text-2xl font-semibold text-[#5C1022]">
            {editingId ? 'Edit Expense Item' : 'New Expense Item'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label htmlFor="exp-title" className="block text-xs font-medium text-[#665156] mb-1">Title *</label>
              <input
                id="exp-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Main Marquee Tent"
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm"
              />
            </div>
            <div>
              <label htmlFor="exp-cat" className="block text-xs font-medium text-[#665156] mb-1">Category</label>
              <select
                id="exp-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm"
              >
                {EXPENSE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="exp-status" className="block text-xs font-medium text-[#665156] mb-1">Status</label>
              <select
                id="exp-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as ExpenseStatus)}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm"
              >
                <option value="Planned">Planned</option>
                <option value="Advance Paid">Advance Paid</option>
                <option value="Settled">Settled</option>
              </select>
            </div>
            <div>
              <label htmlFor="exp-plan" className="block text-xs font-medium text-[#665156] mb-1">Planned (INR)</label>
              <input
                id="exp-plan"
                type="number"
                min={0}
                value={plannedInr}
                onChange={(e) => setPlannedInr(Number(e.target.value))}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="exp-act" className="block text-xs font-medium text-[#665156] mb-1">Actual Paid (INR)</label>
              <input
                id="exp-act"
                type="number"
                min={0}
                value={actualInr}
                onChange={(e) => setActualInr(Number(e.target.value))}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="exp-due" className="block text-xs font-medium text-[#665156] mb-1">Due Date</label>
              <input
                id="exp-due"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono"
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <label htmlFor="exp-notes" className="block text-xs font-medium text-[#665156] mb-1">Notes</label>
              <input
                id="exp-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Receipt info or payment milestone"
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm"
              />
            </div>
          </div>
          {error && <p role="alert" className="text-xs text-[#A61C2E]">{error}</p>}
          <div className="flex gap-2 justify-end">
            <button type="button" onClick={resetForm} className="px-4 py-2 border border-[#E5DAC9] text-sm cursor-pointer">
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] cursor-pointer"
            >
              {saving ? 'Saving...' : editingId ? 'Update Item' : 'Save Item'}
            </button>
          </div>
        </form>
      )}

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setCategoryFilter('All')}
          className={`px-3 py-1 text-xs font-medium cursor-pointer ${
            categoryFilter === 'All' ? 'bg-[#5C1022] text-white' : 'bg-[#F2ECE1] text-[#241418]'
          }`}
        >
          All ({expenses.length})
        </button>
        {EXPENSE_CATEGORIES.filter((c) => expenses.some((e) => e.category === c)).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategoryFilter(c)}
            className={`px-3 py-1 text-xs font-medium cursor-pointer ${
              categoryFilter === c ? 'bg-[#5C1022] text-white' : 'bg-[#F2ECE1] text-[#241418]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Table or Empty State */}
      {expenses.length === 0 ? (
        <div className="bg-white border border-[#E5DAC9] p-12 text-center">
          <h3 className="font-display text-2xl font-semibold text-[#5C1022]">No budget items yet</h3>
          <p className="text-sm text-[#665156] mt-2 max-w-md mx-auto">
            Add your first wedding expense manually or load a recommended Kangra wedding starter template scaled to your target budget.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onSeedTemplate}
              className="px-5 py-2.5 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] cursor-pointer"
            >
              Load Starter Budget Template
            </button>
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="px-5 py-2.5 border border-[#E5DAC9] text-sm font-medium cursor-pointer"
            >
              Add Single Expense
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#E5DAC9] overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-[#E5DAC9] bg-[#F2ECE1]/60 text-xs text-[#665156]">
                <th className="py-3 px-4 font-medium">Item</th>
                <th className="py-3 px-4 font-medium">Category</th>
                <th className="py-3 px-4 font-medium text-right">Planned</th>
                <th className="py-3 px-4 font-medium text-right">Actual</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((item) => (
                <tr key={item.id} className="border-b last:border-b-0 border-[#E5DAC9]/60 hover:bg-[#FAF7F2]/60">
                  <td className="py-3 px-4">
                    <div className="font-medium text-[#241418]">{item.title}</div>
                    {item.notes && <div className="text-xs text-[#665156]">{item.notes}</div>}
                  </td>
                  <td className="py-3 px-4 text-xs text-[#665156] whitespace-nowrap">{item.category}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                    {formatINR(item.plannedInr)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-[#5C1022] whitespace-nowrap">
                    {formatINR(item.actualInr)}
                  </td>
                  <td className="py-3 px-4 text-xs whitespace-nowrap">
                    <span
                      className={
                        item.status === 'Settled'
                          ? 'text-[#1F6B48] font-medium'
                          : item.status === 'Advance Paid'
                            ? 'text-[#A66A14] font-medium'
                            : 'text-[#665156]'
                      }
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      aria-label={`Edit ${item.title}`}
                      onClick={() => startEdit(item)}
                      className="p-1.5 text-[#665156] hover:text-[#5C1022] cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${item.title}`}
                      onClick={() => onDelete(item.id)}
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
