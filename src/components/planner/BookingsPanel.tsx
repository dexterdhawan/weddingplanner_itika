import React from 'react';
import { BookingRecord } from '../../types';
import { formatINR } from '../../utils/plannerMath';

interface BookingsPanelProps {
  bookings: BookingRecord[];
  onStartBooking: () => void;
  onCancelBooking: (booking: BookingRecord) => Promise<void>;
}

export const BookingsPanel: React.FC<BookingsPanelProps> = ({
  bookings,
  onStartBooking,
  onCancelBooking,
}) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-semibold text-[#5C1022]">My Bookings</h2>
          <p className="text-sm text-[#665156] mt-0.5">
            Track Sanam Light Tent House reservations submitted from your account.
          </p>
        </div>
        <button
          type="button"
          onClick={onStartBooking}
          className="px-4 py-2 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] cursor-pointer"
        >
          New Smart Booking
        </button>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white border border-[#E5DAC9] p-12 text-center">
          <h3 className="font-display text-2xl font-semibold text-[#5C1022]">No bookings yet</h3>
          <p className="text-sm text-[#665156] mt-2">
            Reserve your wedding tent, mandap, or fairy-light canopy using our instant INR estimator.
          </p>
          <button
            type="button"
            onClick={onStartBooking}
            className="mt-5 px-5 py-2.5 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] cursor-pointer"
          >
            Open Smart Booking
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((bk) => (
            <div key={bk.id} className="bg-white border border-[#E5DAC9] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-3 border-b border-[#E5DAC9]">
                <div>
                  <p className="font-mono text-xs text-[#665156]">
                    {bk.referenceCode} · {bk.eventType}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#241418] mt-0.5">
                    {bk.packageName}
                  </h3>
                </div>
                <div className="text-right">
                  <span
                    className={`text-xs font-semibold ${
                      bk.status === 'Confirmed' || bk.status === 'Completed'
                        ? 'text-[#1F6B48]'
                        : bk.status === 'Cancelled'
                          ? 'text-[#A61C2E]'
                          : 'text-[#A66A14]'
                    }`}
                  >
                    {bk.status}
                  </span>
                  <div className="font-mono tabular-nums text-lg font-medium text-[#5C1022]">
                    {formatINR(bk.estimatedInr)}
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#665156]">
                <div>
                  <span className="block">Date</span>
                  <span className="font-mono text-[#241418]">{bk.eventDate}</span>
                </div>
                <div>
                  <span className="block">Venue</span>
                  <span className="text-[#241418]">{bk.venue}</span>
                </div>
                <div>
                  <span className="block">Guests</span>
                  <span className="font-mono tabular-nums text-[#241418]">{bk.guestCount}</span>
                </div>
              </div>

              {bk.adminNotes && (
                <p className="mt-3 text-xs text-[#241418] bg-[#FAF7F2] border border-[#E5DAC9] px-3 py-2">
                  <span className="font-semibold">Team update: </span>
                  {bk.adminNotes}
                </p>
              )}

              {bk.status === 'Pending' && (
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onCancelBooking(bk)}
                    className="text-xs text-[#A61C2E] hover:underline cursor-pointer"
                  >
                    Cancel pending request
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
