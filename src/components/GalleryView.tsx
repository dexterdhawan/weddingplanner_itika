import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { BookingDraftPrefill, GalleryItem } from '../types';
import { GALLERY_ITEMS } from '../data/catalog';
import { formatINR } from '../utils/plannerMath';
import { CeremonyMotifCard } from './WeddingGraphics';

interface GalleryViewProps {
  onStartBooking: (prefill?: BookingDraftPrefill) => void;
}

const CATEGORIES = ['All', 'Tent Canopy', 'Mandap', 'Reception', 'Haldi & Mehndi', 'Entrance', 'Dining'] as const;

export const GalleryView: React.FC<GalleryViewProps> = ({ onStartBooking }) => {
  const [filter, setFilter] = useState<string>('All');
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const visible =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <main className="max-w-7xl mx-auto px-6 py-14">
      <div className="max-w-2xl mb-8">
        <p className="text-xs text-[#B88A3B] font-medium tracking-wide mb-2">
          Portfolio · Sanam Light Tent House
        </p>
        <h1 className="font-display text-5xl font-semibold text-[#5C1022]">Setup Portfolio & Gallery</h1>
        <p className="text-sm text-[#665156] mt-3 leading-relaxed">
          Explore authentic wedding decor photography, color palettes, and transparent INR estimates for tent canopies, carved mandaps, receptions, village welcome gates, and haldi setups across Kangra, Palampur, and Himachal Pradesh.
        </p>
      </div>

      {/* Interactive Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter setups by event type"
        className="flex flex-wrap items-center gap-2 border-b border-[#E5DAC9] pb-4 mb-10"
      >
        {CATEGORIES.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? 'bg-[#5C1022] text-white'
                  : 'bg-[#F2ECE1] text-[#241418] hover:bg-[#E5DAC9]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {visible.map((item) => (
          <article
            key={item.id}
            className="bg-white border border-[#E5DAC9] flex flex-col justify-between overflow-hidden card-elevate"
          >
            <div>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="block w-full aspect-[4/3] overflow-hidden bg-[#260B14] cursor-pointer group border-b border-[#E5DAC9] relative"
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${item.imagePosition || 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                  />
                ) : (
                  <CeremonyMotifCard
                    category={item.category}
                    palette={item.palette}
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <span className="absolute bottom-2 left-2 px-2.5 py-1 text-[11px] font-medium bg-black/70 text-[#FAF7F2] backdrop-blur-xs flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B88A3B]" />
                  {item.category}
                </span>
              </button>

              <div className="p-5">
                <p className="text-xs text-[#665156]">
                  {item.category} · {item.location}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#241418] mt-1">
                  {item.title}
                </h2>
                <p className="text-sm text-[#665156] leading-relaxed mt-2">{item.description}</p>
              </div>
            </div>

            <div className="px-5 py-4 border-t border-[#E5DAC9] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono tabular-nums text-sm text-[#5C1022]">
                  Est. {formatINR(item.estimateInr)}
                </span>
                <div className="flex items-center gap-1" aria-hidden="true">
                  {item.palette.map((hex) => (
                    <span
                      key={hex}
                      className="w-3 h-3 border border-[#D4C2A6]"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="text-sm font-medium text-[#5C1022] hover:underline cursor-pointer"
              >
                View details
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-[#FAF7F2] border border-[#E5DAC9] max-w-2xl w-full overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5DAC9]">
              <p className="text-xs text-[#665156]">
                {selected.category} · {selected.location}
              </p>
              <button
                type="button"
                aria-label="Close setup details"
                onClick={() => setSelected(null)}
                className="p-1.5 text-[#5C1022] hover:bg-[#F2ECE1] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/10] bg-[#260B14] overflow-hidden border-b border-[#E5DAC9] relative">
              {selected.image ? (
                <img
                  src={selected.image}
                  alt={selected.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${selected.imagePosition || 'object-center'}`}
                />
              ) : (
                <CeremonyMotifCard category={selected.category} palette={selected.palette} />
              )}
              <span className="absolute bottom-3 left-4 px-3 py-1 text-xs font-medium bg-black/80 text-[#E9D9B7] backdrop-blur-sm border border-[#B88A3B]/40">
                {selected.location}
              </span>
            </div>

            <div className="p-6">
              <h2 id="gallery-modal-title" className="font-display text-3xl font-semibold text-[#5C1022]">
                {selected.title}
              </h2>
              <p className="text-sm text-[#665156] leading-relaxed mt-3">{selected.description}</p>

              <div className="mt-5 flex flex-wrap items-center gap-6 text-xs text-[#665156] border-y border-[#E5DAC9] py-4">
                <div>
                  <span className="block mb-1.5">Color palette</span>
                  <div className="flex items-center gap-2">
                    {selected.palette.map((hex) => (
                      <span key={hex} className="inline-flex items-center gap-1.5 font-mono text-[#241418]">
                        <span
                          className="w-4 h-4 border border-[#E5DAC9]"
                          style={{ backgroundColor: hex }}
                          aria-hidden="true"
                        />
                        {hex}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="block mb-1">Starting estimate</span>
                  <span className="font-mono tabular-nums text-base font-medium text-[#5C1022]">
                    {formatINR(selected.estimateInr)}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-5 py-2.5 border border-[#E5DAC9] text-sm font-medium text-[#241418] hover:bg-[#F2ECE1] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const pkg = selected.packageId;
                    const title = selected.title;
                    setSelected(null);
                    onStartBooking({
                      packageId: pkg,
                      notes: `Interested in the "${title}" decoration setup.`,
                    });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] cursor-pointer"
                >
                  Book This Style
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
