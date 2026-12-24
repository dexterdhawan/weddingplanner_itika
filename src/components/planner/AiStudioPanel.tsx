import React, { useState } from 'react';
import { Trash2, ArrowRight, Bookmark } from 'lucide-react';
import {
  AiBudgetResult,
  AiDecorResult,
  AiPackageResult,
  BookingDraftPrefill,
  ExpenseCategory,
  ExpenseItem,
  SavedIdea,
} from '../../types';
import { EXPENSE_CATEGORIES, WEDDING_PACKAGES } from '../../data/catalog';
import { formatINR } from '../../utils/plannerMath';

interface AiStudioPanelProps {
  defaultBudgetInr: number;
  defaultGuests: number;
  savedIdeas: SavedIdea[];
  onSaveIdea: (idea: Omit<SavedIdea, 'id' | 'ownerId'>) => Promise<void>;
  onDeleteIdea: (id: string) => Promise<void>;
  onApplyBudget: (items: Omit<ExpenseItem, 'id' | 'ownerId'>[]) => Promise<void>;
  onStartBooking: (prefill: BookingDraftPrefill) => void;
}

type StudioTab = 'decorations' | 'budget' | 'packages' | 'saved';

export const AiStudioPanel: React.FC<AiStudioPanelProps> = ({
  defaultBudgetInr,
  defaultGuests,
  savedIdeas,
  onSaveIdea,
  onDeleteIdea,
  onApplyBudget,
  onStartBooking,
}) => {
  const [tab, setTab] = useState<StudioTab>('decorations');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Decoration form
  const [decorEvent, setDecorEvent] = useState('Full Wedding');
  const [decorVenue, setDecorVenue] = useState('Outdoor Lawn');
  const [decorGuests, setDecorGuests] = useState(defaultGuests || 300);
  const [decorBudget, setDecorBudget] = useState(Math.round((defaultBudgetInr || 800000) * 0.35));
  const [decorMood, setDecorMood] = useState('Royal ivory, deep maroon & antique gold');
  const [decorNotes, setDecorNotes] = useState('');
  const [decorResult, setDecorResult] = useState<AiDecorResult | null>(null);

  // Budget form
  const [bTotal, setBTotal] = useState(defaultBudgetInr || 800000);
  const [bGuests, setBGuests] = useState(defaultGuests || 300);
  const [bCeremonies, setBCeremonies] = useState(3);
  const [bSeason, setBSeason] = useState('Winter (Nov–Feb)');
  const [bVenue, setBVenue] = useState('Outdoor Lawn & Tent');
  const [bPriority, setBPriority] = useState('Grand tent lighting & Kangra Dham catering');
  const [budgetResult, setBudgetResult] = useState<AiBudgetResult | null>(null);
  const [applied, setApplied] = useState(false);

  // Package form
  const [pEvent, setPEvent] = useState('Full Wedding');
  const [pGuests, setPGuests] = useState(defaultGuests || 300);
  const [pBudget, setPBudget] = useState(115000);
  const [pVenue, setPVenue] = useState('Outdoor Lawn');
  const [pDays, setPDays] = useState(2);
  const [pPriorities, setPPriorities] = useState('Waterproof tent, chandelier lighting, royal mandap');
  const [pkgResult, setPkgResult] = useState<AiPackageResult | null>(null);

  const postAi = async <T,>(url: string, body: Record<string, unknown>): Promise<T> => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error || 'Could not generate AI recommendation.');
      }
      return json as T;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'AI service error.';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const runDecor = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await postAi<AiDecorResult>('/api/ai/decorations', {
        eventType: decorEvent,
        venueType: decorVenue,
        guestCount: decorGuests,
        budgetInr: decorBudget,
        colorMood: decorMood,
        styleNotes: decorNotes,
      });
      setDecorResult(data);
    } catch {
      // error already shown
    }
  };

  const runBudget = async (e: React.FormEvent) => {
    e.preventDefault();
    setApplied(false);
    try {
      const data = await postAi<AiBudgetResult>('/api/ai/budget-predict', {
        totalBudgetInr: bTotal,
        guestCount: bGuests,
        ceremonyCount: bCeremonies,
        season: bSeason,
        venueType: bVenue,
        priority: bPriority,
      });
      setBudgetResult(data);
    } catch {
      // error already shown
    }
  };

  const runPackages = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await postAi<AiPackageResult>('/api/ai/packages', {
        eventType: pEvent,
        guestCount: pGuests,
        budgetInr: pBudget,
        venueType: pVenue,
        days: pDays,
        priorities: pPriorities,
      });
      setPkgResult(data);
    } catch {
      // error already shown
    }
  };

  const applyPredictedBudget = async () => {
    if (!budgetResult) return;
    const validCategories = new Set<string>(EXPENSE_CATEGORIES);
    const items: Omit<ExpenseItem, 'id' | 'ownerId'>[] = budgetResult.allocations.map((row) => ({
      title: row.title || row.category,
      category: (validCategories.has(row.category) ? row.category : 'Miscellaneous') as ExpenseCategory,
      plannedInr: Math.max(0, Math.round(row.allocatedInr || 0)),
      actualInr: 0,
      status: 'Planned',
      dueDate: '',
      notes: (row.rationale || '').slice(0, 200),
    }));
    await onApplyBudget(items);
    setApplied(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-semibold text-[#5C1022]">AI Wedding Studio</h2>
        <p className="text-sm text-[#665156] mt-0.5">
          Tailored decoration themes, INR budget predictions, and Sanam package recommendations powered by Gemini AI.
        </p>
      </div>

      {/* Mode Tabs */}
      <div role="tablist" aria-label="AI Studio tools" className="flex flex-wrap gap-2 border-b border-[#E5DAC9] pb-3">
        {[
          { id: 'decorations', label: 'AI Decorations' },
          { id: 'budget', label: 'AI Budget Predictor' },
          { id: 'packages', label: 'AI Package Match' },
          { id: 'saved', label: `Saved Ideas (${savedIdeas.length})` },
        ].map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={tab === item.id}
            type="button"
            onClick={() => {
              setTab(item.id as StudioTab);
              setError('');
            }}
            className={`px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
              tab === item.id ? 'bg-[#5C1022] text-white' : 'bg-[#F2ECE1] text-[#241418] hover:bg-[#E5DAC9]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {error && (
        <p role="alert" className="text-sm text-[#A61C2E] bg-[#A61C2E]/8 border border-[#A61C2E]/30 px-4 py-3">
          {error}
        </p>
      )}

      {/* TAB 1: DECORATIONS */}
      {tab === 'decorations' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={runDecor} className="lg:col-span-5 bg-white border border-[#E5DAC9] p-6 space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#241418]">Decoration Brief</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="ai-de-event" className="block text-xs font-medium text-[#665156] mb-1">Event Type</label>
                <select id="ai-de-event" value={decorEvent} onChange={(e) => setDecorEvent(e.target.value)} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm">
                  <option>Full Wedding</option>
                  <option>Reception</option>
                  <option>Mandap & Pheras</option>
                  <option>Haldi & Mehndi</option>
                  <option>Ring Ceremony</option>
                </select>
              </div>
              <div>
                <label htmlFor="ai-de-venue" className="block text-xs font-medium text-[#665156] mb-1">Venue Setting</label>
                <select id="ai-de-venue" value={decorVenue} onChange={(e) => setDecorVenue(e.target.value)} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm">
                  <option>Outdoor Lawn</option>
                  <option>Village Courtyard</option>
                  <option>Indoor Banquet Hall</option>
                  <option>Terrace / Rooftop</option>
                </select>
              </div>
              <div>
                <label htmlFor="ai-de-guests" className="block text-xs font-medium text-[#665156] mb-1">Guests</label>
                <input id="ai-de-guests" type="number" min={20} max={5000} value={decorGuests} onChange={(e) => setDecorGuests(Number(e.target.value))} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono tabular-nums" />
              </div>
              <div>
                <label htmlFor="ai-de-budget" className="block text-xs font-medium text-[#665156] mb-1">Decor Budget (INR)</label>
                <input id="ai-de-budget" type="number" min={25000} value={decorBudget} onChange={(e) => setDecorBudget(Number(e.target.value))} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono tabular-nums" />
              </div>
            </div>
            <div>
              <label htmlFor="ai-de-mood" className="block text-xs font-medium text-[#665156] mb-1">Color Palette / Mood</label>
              <input id="ai-de-mood" type="text" value={decorMood} onChange={(e) => setDecorMood(e.target.value)} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm" />
            </div>
            <div>
              <label htmlFor="ai-de-notes" className="block text-xs font-medium text-[#665156] mb-1">Extra Preferences</label>
              <textarea id="ai-de-notes" rows={2} value={decorNotes} onChange={(e) => setDecorNotes(e.target.value)} placeholder="e.g., mountain sunset photo backdrop, fresh marigold entrance..." className="w-full px-3 py-2 border border-[#E5DAC9] text-sm" />
            </div>
            <button type="submit" disabled={loading} className="w-full py-2.5 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] disabled:opacity-60 cursor-pointer">
              {loading ? 'Designing Concept...' : 'Generate Decoration Concept'}
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-[#E5DAC9] p-6">
            {!decorResult ? (
              <div className="py-12 text-center text-sm text-[#665156]">
                Enter your ceremony details and generate a bespoke Kangra Valley tent, floral, and lighting concept.
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5DAC9] pb-4">
                  <div>
                    <p className="text-xs text-[#665156]">AI Concept · Est. {formatINR(decorResult.totalEstimatedInr)}</p>
                    <h3 className="font-display text-3xl font-semibold text-[#5C1022]">{decorResult.themeName}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onSaveIdea({
                        ideaType: 'Decoration',
                        title: decorResult.themeName,
                        summary: decorResult.summary,
                        estimatedInr: decorResult.totalEstimatedInr,
                        paletteHex: decorResult.palette.map((p) => p.hex),
                        details: `Tent: ${decorResult.tentArchitecture}\nLighting: ${decorResult.lightingPlan}\nFlorals: ${decorResult.floralStrategy}`,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#E5DAC9] text-xs font-medium text-[#5C1022] hover:bg-[#FAF7F2] cursor-pointer"
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    Save Concept
                  </button>
                </div>

                <p className="text-sm text-[#665156] leading-relaxed">{decorResult.summary}</p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {decorResult.palette.map((sw) => (
                    <div key={sw.name} className="border border-[#E5DAC9] p-2.5">
                      <div className="h-10 border border-[#E5DAC9]/60 mb-2" style={{ backgroundColor: sw.hex }} />
                      <div className="text-xs font-semibold text-[#241418]">{sw.name}</div>
                      <div className="font-mono text-[11px] text-[#665156]">{sw.hex}</div>
                      <div className="text-[11px] text-[#665156] mt-0.5">{sw.usage}</div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="bg-[#FAF7F2] p-4 border border-[#E5DAC9]">
                    <h4 className="font-semibold text-[#241418] mb-1">Tent Architecture</h4>
                    <p className="text-xs text-[#665156] leading-relaxed">{decorResult.tentArchitecture}</p>
                  </div>
                  <div className="bg-[#FAF7F2] p-4 border border-[#E5DAC9]">
                    <h4 className="font-semibold text-[#241418] mb-1">Lighting Plan</h4>
                    <p className="text-xs text-[#665156] leading-relaxed">{decorResult.lightingPlan}</p>
                  </div>
                  <div className="bg-[#FAF7F2] p-4 border border-[#E5DAC9]">
                    <h4 className="font-semibold text-[#241418] mb-1">Floral Strategy</h4>
                    <p className="text-xs text-[#665156] leading-relaxed">{decorResult.floralStrategy}</p>
                  </div>
                  <div className="bg-[#FAF7F2] p-4 border border-[#E5DAC9]">
                    <h4 className="font-semibold text-[#241418] mb-1">Mandap & Stage</h4>
                    <p className="text-xs text-[#665156] leading-relaxed">{decorResult.stageAndMandap}</p>
                  </div>
                </div>

                <div className="overflow-x-auto border border-[#E5DAC9]">
                  <table className="w-full text-xs text-left">
                    <thead>
                      <tr className="bg-[#F2ECE1]/60 border-b border-[#E5DAC9] text-[#665156]">
                        <th className="py-2 px-3 font-medium">Element</th>
                        <th className="py-2 px-3 font-medium">Details</th>
                        <th className="py-2 px-3 font-medium text-right">Estimate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {decorResult.costBreakdown.map((c) => (
                        <tr key={c.item} className="border-b last:border-b-0 border-[#E5DAC9]/60">
                          <td className="py-2 px-3 font-medium text-[#241418]">{c.item}</td>
                          <td className="py-2 px-3 text-[#665156]">{c.detail}</td>
                          <td className="py-2 px-3 text-right font-mono tabular-nums text-[#5C1022]">
                            {formatINR(c.estimatedInr)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {decorResult.regionalTips?.length > 0 && (
                  <div className="text-xs text-[#665156]">
                    <span className="font-semibold text-[#241418]">Kangra Valley tips: </span>
                    {decorResult.regionalTips.join(' · ')}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: BUDGET PREDICTOR */}
      {tab === 'budget' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={runBudget} className="lg:col-span-5 bg-white border border-[#E5DAC9] p-6 space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#241418]">Budget Inputs</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label htmlFor="ai-b-total" className="block text-xs font-medium text-[#665156] mb-1">Total Wedding Budget (INR)</label>
                <input id="ai-b-total" type="number" min={100000} value={bTotal} onChange={(e) => setBTotal(Number(e.target.value))} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono tabular-nums" />
              </div>
              <div>
                <label htmlFor="ai-b-guests" className="block text-xs font-medium text-[#665156] mb-1">Guests</label>
                <input id="ai-b-guests" type="number" min={30} max={5000} value={bGuests} onChange={(e) => setBGuests(Number(e.target.value))} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono tabular-nums" />
              </div>
              <div>
                <label htmlFor="ai-b-days" className="block text-xs font-medium text-[#665156] mb-1">Ceremonies</label>
                <input id="ai-b-days" type="number" min={1} max={10} value={bCeremonies} onChange={(e) => setBCeremonies(Number(e.target.value))} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono tabular-nums" />
              </div>
              <div>
                <label htmlFor="ai-b-season" className="block text-xs font-medium text-[#665156] mb-1">Season</label>
                <select id="ai-b-season" value={bSeason} onChange={(e) => setBSeason(e.target.value)} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm">
                  <option>Winter (Nov–Feb)</option>
                  <option>Spring (Mar–Apr)</option>
                  <option>Summer (May–Jun)</option>
                  <option>Monsoon (Jul–Sep)</option>
                  <option>Autumn (Oct)</option>
                </select>
              </div>
              <div>
                <label htmlFor="ai-b-venue" className="block text-xs font-medium text-[#665156] mb-1">Venue Type</label>
                <select id="ai-b-venue" value={bVenue} onChange={(e) => setBVenue(e.target.value)} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm">
                  <option>Outdoor Lawn & Tent</option>
                  <option>Home Courtyard</option>
                  <option>Resort / Estate</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="ai-b-prio" className="block text-xs font-medium text-[#665156] mb-1">Top Priority</label>
              <input id="ai-b-prio" type="text" value={bPriority} onChange={(e) => setBPriority(e.target.value)} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm" />
            </div>
            <button type="submit" disabled={loading} className="w-full py-2.5 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] disabled:opacity-60 cursor-pointer">
              {loading ? 'Predicting Breakdown...' : 'Predict INR Budget'}
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-[#E5DAC9] p-6">
            {!budgetResult ? (
              <div className="py-12 text-center text-sm text-[#665156]">
                Generate a realistic category-by-category INR forecast with contingency buffer and saving tips.
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5DAC9] pb-4">
                  <div>
                    <p className="text-xs text-[#665156]">
                      Per guest <span className="font-mono">{formatINR(budgetResult.perGuestInr)}</span> · Contingency{' '}
                      <span className="font-mono">{formatINR(budgetResult.contingencyInr)}</span> · Risk: {budgetResult.riskLevel}
                    </p>
                    <h3 className="font-display text-3xl font-semibold text-[#5C1022]">Predicted Allocation</h3>
                  </div>
                  <button
                    type="button"
                    disabled={applied}
                    onClick={applyPredictedBudget}
                    className="px-4 py-2 bg-[#5C1022] text-white text-xs font-medium hover:bg-[#460B19] disabled:bg-[#1F6B48] cursor-pointer"
                  >
                    {applied ? 'Applied to Budget Tracker' : 'Apply to Budget Tracker'}
                  </button>
                </div>

                <p className="text-sm text-[#665156] leading-relaxed">{budgetResult.overview}</p>

                <div className="overflow-x-auto border border-[#E5DAC9]">
                  <table className="w-full text-xs text-left">
                    <thead>
                      <tr className="bg-[#F2ECE1]/60 border-b border-[#E5DAC9] text-[#665156]">
                        <th className="py-2.5 px-3 font-medium">Category</th>
                        <th className="py-2.5 px-3 font-medium">Share</th>
                        <th className="py-2.5 px-3 font-medium text-right">Predicted INR</th>
                      </tr>
                    </thead>
                    <tbody>
                      {budgetResult.allocations.map((a) => (
                        <tr key={`${a.category}-${a.title}`} className="border-b last:border-b-0 border-[#E5DAC9]/60">
                          <td className="py-2.5 px-3">
                            <div className="font-medium text-[#241418]">{a.title}</div>
                            <div className="text-[#665156]">{a.category} · {a.rationale}</div>
                          </td>
                          <td className="py-2.5 px-3 font-mono tabular-nums text-[#665156] whitespace-nowrap">
                            {a.percent}%
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono tabular-nums font-medium text-[#5C1022] whitespace-nowrap">
                            {formatINR(a.allocatedInr)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {budgetResult.savingTips?.length > 0 && (
                  <div className="bg-[#FAF7F2] border border-[#E5DAC9] p-4">
                    <h4 className="text-xs font-semibold text-[#241418] mb-2">Smart Saving Tips</h4>
                    <ul className="space-y-1 text-xs text-[#665156] list-disc list-inside">
                      {budgetResult.savingTips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: PACKAGE RECOMMENDATIONS */}
      {tab === 'packages' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={runPackages} className="lg:col-span-5 bg-white border border-[#E5DAC9] p-6 space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#241418]">Event Profile</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="ai-p-event" className="block text-xs font-medium text-[#665156] mb-1">Event Type</label>
                <select id="ai-p-event" value={pEvent} onChange={(e) => setPEvent(e.target.value)} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm">
                  <option>Full Wedding</option>
                  <option>Reception</option>
                  <option>Mandap & Pheras</option>
                  <option>Haldi & Mehndi</option>
                </select>
              </div>
              <div>
                <label htmlFor="ai-p-venue" className="block text-xs font-medium text-[#665156] mb-1">Venue Type</label>
                <select id="ai-p-venue" value={pVenue} onChange={(e) => setPVenue(e.target.value)} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm">
                  <option>Outdoor Lawn</option>
                  <option>Village Courtyard</option>
                  <option>Estate Garden</option>
                </select>
              </div>
              <div>
                <label htmlFor="ai-p-guests" className="block text-xs font-medium text-[#665156] mb-1">Guests</label>
                <input id="ai-p-guests" type="number" min={20} max={5000} value={pGuests} onChange={(e) => setPGuests(Number(e.target.value))} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono tabular-nums" />
              </div>
              <div>
                <label htmlFor="ai-p-budget" className="block text-xs font-medium text-[#665156] mb-1">Tent Budget (INR)</label>
                <input id="ai-p-budget" type="number" min={50000} value={pBudget} onChange={(e) => setPBudget(Number(e.target.value))} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono tabular-nums" />
              </div>
            </div>
            <div>
              <label htmlFor="ai-p-days" className="block text-xs font-medium text-[#665156] mb-1">Event Days</label>
              <input id="ai-p-days" type="number" min={1} max={7} value={pDays} onChange={(e) => setPDays(Number(e.target.value))} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm font-mono tabular-nums" />
            </div>
            <div>
              <label htmlFor="ai-p-prio" className="block text-xs font-medium text-[#665156] mb-1">Priorities</label>
              <textarea id="ai-p-prio" rows={2} value={pPriorities} onChange={(e) => setPPriorities(e.target.value)} className="w-full px-3 py-2 border border-[#E5DAC9] text-sm" />
            </div>
            <button type="submit" disabled={loading} className="w-full py-2.5 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] disabled:opacity-60 cursor-pointer">
              {loading ? 'Matching Packages...' : 'Recommend Best Package'}
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-[#E5DAC9] p-6">
            {!pkgResult ? (
              <div className="py-12 text-center text-sm text-[#665156]">
                Let AI compare all four Sanam Light Tent House packages and recommend the right add-ons for your budget.
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5DAC9] pb-4">
                  <div>
                    <p className="text-xs text-[#665156]">Recommended Match</p>
                    <h3 className="font-display text-3xl font-semibold text-[#5C1022]">
                      {pkgResult.recommendedPackageName}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="block text-xs text-[#665156]">Estimated Total</span>
                    <span className="font-mono tabular-nums text-2xl font-medium text-[#5C1022]">
                      {formatINR(pkgResult.estimatedTotalInr)}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#665156] leading-relaxed">{pkgResult.fitSummary}</p>

                {pkgResult.recommendedAddOnReasons?.length > 0 && (
                  <div className="border border-[#E5DAC9] p-4 bg-[#FAF7F2]">
                    <h4 className="text-xs font-semibold text-[#241418] mb-2">Recommended Add-Ons</h4>
                    <ul className="space-y-2 text-xs text-[#665156]">
                      {pkgResult.recommendedAddOnReasons.map((a) => (
                        <li key={a.id}>
                          <span className="font-medium text-[#241418]">{a.label}:</span> {a.reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {pkgResult.highlights?.length > 0 && (
                  <ul className="list-disc list-inside text-xs text-[#665156] space-y-1">
                    {pkgResult.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}

                <p className="text-xs text-[#665156] pt-2 border-t border-[#E5DAC9]">
                  Alternative:{' '}
                  <span className="font-medium text-[#241418]">
                    {WEDDING_PACKAGES.find((p) => p.id === pkgResult.alternativePackageId)?.name ||
                      pkgResult.alternativePackageId}
                  </span>{' '}
                  — {pkgResult.alternativeNote}
                </p>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onStartBooking({
                        packageId: pkgResult.recommendedPackageId,
                        addOnIds: pkgResult.recommendedAddOnIds,
                        guestCount: pGuests,
                        notes: `AI Recommended: ${pkgResult.recommendedPackageName}`,
                      })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] cursor-pointer"
                  >
                    Book This Package
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSaveIdea({
                        ideaType: 'Package',
                        title: pkgResult.recommendedPackageName,
                        summary: pkgResult.fitSummary,
                        estimatedInr: pkgResult.estimatedTotalInr,
                        details: (pkgResult.highlights || []).join(' | '),
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#E5DAC9] text-sm text-[#241418] hover:bg-[#F2ECE1] cursor-pointer"
                  >
                    <Bookmark className="w-4 h-4" />
                    Save Recommendation
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: SAVED IDEAS */}
      {tab === 'saved' && (
        <div>
          {savedIdeas.length === 0 ? (
            <div className="bg-white border border-[#E5DAC9] p-12 text-center text-sm text-[#665156]">
              No saved AI ideas yet. Generate a decoration concept or package match and click Save to keep it here.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {savedIdeas.map((idea) => (
                <div key={idea.id} className="bg-white border border-[#E5DAC9] p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-[#665156]">{idea.ideaType}</p>
                        <h3 className="font-display text-2xl font-semibold text-[#5C1022]">{idea.title}</h3>
                      </div>
                      <button
                        type="button"
                        aria-label={`Delete ${idea.title}`}
                        onClick={() => onDeleteIdea(idea.id)}
                        className="p-1.5 text-[#665156] hover:text-[#A61C2E] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#665156] leading-relaxed mt-2">{idea.summary}</p>
                    {idea.paletteHex && idea.paletteHex.length > 0 && (
                      <div className="flex gap-1.5 mt-3">
                        {idea.paletteHex.map((hex) => (
                          <span
                            key={hex}
                            className="w-6 h-6 border border-[#E5DAC9]"
                            style={{ backgroundColor: hex }}
                            title={hex}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E5DAC9] text-xs font-mono tabular-nums text-[#5C1022]">
                    Est. {formatINR(idea.estimatedInr)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
