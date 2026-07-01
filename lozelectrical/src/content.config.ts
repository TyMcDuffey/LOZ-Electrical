// content.config.ts — LOZ Electrical
// The anti-doorway enforcement layer: pages missing genuinely unique local
// substance fail the build. Uniqueness is a compile error, not a style note.
import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** Global constants live in src/config/site.ts — brand, tracking number,
 *  text line, disclosure string, NAP wording. One source of truth. */

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),                       // benefit-led H1, hand-written
    slug: z.string(),
    metaTitle: z.string().max(60),           // hand-written override, required on pillars
    metaDescription: z.string().min(120).max(158),
    valueProp: z.string().min(120),          // above-the-fold, unique
    lakeAngle: z.string().min(400),          // [U] the differentiator section — REQUIRED
    signsYouNeedIt: z.array(z.string()).min(4),
    codeNotes: z.string().min(200),          // verify-with-authority framing enforced in review
    costFactors: z.array(z.object({ factor: z.string(), note: z.string() })).min(4),
    costRange: z.string().optional(),        // "[$X–$Y]" until calibrated with partners
    costPage: z.string().optional(),         // link to /costs/{slug}-cost/
    relatedLocations: z.array(reference('locations')).min(2).max(4),
    faqs: z.array(z.object({ q: z.string(), a: z.string().min(120) })).min(5),
  }),
});

const locations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/locations' }),
  schema: z.object({
    town: z.string(),
    slug: z.string(),
    tier: z.enum(['1', '2']),
    county: z.enum(['Camden', 'Miller', 'Morgan', 'Camden/Miller']),
    metaTitle: z.string().max(60),
    metaDescription: z.string().min(120).max(158),
    localIntro: z.string().min(400),         // [U] geography, mile markers, housing stock — REQUIRED
    commonJobs: z.array(z.object({
      job: z.string(),
      whyHere: z.string().min(80),           // [U] must explain the LOCAL reason
    })).min(3),
    permitAuthority: z.object({              // verified data, never fabricated
      name: z.string(),
      phone: z.string(),                     // '[VERIFY]' placeholder fails CI lint pre-launch
      url: z.string().url().optional(),
      verifiedDate: z.string(),              // shown on page; staleness check in CI
      notes: z.string().optional(),
    }),
    anchoredSections: z.array(z.object({     // e.g., Horseshoe Bend, Bagnell Dam Strip
      name: z.string(), anchor: z.string(), body: z.string().min(200),
    })).optional(),
    relevantServices: z.array(reference('services')).min(3),
    neighbors: z.array(reference('locations')).length(2),
    faqs: z.array(z.object({ q: z.string(), a: z.string().min(120) })).min(2),
  }),
});

const serviceLocations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/service-locations' }),
  schema: z.object({
    service: reference('services'),
    location: reference('locations'),
    metaTitle: z.string().max(60),
    metaDescription: z.string().min(120).max(158),
    localAngle: z.string().min(300),         // [U] the gate: real intersection substance or no page
    faqs: z.array(z.object({ q: z.string(), a: z.string().min(120) })).min(2),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    metaTitle: z.string().max(60),
    metaDescription: z.string().min(120).max(158),
    directAnswer: z.string().min(100).max(400), // snippet-target opening
    cluster: z.string(),
    moneyPage: reference('services'),        // exactly one money handoff
    verifiedDate: z.string().optional(),     // required if page makes permit/code claims
    datePublished: z.string(),
    dateModified: z.string(),
  }),
});

const costPages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/costs' }),
  schema: z.object({
    service: reference('services'),
    metaTitle: z.string().max(60),
    metaDescription: z.string().min(120).max(158),
    rangeSummary: z.string().min(150),       // calibrated with partner electricians
    calibrated: z.boolean().default(false),  // false blocks indexing (noindex) until real numbers exist
    factors: z.array(z.object({
      factor: z.string(), impact: z.enum(['low','med','high']), note: z.string(),
    })).min(5),
    scenarios: z.array(z.object({ label: z.string(), body: z.string().min(120) })).length(3),
    faqs: z.array(z.object({ q: z.string(), a: z.string().min(120) })).min(3),
  }),
});

export const collections = { services, locations, serviceLocations, articles, costPages };
