# LOZ Electrical — Build Status

**v1 repo · builds clean · 28 pages · ready for GitHub → Cloudflare Pages**

## ✅ Shipped in v1

**Infrastructure**
- Astro 5 + @astrojs/sitemap, static output, trailing slashes, sitemap + robots.txt
- Content collections with zod gates (the anti-doorway enforcement: thin pages fail the build)
- Design system per approved direction (Channel Ink / Open Water / Buoy Orange reserved for safety + call CTAs, Barlow Semi Condensed display, mile-marker chips, depth-gauge cost bars)
- BaseLayout: Organization + Breadcrumb schema, OG tags, sticky mobile call bar (call + text), disclosure footer, mobile nav
- Conversion layer from the research: tap-to-call in every hero, OneCall anti-platform block on money pages, "why we publish ranges" trust section on cost pages, `<!-- PHOTO -->` markers for real Blackmagic photography
- Cloudflare Pages Function stub at `functions/api/quote.ts` (form POST → redirect; email/SMS TODO)

**Pages (28)**
- Home (FAQPage schema, how-it-works, ESD safety band, dynamic service/town grids)
- 8 service pillars: dock-wiring · panel-upgrades · generator-installation · ev-charger-installation · vacation-rental-electrical · electrical-inspections · new-construction-wiring · electrical-repair (each: Service + FAQPage schema, lakeAngle, signs, code notes, cost factors, 5+ FAQs)
- Dock Electrical Safety pillar (emergency steps first, ESD explainer, NEC 555 / Ameren / LOZAEC in plain English with [VERIFY] tags)
- 8 Tier-1 locations: osage-beach · lake-ozark (Bagnell Dam Strip section) · camdenton · sunrise-beach · four-seasons (Horseshoe Bend section) · laurie · linn-creek · eldon (each: permit block w/ verifiedDate, common jobs w/ local reasons, 2+ FAQs, neighbor chips)
- 2 service×location seeds: dock-wiring × sunrise-beach, dock-wiring × osage-beach
- 1 cost page: dock-wiring-cost (**calibrated: false → noindex verified in output**)
- Hubs: /services/ /locations/ /costs/ /resources/ (graceful empty state) + About (founder story + how-we-vet + disclosures) + Contact (form → /api/quote, ?sent=1 banner) + 404

## 🔜 Tranche 2 (content, in priority order)
1. Remaining 12 S×L combos: dock×[lake-ozark, camdenton, laurie, four-seasons] · generator×[osage-beach, camdenton, four-seasons] · panel×[osage-beach, lake-ozark] · vacation-rental×[osage-beach, lake-ozark] · ev×[osage-beach]
2. 5 cost pages: panel-upgrade-cost · generator-installation-cost · ev-charger-installation-cost · hot-tub-wiring-cost · rewire-house-cost
3. 8 articles: nec-555-dock-requirements · ameren-dock-permit-electrical · federal-pacific-zinsco-panels · aluminum-wiring-lake-homes · ev-charging-lake-condos · rental-ready-electrical-checklist · electrical-permits-lake-of-the-ozarks · homeowner-electrical-work-missouri
4. 7 Tier-2 locations: gravois-mills · rocky-mount · kaiser · roach · climax-springs · greenview · brumley
5. Polish: self-hosted Barlow woff2 (replace Google Fonts link), OG images, real photos at every `<!-- PHOTO -->` marker

## 🔑 Launch integrity checklist (before the phone number goes live)
- [ ] **Handshake with ≥1 licensed electrician** who agrees to take referred calls (the pitch: free exclusive leads vs $1,400+ CAC on Angi)
- [ ] Buy lozelectrical.com (+ lozelectrician.com defensive) via Cloudflare Registrar
- [ ] Missouri SoS name search → fictitious name or LLC filing
- [ ] Tracking number live (Twilio/CallRail) → replace `[TRACKING-NUMBER]` in `src/config/site.ts`
- [ ] Missed-call auto text-back rule (~$1/mo Twilio — the 78%-first-responder stat, weaponized)
- [ ] Wire `functions/api/quote.ts` to email (MailChannels/Resend) + SMS alert
- [ ] **Permit verification pass**: call every authority in the location files, replace `[VERIFY]` phones and `TBD` verifiedDates (CI lint idea: grep for `[VERIFY]` fails deploy)
- [ ] **Cost calibration** with partner electricians → replace `[$X–$Y]`, flip `calibrated: true`
- [ ] Shoot real photos (Blackmagic) for the PHOTO markers — docks, panels, honest work

## 📏 Validation thresholds (from 00-START-HERE)
<5 leads/mo at month 6 → iterate · 15–25/mo → formalize with partners · 40+/mo → real business decision

## Deploy
```
git init && git add -A && git commit -m "LOZ Electrical v1"
# push to GitHub → Cloudflare Pages → Framework: Astro
# Build command: npm run build   Output: dist
```
Custom domain: lozelectrical.com via Cloudflare (registrar + Pages in same dash).
