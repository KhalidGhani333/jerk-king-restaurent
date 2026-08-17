# Jerk King Website Redesign - Project Phases

Source: `Jerk_King_Website_Redesign_Brief_Growth_Story.docx` (Section 12 - Delivery Plan and Team Responsibilities), mapped against current repo state (`src/`) on 2026-08-18.

Central story requirement (yaad rahay poore project mein): the site has to tell **one connected growth story** - Jerk King ka origin → Canada expansion → USA entry → aaj ka 8-restaurant chain (6 Canada + 2 USA) → future/franchise. Har phase isi narrative ko support karne ke liye hai.

---

## Phase 1 - Discovery
**Owner:** PM / Strategy · **Status:** 🔴 Not Started

- [ ] Verified business facts (founder story, history, leadership)
- [ ] Verified list of 6 Canadian + 2 U.S. restaurants (source-of-truth spreadsheet)
- [ ] Real hours, phone numbers, emails, map coordinates
- [ ] Confirmed ordering/delivery platform links per branch
- [ ] Technical audit of old site, existing URLs for redirect mapping
- [ ] Domain, hosting, analytics, CMS access handover

**Note:** `src/data/locations.ts` abhi placeholder data use kar raha hai (fake phone numbers jaise `(416) 555-0142`, order links jaise `#order/uber-eats`). Client verification ke baghair yeh launch-ready nahi hai.

---

## Phase 2 - Architecture
**Owner:** UX / PM · **Status:** 🟢 Complete (structure) - data model pending real content

- [x] Sitemap matches brief's required minimum templates: Home, Menu, Locations index, Individual location, Catering, Our Journey, Franchising, Contact, Careers, Legal pages, 404
- [x] Location data model scaffolded (`src/data/locations.ts` - name, address, coords, hours, services, ordering platforms, gallery)
- [x] Menu data model scaffolded (`src/data/menu.ts` - categories, prices, spice level, dietary tags)
- [x] Journey/timeline data model scaffolded (`src/data/journey.ts`)
- [x] Reviews and social data models scaffolded (`src/data/reviews.ts`, `src/data/social.ts`)
- [ ] Measurement plan (analytics event schema) - not wired to any analytics SDK yet

---

## Phase 3 - Content
**Owner:** Content / Client · **Status:** 🔴 Not Started

- [ ] Approved copy deck (headlines/support copy from the brief are drafted into components already, but not client-signed-off)
- [ ] Client-verified location data (replaces current placeholders)
- [ ] Final menus and prices by location/region
- [ ] Professional food and location photography (currently using `src/lib/images.ts` / `contentPhotos.ts` stock/placeholder imagery)
- [ ] Approved founder story, growth timeline with real dates ([YEAR]/[CITY]/[FOUNDER QUOTE] placeholders still needed per brief's accuracy rule)
- [ ] Legal content: privacy, terms, accessibility, nutrition/allergen statements (pages exist, legal text needs client/legal approval)

---

## Phase 4 - UX Design
**Owner:** UX Designer · **Status:** ✅ **Complete** (built directly into code, no separate wireframe deliverable)

- [x] Mobile + desktop flows implemented for: hero → order/location CTAs, location finder, menu browsing, catering form, franchise form
- [x] Sticky mobile action bar (`MobileActionBar.tsx`) with Order + Locations, per brief's mobile behaviour spec
- [x] Location-aware ordering flow (`OrderingContext.tsx`, `OrderModal.tsx`, `LocationFinder.tsx`)
- [x] "Reach order link in ≤3 steps" UX rule reflected in component structure

---

## Phase 5 - UI Design (Frontend Visual System)
**Owner:** UI Designer · **Status:** ✅ **Complete**

- [x] Design system: charcoal/cream base, Caribbean green/gold accents, restrained red for order CTAs (Tailwind config)
- [x] Typography system (display font for headlines, legible sans for body)
- [x] Reusable UI primitives: `Button`, `Kicker`, `Reveal`, `Photo`, `SpiceLevel`, `StarRating`, `CountUpNumber`, `ScrollProgress`
- [x] Motion (Framer Motion) kept subtle per brief's performance guidance
- [x] Icon system via `lucide-react`

---

## Phase 6 - Development
**Owner:** Development

### 6a. Frontend Build - **Status: ✅ Complete**
- [x] Home page with all 11 required sections (Header, Hero, Chain proof, Growth journey, Customer favourites, Nearest location, Journey preview, Catering, Reviews, Franchise, Social/footer) - `src/app/page.tsx` + `src/components/home/*`
- [x] Menu page + location-aware explorer (`MenuExplorer.tsx`, `MenuSpotlight.tsx`, `MenuItemRow.tsx`)
- [x] Locations index (map/list sync, country filters) + individual location template (`locations/page.tsx`, `locations/[id]/page.tsx`, `LocationsExplorer.tsx`, `LocationMap.tsx`, `LocationCard.tsx`)
- [x] Catering page + form (`CateringSection.tsx`, `CateringForm.tsx`, `CateringTrayCard.tsx`)
- [x] Our Journey page with full story structure (`journey/page.tsx`, `JourneyScroll.tsx`, `JourneyTeaser.tsx`)
- [x] Franchising page + application form (`FranchiseSection.tsx`, `FranchiseForm.tsx`)
- [x] Contact/feedback page (`ContactExperience.tsx`, `ContactForm.tsx`)
- [x] Careers page
- [x] Legal pages: Privacy, Terms, Accessibility, Nutrition (`LegalPageShell.tsx`)
- [x] 404 / not-found page
- [x] Global layout, header/footer, responsive nav (`Header.tsx`, `Footer.tsx`, `layout.tsx`)

### 6b. Backend / CMS / Integrations - **Status: 🔴 Not Started**
- [ ] CMS setup (no CMS wired - all content is static TS data files)
- [ ] Real geolocation/maps API (Google Maps or equivalent) - currently static coordinates only
- [ ] Live ordering platform integrations (Uber Eats/DoorDash/Skip/Grubhub) - currently placeholder `#order/...` links
- [ ] Form backends: catering/franchise/contact/careers currently have no CRM, email, or spam-protection wiring (no `src/app/api/*` routes exist yet)
- [ ] Analytics: GA4, GTM, Search Console - not integrated
- [ ] Structured data: Restaurant/LocalBusiness schema per location - not implemented
- [ ] SEO: metadata, sitemap.xml, robots, canonical tags, 301 redirects from old site - not implemented
- [ ] Admin roles/permissions, staging, backups, deployment pipeline

---

## Phase 7 - QA/UAT
**Owner:** QA / PM / Client · **Status:** 🔴 Not Started

- [ ] Functional testing (forms, ordering flow, location finder)
- [ ] Content QA (no placeholder copy/images/links in production)
- [ ] Accessibility audit (WCAG 2.2 AA - contrast, keyboard nav, focus states, alt text)
- [ ] Performance audit (Core Web Vitals, image optimization/lazy loading)
- [ ] Cross-device/browser QA
- [ ] SEO QA (schema, metadata, sitemap validation)

---

## Phase 8 - Launch
**Owner:** Development / PM · **Status:** 🔴 Not Started

- [ ] Domain/SSL, staging de-indexed
- [ ] Old URL → new URL redirect map
- [ ] Production backup/rollback plan
- [ ] Analytics/consent controls verified live
- [ ] Final sign-off: sitemap, copy, designs, all 8 locations
- [ ] CMS training, credentials, maintenance docs handed to client
- [ ] Post-launch monitoring owner + 30-day optimization review assigned

---

## Summary

| Phase | Status |
|---|---|
| 1. Discovery | 🔴 Not Started |
| 2. Architecture | 🟢 Structure complete, data model pending real content |
| 3. Content | 🔴 Not Started |
| 4. UX Design | ✅ Complete |
| 5. UI Design | ✅ Complete |
| 6a. Frontend Development | ✅ **Complete** |
| 6b. Backend/CMS/Integrations | 🔴 Not Started |
| 7. QA/UAT | 🔴 Not Started |
| 8. Launch | 🔴 Not Started |

**Agla step:** Phase 1 (Discovery) - client se verified location data, real photography, aur founder/growth-story content lena, taake Phase 3 (Content) aur Phase 6b (backend/integrations) shuru ho sakein. Frontend already sab required templates aur components ke saath ready hai.
