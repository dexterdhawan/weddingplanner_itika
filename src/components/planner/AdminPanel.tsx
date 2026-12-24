import React, { useMemo, useState } from 'react';
import { BookingRecord, BookingStatus, ContactInquiry, InquiryStatus } from '../../types';
import { formatINR } from '../../utils/plannerMath';

interface AdminPanelProps {
  bookings: BookingRecord[];
  inquiries: ContactInquiry[];
  onUpdateBooking: (id: string, status: BookingStatus, adminNotes: string) => Promise<void>;
  onUpdateInquiry: (id: string, status: InquiryStatus) => Promise<void>;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  bookings,
  inquiries,
  onUpdateBooking,
  onUpdateInquiry,
}) => {
  const [tab, setTab] = useState<'bookings' | 'inquiries'>('bookings');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const kpis = useMemo(() => {
    const confirmed = bookings.filter((b) => b.status === 'Confirmed' || b.status === 'Completed');
    const pending = bookings.filter((b) => b.status === 'Pending');
    const revenue = confirmed.reduce((sum, b) => sum + b.estimatedInr, 0);
    const openInq = inquiries.filter((i) => i.status === 'New').length;
    return { total: bookings.length, confirmed: confirmed.length, pending: pending.length, revenue, openInq };
  }, [bookings, inquiries]);

  const visibleBookings =
    statusFilter === 'All' ? bookings : bookings.filter((b) => b.status === statusFilter);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-semibold text-[#5C1022]">Admin Bookings Panel</h2>
        <p className="text-sm text-[#665156] mt-0.5">
          Manage incoming Sanam Light Tent House reservations and customer inquiries.
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E5DAC9] p-4">
          <p className="text-xs text-[#665156]">Total Bookings</p>
          <p className="font-mono tabular-nums text-2xl font-medium text-[#241418] mt-1">{kpis.total}</p>
        </div>
        <div className="bg-white border border-[#E5DAC9] p-4">
          <p className="text-xs text-[#665156]">Pending Review</p>
          <p className="font-mono tabular-nums text-2xl font-medium text-[#A66A14] mt-1">{kpis.pending}</p>
        </div>
        <div className="bg-white border border-[#E5DAC9] p-4">
          <p className="text-xs text-[#665156]">Confirmed Value</p>
          <p className="font-mono tabular-nums text-2xl font-medium text-[#1F6B48] mt-1">
            {formatINR(kpis.revenue)}
          </p>
        </div>
        <div className="bg-white border border-[#E5DAC9] p-4">
          <p className="text-xs text-[#665156]">New Inquiries</p>
          <p className="font-mono tabular-nums text-2xl font-medium text-[#5C1022] mt-1">{kpis.openInq}</p>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex gap-2 border-b border-[#E5DAC9] pb-3">
        <button
          type="button"
          onClick={() => setTab('bookings')}
          className={`px-4 py-2 text-sm font-medium cursor-pointer ${
            tab === 'bookings' ? 'bg-[#5C1022] text-white' : 'bg-[#F2ECE1] text-[#241418]'
          }`}
        >
          Bookings ({bookings.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('inquiries')}
          className={`px-4 py-2 text-sm font-medium cursor-pointer ${
            tab === 'inquiries' ? 'bg-[#5C1022] text-white' : 'bg-[#F2ECE1] text-[#241418]'
          }`}
        >
          Inquiries ({inquiries.length})
        </button>
      </div>

      {tab === 'bookings' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 text-xs font-medium cursor-pointer ${
                  statusFilter === st ? 'bg-[#5C1022] text-white' : 'bg-[#F2ECE1] text-[#241418]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {visibleBookings.length === 0 ? (
            <div className="bg-white border border-[#E5DAC9] p-10 text-center text-sm text-[#665156]">
              No bookings match this status filter.
            </div>
          ) : (
            <div className="space-y-4">
              {visibleBookings.map((bk) => {
                const draft = noteDrafts[bk.id] ?? bk.adminNotes;
                return (
                  <div key={bk.id} className="bg-white border border-[#E5DAC9] p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs text-[#665156]">
                          {bk.referenceCode} · {bk.eventDate} · {bk.eventType}
                        </p>
                        <h3 className="font-display text-2xl font-semibold text-[#241418]">
                          {bk.customerName} — {bk.packageName}
                        </h3>
                        <p className="text-xs text-[#665156] mt-0.5">
                          <a href={`tel:${bk.phone}`} className="font-mono text-[#5C1022] hover:underline">
                            {bk.phone}
                          </a>{' '}
                          · {bk.venue} · {bk.guestCount} guests
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="font-mono tabular-nums text-lg font-medium text-[#5C1022]">
                          {formatINR(bk.estimatedInr)}
                        </span>
                      </div>
                    </div>

                    {bk.customerNotes && (
                      <p className="text-xs text-[#665156] bg-[#FAF7F2] px-3 py-2 border border-[#E5DAC9]">
                        Customer note: {bk.customerNotes}
                      </p>
                    )}

                    <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-[#E5DAC9]">
                      <input
                        type="text"
                        aria-label={`Admin note for ${bk.referenceCode}`}
                        value={draft}
                        onChange={(e) => setNoteDrafts((prev) => ({ ...prev, [bk.id]: e.target.value }))}
                        placeholder="Add site visit or advance note for customer..."
                        className="flex-1 px-3 py-2 border border-[#E5DAC9] text-xs"
                      />
                      <select
                        aria-label={`Status for ${bk.referenceCode}`}
                        value={bk.status}
                        onChange={(e) => onUpdateBooking(bk.id, e.target.value as BookingStatus, draft)}
                        className="px-3 py-2 border border-[#E5DAC9] text-xs font-medium"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => onUpdateBooking(bk.id, bk.status, draft)}
                        className="px-4 py-2 bg-[#5C1022] text-white text-xs font-medium hover:bg-[#460B19] cursor-pointer"
                      >
                        Save Note
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab === 'inquiries' && (
        <div className="space-y-3">
          {inquiries.length === 0 ? (
            <div className="bg-white border border-[#E5DAC9] p-10 text-center text-sm text-[#665156]">
              No contact inquiries yet.
            </div>
          ) : (
            inquiries.map((inq) => (
              <div key={inq.id} className="bg-white border border-[#E5DAC9] p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-[#665156]">
                    {inq.name} ·{' '}
                    <a href={`tel:${inq.phone}`} className="font-mono text-[#5C1022] hover:underline">
                      {inq.phone}
                    </a>
                    {inq.email ? ` · ${inq.email}` : ''}
                    {inq.createdAtLabel ? ` · ${inq.createdAtLabel}` : ''}
                  </p>
                  <h3 className="font-semibold text-sm text-[#241418]">{inq.subject}</h3>
                  <p className="text-xs text-[#665156] leading-relaxed">{inq.message}</p>
                </div>
                <select
                  aria-label={`Inquiry status for ${inq.subject}`}
                  value={inq.status}
                  onChange={(e) => onUpdateInquiry(inq.id, e.target.value as InquiryStatus)}
                  className="px-3 py-1.5 border border-[#E5DAC9] text-xs font-medium self-start shrink-0"
                >
                  <option value="New">New</option>
                  <option value="Replied">Replied</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
