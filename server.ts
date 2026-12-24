import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT || 3000);
const MODEL = 'gemini-helium';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function safeJsonParse<T>(raw: string | undefined, fallbackError: string): T {
  if (!raw) {
    throw new Error(fallbackError);
  }
  const trimmed = raw.trim();
  const stripped = trimmed.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  return JSON.parse(stripped) as T;
}

function handleApiError(res: Response, err: unknown): void {
  const message = err instanceof Error ? err.message : 'Unexpected server error.';
  const lower = message.toLowerCase();
  if (lower.includes('api_key') || lower.includes('permission_denied') || lower.includes('403')) {
    res.status(503).json({
      error: 'AI service key is missing or invalid. Please verify GEMINI_API_KEY in Settings > Secrets.',
    });
    return;
  }
  if (lower.includes('429') || lower.includes('resource_exhausted') || lower.includes('quota')) {
    res.status(429).json({
      error: 'AI quota reached temporarily. Please wait a moment and try again.',
    });
    return;
  }
  res.status(500).json({ error: message });
}

const SANAM_PACKAGES_CONTEXT = `
Available Sanam Light Tent House Packages (Jandpur, District Kangra, HP 176081):
1. id: "silver-shagun" | name: "Silver Shagun" | baseInr: 85000 | perGuestInr: 180 | idealGuests: "100–250" | includes: Pleated waterproof pandal tent, basic warm fairy lights, floral entrance arch, standard stage backdrop, guest chairs with ivory covers, 2-hour sound setup.
2. id: "gold-kangra" | name: "Gold Kangra Heritage" | baseInr: 165000 | perGuestInr: 260 | idealGuests: "200–450" | includes: Ivory & maroon draped marquee tent, chandelier lighting & canopy fairy strings, custom rose & marigold mandap, grand entry gate with brass bells, draped banquet dining zone, DJ & sound lights.
3. id: "royal-dhauladhar" | name: "Royal Dhauladhar Grand" | baseInr: 295000 | perGuestInr: 380 | idealGuests: "300–700" | includes: Luxury German hanger / royal velvet pavilion, crystal chandeliers + architectural uplighting, carved royal mandap with fresh florals, haldi/mehndi marigold lounge setup, VIP family seating lounge, full baraat & reception lighting, generator backup.
4. id: "palace-exclusive" | name: "Palace Exclusive Suite" | baseInr: 450000 | perGuestInr: 520 | idealGuests: "400–1200" | includes: Multi-day full wedding tent & lighting production across Haldi, Mehndi, Pheras, and Reception, bespoke theme drapery, designer floral tunnel, ceiling floral installations, candlelit banquet dining, dedicated on-site production supervisor and dual silent generators.

Available Add-Ons:
- id: "floral-tunnel" | label: "Fresh Floral Entrance Tunnel" | priceInr: 28000
- id: "fairy-canopy" | label: "Full-Lawn Fairy Light Canopy" | priceInr: 35000
- id: "haldi-decor" | label: "Marigold Haldi & Mehndi Courtyard" | priceInr: 32000
- id: "dj-lighting" | label: "DJ Console & Truss Lighting" | priceInr: 24000
- id: "silent-dg" | label: "Silent Generator Backup (24 hrs)" | priceInr: 18000
- id: "vip-lounge" | label: "Royal Velvet VIP Family Lounge" | priceInr: 26000
`;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'Sanam Light Tent House API' });
  });

  // 1. AI Decoration Recommendation
  app.post('/api/ai/decorations', async (req: Request, res: Response) => {
    try {
      const { eventType, venueType, guestCount, budgetInr, colorMood, styleNotes } = req.body ?? {};
      const guests = Number(guestCount);
      const budget = Number(budgetInr);

      if (!eventType || typeof eventType !== 'string' || !venueType || typeof venueType !== 'string') {
        res.status(400).json({ error: 'Please select an event type and venue setting.' });
        return;
      }
      if (!Number.isFinite(guests) || guests < 20 || guests > 5000) {
        res.status(400).json({ error: 'Guest count must be between 20 and 5,000.' });
        return;
      }
      if (!Number.isFinite(budget) || budget < 25000 || budget > 50000000) {
        res.status(400).json({ error: 'Budget must be between ₹25,000 and ₹5,00,00,000.' });
        return;
      }

      const ai = getGeminiClient();
      const prompt = [
        `Design a tailored wedding decoration concept for a client of Sanam Light Tent House in Kangra Valley, Himachal Pradesh.`,
        `Event Type: ${eventType}`,
        `Venue Type: ${venueType}`,
        `Expected Guests: ${guests}`,
        `Decor & Tent Budget (INR): ₹${budget.toLocaleString('en-IN')}`,
        `Preferred Color Mood: ${String(colorMood || 'Royal Ivory, Deep Maroon & Gold').slice(0, 120)}`,
        `Extra Notes: ${String(styleNotes || 'Authentic Himachali warmth with refined modern elegance').slice(0, 400)}`,
        `Return practical, actionable tenting, drapery, floral, lighting, and seating decor recommendations realistic for Himachal Pradesh weather and venue logistics.`,
      ].join('\n');

      const interaction = await ai.interactions.create({
        model: MODEL,
        system_instruction:
          'You are the lead wedding scenographer for Sanam Light Tent House in Jandpur, Kangra, Himachal Pradesh. Give realistic, refined decoration concepts tailored to North Indian and Himachali celebrations with accurate INR estimates. Return strictly valid JSON matching the requested schema.',
        input: prompt,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              themeName: { type: 'string' },
              summary: { type: 'string' },
              palette: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    name: { type: 'string' },
                    hex: { type: 'string' },
                    usage: { type: 'string' },
                  },
                  required: ['name', 'hex', 'usage'],
                },
              },
              tentArchitecture: { type: 'string' },
              lightingPlan: { type: 'string' },
              floralStrategy: { type: 'string' },
              stageAndMandap: { type: 'string' },
              costBreakdown: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    item: { type: 'string' },
                    estimatedInr: { type: 'number' },
                    detail: { type: 'string' },
                  },
                  required: ['item', 'estimatedInr', 'detail'],
                },
              },
              totalEstimatedInr: { type: 'number' },
              regionalTips: { type: 'array', items: { type: 'string' } },
            },
            required: [
              'themeName',
              'summary',
              'palette',
              'tentArchitecture',
              'lightingPlan',
              'floralStrategy',
              'stageAndMandap',
              'costBreakdown',
              'totalEstimatedInr',
              'regionalTips',
            ],
          },
        },
      });

      const result = safeJsonParse<Record<string, unknown>>(
        interaction.output_text,
        'The AI service did not return a decoration concept.',
      );
      res.json(result);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  // 2. AI Budget Prediction
  app.post('/api/ai/budget-predict', async (req: Request, res: Response) => {
    try {
      const { totalBudgetInr, guestCount, ceremonyCount, season, venueType, priority } = req.body ?? {};
      const total = Number(totalBudgetInr);
      const guests = Number(guestCount);
      const ceremonies = Number(ceremonyCount || 2);

      if (!Number.isFinite(total) || total < 100000 || total > 100000000) {
        res.status(400).json({ error: 'Total wedding budget must be between ₹1,00,000 and ₹10,00,00,000.' });
        return;
      }
      if (!Number.isFinite(guests) || guests < 30 || guests > 5000) {
        res.status(400).json({ error: 'Guest count must be between 30 and 5,000.' });
        return;
      }

      const ai = getGeminiClient();
      const prompt = [
        `Predict a realistic Indian wedding budget breakdown in INR for a celebration in Kangra / Palampur, Himachal Pradesh.`,
        `Total Budget: ₹${total.toLocaleString('en-IN')}`,
        `Expected Guests: ${guests}`,
        `Number of Ceremonies/Days: ${ceremonies}`,
        `Season: ${String(season || 'Winter (Nov–Feb)').slice(0, 80)}`,
        `Venue Setting: ${String(venueType || 'Outdoor Lawn & Tent').slice(0, 80)}`,
        `Top Priority: ${String(priority || 'Balanced elegance & guest comfort').slice(0, 120)}`,
        `Use ONLY these exact category labels for every allocation row: "Tent & Canopy", "Lighting & Sound", "Mandap & Stage", "Catering", "Photography", "Floral Decor", "Attire & Jewellery", "Music & Band", "Miscellaneous". Ensure the sum of allocatedInr values is close to totalBudgetInr minus contingencyInr.`,
      ].join('\n');

      const interaction = await ai.interactions.create({
        model: MODEL,
        system_instruction:
          'You are an experienced wedding financial advisor for Himachal Pradesh weddings working with Sanam Light Tent House. Produce realistic INR category allocations using exact category strings and practical cost-saving advice.',
        input: prompt,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              overview: { type: 'string' },
              perGuestInr: { type: 'number' },
              contingencyInr: { type: 'number' },
              riskLevel: { type: 'string' },
              allocations: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    category: { type: 'string' },
                    title: { type: 'string' },
                    allocatedInr: { type: 'number' },
                    percent: { type: 'number' },
                    rationale: { type: 'string' },
                  },
                  required: ['category', 'title', 'allocatedInr', 'percent', 'rationale'],
                },
              },
              savingTips: { type: 'array', items: { type: 'string' } },
            },
            required: ['overview', 'perGuestInr', 'contingencyInr', 'riskLevel', 'allocations', 'savingTips'],
          },
        },
      });

      const result = safeJsonParse<Record<string, unknown>>(
        interaction.output_text,
        'The AI service did not return a budget prediction.',
      );
      res.json(result);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  // 3. AI Wedding Package Recommendations
  app.post('/api/ai/packages', async (req: Request, res: Response) => {
    try {
      const { eventType, guestCount, budgetInr, venueType, days, priorities } = req.body ?? {};
      const guests = Number(guestCount);
      const budget = Number(budgetInr);

      if (!Number.isFinite(guests) || guests < 20 || guests > 5000) {
        res.status(400).json({ error: 'Guest count must be between 20 and 5,000.' });
        return;
      }
      if (!Number.isFinite(budget) || budget < 50000 || budget > 50000000) {
        res.status(400).json({ error: 'Tent & decor budget must be between ₹50,000 and ₹5,00,00,000.' });
        return;
      }

      const ai = getGeminiClient();
      const prompt = [
        `Recommend the best Sanam Light Tent House wedding package(s) and add-ons for this customer.`,
        SANAM_PACKAGES_CONTEXT,
        `Customer Requirements:`,
        `- Event Type: ${String(eventType || 'Full Wedding').slice(0, 80)}`,
        `- Guest Count: ${guests}`,
        `- Tent & Decor Budget: ₹${budget.toLocaleString('en-IN')}`,
        `- Venue Type: ${String(venueType || 'Outdoor Lawn').slice(0, 80)}`,
        `- Event Duration (days): ${Number(days || 2)}`,
        `- Priorities: ${String(priorities || 'Grand lighting, waterproof tent, warm hospitality').slice(0, 300)}`,
        `Choose recommendedPackageId strictly from: "silver-shagun", "gold-kangra", "royal-dhauladhar", or "palace-exclusive".`,
        `Choose recommendedAddOnIds strictly from: "floral-tunnel", "fairy-canopy", "haldi-decor", "dj-lighting", "silent-dg", "vip-lounge".`,
      ].join('\n');

      const interaction = await ai.interactions.create({
        model: MODEL,
        system_instruction:
          'You are the senior event strategist at Sanam Light Tent House in Jandpur, Kangra, HP. Match customer needs honestly to the provided packages and add-ons with accurate math in INR.',
        input: prompt,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              recommendedPackageId: { type: 'string' },
              recommendedPackageName: { type: 'string' },
              fitSummary: { type: 'string' },
              recommendedAddOnIds: { type: 'array', items: { type: 'string' } },
              recommendedAddOnReasons: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    label: { type: 'string' },
                    reason: { type: 'string' },
                  },
                  required: ['id', 'label', 'reason'],
                },
              },
              estimatedTotalInr: { type: 'number' },
              alternativePackageId: { type: 'string' },
              alternativeNote: { type: 'string' },
              highlights: { type: 'array', items: { type: 'string' } },
            },
            required: [
              'recommendedPackageId',
              'recommendedPackageName',
              'fitSummary',
              'recommendedAddOnIds',
              'recommendedAddOnReasons',
              'estimatedTotalInr',
              'alternativePackageId',
              'alternativeNote',
              'highlights',
            ],
          },
        },
      });

      const result = safeJsonParse<Record<string, unknown>>(
        interaction.output_text,
        'The AI service did not return a package recommendation.',
      );
      res.json(result);
    } catch (err) {
      handleApiError(res, err);
    }
  });

  // Mount Vite middleware in dev or serve static dist in production
  const isProd = process.env.NODE_ENV === 'production' || fs.existsSync(path.resolve(process.cwd(), 'dist', 'index.html')) && process.env.VITE_DEV_MIDDLEWARE !== 'true';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sanam Light Tent House server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
