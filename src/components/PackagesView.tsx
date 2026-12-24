import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { BookingDraftPrefill, PageRoute } from '../types';
import { BOOKING_ADDONS, WEDDING_PACKAGES } from '../data/catalog';
import { formatINR } from '../utils/plannerMath';

interface PackagesViewProps {
  onStartBooking: (prefill?: BookingDraftPrefill) => void;
  onNavigate: (route: PageRoute) => void;
}

export const PackagesView: React.FC<PackagesViewProps> = ({ onStartBooking, onNavigate }) => {
  return (
    <main className="max-w-7xl mx-auto px-6 py-14">
      <div className="max-w-2xl mb-12">
        <p className="text-xs text-[#665156] mb-2">Transparent INR Pricing</p>
        <h1 className="font-display text-5xl font-semibold text-[#5C1022]">Wedding Tent & Lighting Packages</h1>
        <p className="text-sm text-[#665156] mt-3 leading-relaxed">
          Every package includes full transport within Kangra Valley, supervised installation, and weather-resistant tenting. Customize guest counts and add-ons directly inside Smart Booking.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {WEDDING_PACKAGES.map((pkg) => (
          <section
            key={pkg.id}
            className={`p-8 flex flex-col justify-between border card-elevate ${
              pkg.featured
                ? 'surface-maroon-velvet text-[#FAF7F2] border-[#B88A3B]'
                : 'bg-white text-[#241418] border-[#E5DAC9]'
            }`}
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <span className={`text-xs ${pkg.featured ? 'text-[#E9D9B7]' : 'text-[#665156]'}`}>
                  {pkg.featured ? 'Recommended · ' : ''}
                  {pkg.guestRange}
                </span>
                <span className={`text-xs ${pkg.featured ? 'text-[#F2ECE1]/75' : 'text-[#665156]'}`}>
                  {pkg.idealFor}
                </span>
              </div>
              <h2 className={`font-display text-3xl font-semibold ${pkg.featured ? 'text-[#FAF7F2]' : 'text-[#241418]'}`}>
                {pkg.name}
              </h2>
              <p className={`text-sm mt-2 leading-relaxed ${pkg.featured ? 'text-[#F2ECE1]/85' : 'text-[#665156]'}`}>
                {pkg.tagline}
              </p>

              <div
                className={`mt-5 pb-5 border-b flex items-baseline gap-3 ${
                  pkg.featured ? 'border-[#E9D9B7]/25' : 'border-[#E5DAC9]'
                }`}
              >
                <span
                  className={`font-mono tabular-nums text-3xl font-medium ${
                    pkg.featured ? 'text-[#FAF7F2]' : 'text-[#5C1022]'
                  }`}
                >
                  {formatINR(pkg.baseInr)}
                </span>
                <span
                  className={`text-xs tabular-nums ${
                    pkg.featured ? 'text-[#E9D9B7]/85' : 'text-[#665156]'
                  }`}
                >
                  base + {formatINR(pkg.perGuestInr)} / guest
                </span>
              </div>

              <ul
                className={`mt-5 space-y-2.5 text-sm ${
                  pkg.featured ? 'text-[#FAF7F2]/92' : 'text-[#241418]'
                }`}
              >
                {pkg.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5">
                    <Check
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        pkg.featured ? 'text-[#E9D9B7]' : 'text-[#B88A3B]'
                      }`}
                    />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onStartBooking({ packageId: pkg.id })}
              className={`mt-8 w-full inline-flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors cursor-pointer ${
                pkg.featured
                  ? 'bg-[#FAF7F2] text-[#5C1022] hover:bg-[#E9D9B7]'
                  : 'border border-[#5C1022]/40 text-[#5C1022] hover:bg-[#FAF7F2]'
              }`}
            >
              Book {pkg.name}
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>
        ))}
      </div>

      {/* Add-ons Matrix */}
      <section className="border-t border-[#E5DAC9] pt-14">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#5C1022]">Optional Add-On Installations</h2>
            <p className="text-sm text-[#665156] mt-1">Layer lighting canopies, marigold courtyards, or silent DG backup onto any package.</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('book')}
            className="text-sm font-medium text-[#5C1022] border-b border-[#B88A3B] pb-0.5 self-start sm:self-auto cursor-pointer"
          >
            Build custom estimate
          </button>
        </div>

        <div className="overflow-x-auto border border-[#E5DAC9] bg-white">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-[#E5DAC9] bg-[#F2ECE1]/60 text-xs text-[#665156]">
                <th className="py-3.5 px-5 font-medium">Installation</th>
                <th className="py-3.5 px-5 font-medium">Details</th>
                <th className="py-3.5 px-5 font-medium text-right">INR Rate</th>
              </tr>
            </thead>
            <tbody>
              {BOOKING_ADDONS.map((addon) => (
                <tr key={addon.id} className="border-b last:border-b-0 border-[#E5DAC9]/70">
                  <td className="py-4 px-5 font-medium text-[#241418] whitespace-nowrap">{addon.label}</td>
                  <td className="py-4 px-5 text-[#665156]">{addon.description}</td>
                  <td className="py-4 px-5 text-right font-mono tabular-nums text-[#5C1022] whitespace-nowrap">
                    {formatINR(addon.priceInr)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
};
