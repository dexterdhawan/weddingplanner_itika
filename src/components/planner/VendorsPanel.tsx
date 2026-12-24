import React, { useMemo, useState } from 'react';
import { Plus, Trash2, Pencil, Phone } from 'lucide-react';
import { VendorCategory, VendorRecord, VendorStatus } from '../../types';
import { VENDOR_CATEGORIES } from '../../data/catalog';
import { formatINR, summarizeVendors } from '../../utils/plannerMath';

interface VendorsPanelProps {
  vendors: VendorRecord[];
  onSave: (v: Omit<VendorRecord, 'id' | 'ownerId'>, existingId?: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export const VendorsPanel: React.FC<VendorsPanelProps> = ({ vendors, onSave, onDelete }) => {
  const [filter, setFilter] = useState<string>('All');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState<VendorCategory>('Tent & Light');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [quotedInr, setQuotedInr] = useState(100000);
  const [advanceInr, setAdvanceInr] = useState(0);
  const [status, setStatus] = useState<VendorStatus>('Shortlisted');
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const summary = useMemo(() => summarizeVendors(vendors), [vendors]);
  const visible = filter === 'All' ? vendors : vendors.filter((v) => v.category === filter);

  const resetForm = () => {
    setEditingId(null);
    setBusinessName('');
    setCategory('Tent & Light');
    setContactPerson('');
    setPhone('');
    setQuotedInr(100000);
    setAdvanceInr(0);
    setStatus('Shortlisted');
    setEventDate('');
    setNotes('');
    setShowForm(false);
  };

  const startEdit = (v: VendorRecord) => {
    setEditingId(v.id);
    setBusinessName(v.businessName);
    setCategory(v.category);
    setContactPerson(v.contactPerson);
    setPhone(v.phone);
    setQuotedInr(v.quotedInr);
    setAdvanceInr(v.advanceInr);
    setStatus(v.status);
    setEventDate(v.eventDate);
    setNotes(v.notes);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim()) return;
    setSaving(true);
    try {
      await onSave(
        {
          businessName: businessName.trim(),
          category,
          contactPerson: contactPerson.trim(),
          phone: phone.trim(),
          quotedInr: Math.max(0, Number(quotedInr) || 0),
          advanceInr: Math.max(0, Number(advanceInr) || 0),
          status,
          eventDate,
          notes: notes.trim(),
        },
        editingId || undefined,
      );
      resetForm();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-semibold text-[#5C1022]">Vendor Coordination</h2>
          <p className="text-sm text-[#665156] mt-0.5">Track contracts, advance payments, contact numbers, and balances due.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Vendor
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-[#E5DAC9] p-4">
          <p className="text-xs text-[#665156]">Total Quoted</p>
          <p className="font-mono tabular-nums text-xl font-medium text-[#241418] mt-1">
            {formatINR(summary.totalQuoted)}
          </p>
        </div>
        <div className="bg-white border border-[#E5DAC9] p-4">
          <p className="text-xs text-[#665156]">Advances Paid</p>
          <p className="font-mono tabular-nums text-xl font-medium text-[#1F6B48] mt-1">
            {formatINR(summary.totalAdvance)}
          </p>
        </div>
        <div className="bg-white border border-[#E5DAC9] p-4">
          <p className="text-xs text-[#665156]">Balance Due</p>
          <p className="font-mono tabular-nums text-xl font-medium text-[#5C1022] mt-1">
            {formatINR(summary.balanceDue)}
          </p>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-[#5C1022]/40 p-6 space-y-4">
          <h3 className="font-display text-2xl font-semibold text-[#5C1022]">
            {editingId ? 'Edit Vendor' : 'Add Vendor'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label htmlFor="vnd-name" className="block text-xs font-medium text-[#665156] mb-1">Business Name *</label>
              <input
                id="vnd-name"
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g., Sanam Light Tent House"
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm"
              />
            </div>
            <div>
              <label htmlFor="vnd-cat" className="block text-xs font-medium text-[#665156] mb-1">Category</label>
              <select
                id="vnd-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as VendorCategory)}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm"
              >
                {VENDOR_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="vnd-status" className="block text-xs font-medium text-[#665156] mb-1">Status</label>
              <select
                id="vnd-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as VendorStatus)}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm"
              >
                <option value="Shortlisted">Shortlisted</option>
                <option value="Contacted">Contacted</option>
                <option value="Booked">Booked</option>
                <option value="Paid">Paid</option>
              </select>
            </div>
            <div>
              <label htmlFor="vnd-contact" className="block text-xs font-medium text-[#665156] mb-1">Contact Person</label>
              <input
                id="vnd-contact"
                type="text"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm"
              />
            </div>
            <div>
              <label htmlFor="vnd-phone" className="block text-xs font-medium text-[#665156] mb-1">Phone</label>
              <input
                id="vnd-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono"
              />
            </div>
            <div>
              <label htmlFor="vnd-date" className="block text-xs font-medium text-[#665156] mb-1">Service Date</label>
              <input
                id="vnd-date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono"
              />
            </div>
            <div>
              <label htmlFor="vnd-quote" className="block text-xs font-medium text-[#665156] mb-1">Quoted (INR)</label>
              <input
                id="vnd-quote"
                type="number"
                min={0}
                value={quotedInr}
                onChange={(e) => setQuotedInr(Number(e.target.value))}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="vnd-adv" className="block text-xs font-medium text-[#665156] mb-1">Advance Paid (INR)</label>
              <input
                id="vnd-adv"
                type="number"
                min={0}
                value={advanceInr}
                onChange={(e) => setAdvanceInr(Number(e.target.value))}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="vnd-notes" className="block text-xs font-medium text-[#665156] mb-1">Notes</label>
              <input
                id="vnd-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 border border-[#E5DAC9] text-sm"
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
              {saving ? 'Saving...' : editingId ? 'Update Vendor' : 'Save Vendor'}
            </button>
          </div>
        </form>
      )}

      {vendors.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter('All')}
            className={`px-3 py-1 text-xs font-medium cursor-pointer ${
              filter === 'All' ? 'bg-[#5C1022] text-white' : 'bg-[#F2ECE1] text-[#241418]'
            }`}
          >
            All ({vendors.length})
          </button>
          {VENDOR_CATEGORIES.filter((c) => vendors.some((v) => v.category === c)).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              className={`px-3 py-1 text-xs font-medium cursor-pointer ${
                filter === c ? 'bg-[#5C1022] text-white' : 'bg-[#F2ECE1] text-[#241418]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {vendors.length === 0 ? (
        <div className="bg-white border border-[#E5DAC9] p-12 text-center">
          <h3 className="font-display text-2xl font-semibold text-[#5C1022]">No vendors tracked yet</h3>
          <p className="text-sm text-[#665156] mt-2">
            Add Sanam Light Tent House, your Dham caterer, photographer, pandit, and band to stay on top of advances.
          </p>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="mt-5 px-5 py-2.5 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] cursor-pointer"
          >
            Add First Vendor
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visible.map((v) => {
            const balance = Math.max(0, v.quotedInr - v.advanceInr);
            return (
              <div key={v.id} className="bg-white border border-[#E5DAC9] p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs text-[#665156]">
                        {v.category} · <span className="font-medium text-[#5C1022]">{v.status}</span>
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#241418] mt-0.5">
                        {v.businessName}
                      </h3>
                    </div>
                    <div className="flex shrink-0">
                      <button
                        type="button"
                        aria-label={`Edit ${v.businessName}`}
                        onClick={() => startEdit(v)}
                        className="p-1.5 text-[#665156] hover:text-[#5C1022] cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${v.businessName}`}
                        onClick={() => onDelete(v.id)}
                        className="p-1.5 text-[#665156] hover:text-[#A61C2E] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  {(v.contactPerson || v.phone) && (
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#665156]">
                      {v.contactPerson && <span>{v.contactPerson}</span>}
                      {v.phone && (
                        <a href={`tel:${v.phone}`} className="inline-flex items-center gap-1 font-mono text-[#5C1022] hover:underline">
                          <Phone className="w-3 h-3" />
                          {v.phone}
                        </a>
                      )}
                    </div>
                  )}
                  {v.notes && <p className="text-xs text-[#665156] mt-2">{v.notes}</p>}
                </div>

                <div className="mt-4 pt-3 border-t border-[#E5DAC9] grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-[#665156] block">Quoted</span>
                    <span className="font-mono tabular-nums font-medium text-[#241418]">{formatINR(v.quotedInr)}</span>
                  </div>
                  <div>
                    <span className="text-[#665156] block">Advance</span>
                    <span className="font-mono tabular-nums font-medium text-[#1F6B48]">{formatINR(v.advanceInr)}</span>
                  </div>
                  <div>
                    <span className="text-[#665156] block">Balance</span>
                    <span className="font-mono tabular-nums font-medium text-[#5C1022]">{formatINR(balance)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
