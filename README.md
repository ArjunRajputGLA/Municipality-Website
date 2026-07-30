# Civic Wayfinder

# Lovable Prompt Pack — Production-Grade Municipal Government Website

Distilled from nyc.gov, austintexas.gov and start.stockholm.

**How to use:** Lovable will not one-shot a 20-page government portal. Paste **Prompt 0** into
Project Settings → Knowledge (it persists across every message). Then send **Prompt 1** as your
first message and work through Prompts 2–12 one at a time, letting each build finish before
sending the next. Swap the `CITY IDENTITY` block for your real client at any point — everything
else stays.

---

## Prompt 0 — Project Knowledge (paste into Settings → Knowledge, not chat)

```
PROJECT: Meridian City — official website of a mid-size municipal government (pop. ~1.2M).
This is a public service utility, not a marketing site. Every screen is judged on whether a
stressed resident can complete a task in under 60 seconds.

STACK (do not deviate)
- React 18 + TypeScript + Vite, React Router v6, Tailwind CSS, shadcn/ui, lucide-react icons,
  Recharts for data viz, date-fns for dates, react-hook-form + zod for all forms.
- No backend. All content lives in typed modules under /src/data/*.ts. No localStorage-only
  state that breaks on refresh — use React context + a seeded in-memory store.
- Path aliases: @/components, @/data, @/lib, @/hooks, @/pages.

NON-NEGOTIABLE RULES
1. Accessibility is a feature, not a checklist. WCAG 2.2 AA minimum. Semantic landmarks, skip
   link, visible 2px focus ring on every interactive element, 44x44px minimum touch targets,
   aria-live on status regions, form errors bound via aria-describedby, no meaning conveyed by
   colour alone, prefers-reduced-motion respected everywhere.
2. Plain language. Grade 8 reading level. Sentence case. Active voice. Buttons name their
   outcome ("Pay bill", not "Submit"). The verb on the button is the verb in the confirmation.
3. Every list has an empty state, a loading skeleton and an error state. Every form has
   inline validation and a confirmation screen with a reference number.
4. Every page has a breadcrumb (except home), an H1, a "Last updated" date, and a
   "Was this page helpful? Yes / No" footer widget.
5. Responsive from 360px to 1920px. Test the 360px case mentally before you ship a component.
6. Dummy data must read like a real city: real-sounding street names, department names,
   phone numbers, ticket numbers, rupee/dollar amounts, dates spread across 2025–2026.
   Never "Lorem ipsum", never "Service 1 / Service 2", never placeholder@example.com.
7. NAVIGATION: any of the 84 services must be reachable in 3 clicks or fewer from the
   homepage, and 2 or fewer from search. No page is ever a dead end — every page ends with
   a clear "what to do next". A user must always be able to answer "where am I, what can I
   do here, and how do I get back" without thinking.
8. VISUAL QUALITY: this must look like a designed product, not a document. Government
   restraint means disciplined, not drab — earn the beauty through photography, confident
   full-bleed colour bands, typographic contrast and craft in small details, never through
   decoration. No section of the page should be more than one scroll-height of undifferentiated
   white.

BANNED (these make it look AI-generated)
- Purple/blue gradients, glassmorphism, blurred blobs, neon glows.
- Emoji used as icons. Giant fully-rounded pill buttons everywhere. Centred hero + three
  feature cards SaaS-landing-page layout.
- Drop shadows for hierarchy — use 1px hairline rules instead.
- Marketing copy ("Empowering communities", "Seamlessly connecting citizens"). Government
  voice is flat, specific and useful.
- Fake trust badges, fake testimonials, "Trusted by 10,000+ citizens" counters.
```

---

## Prompt 1 — MASTER: design system, app shell, homepage

```
Build the foundation of Meridian City's official government website.

=== CITY IDENTITY (swap this block for a real client later) ===
Name: City of Meridian          Population: 1,214,000
Seal/wordmark: a simple 2-colour geometric mark — a bridge arch over three water lines —
  plus the words "CITY OF MERIDIAN" in expanded uppercase. Build it as inline SVG, no images.
Contact line: 311 (or 1-800-MERIDIAN), City Hall, 400 Civic Plaza, Meridian
Wards: 12          Departments: 24          Motto: "Est. 1868 · Serving every ward"
==============================================================

--- DESIGN DIRECTION: "CIVIC WAYFINDING" ---
The visual language comes from municipal signage and public notice boards, not from SaaS.
Think enamel street signs, transit departure boards, ward survey maps, permit stamps.
Cool, institutional, high-contrast, dense with useful information. Confident and quiet.

Colour tokens (define as CSS variables in index.css, then map into tailwind.config.ts —
never hardcode a hex in a component):
  --ink        #101922   body text, masthead background
  --navy       #123B6D   primary actions, links, focus ring
  --green      #1C6B4A   positive/normal status, the seal
  --amber      #C8791A   advisory / changed today / attention
  --red        #B3261E   emergency, closure, overdue
  --fog        #F4F6F8   page background (cool paper, NOT cream)
  --paper      #FFFFFF   card surfaces
  --rule       #D8DEE5   1px hairlines — the primary separation device
Dark mode: --ink becomes #E8EDF2 on a #0B1017 background; lift navy to #5B92D6, green to
#3E9E76, amber to #E09B45, red to #E06258 for contrast. Ship a light/dark toggle in the
utility bar that respects prefers-color-scheme on first load.

Typography (Google Fonts, load with display=swap, preconnect):
  Display  — "Archivo", used at 600/700 with tight tracking (-0.02em) for H1/H2 and the
             wordmark. Uppercase + letter-spacing 0.08em for eyebrows and section labels.
  Body     — "Public Sans" 400/600. Body copy 17px/1.6. Max measure 68ch on prose pages.
  Utility  — "IBM Plex Mono" 500 for statuses, timestamps, ticket numbers, ward codes,
             amounts, table figures. This mono/grotesk contrast IS the brand.
Type scale: 13 / 15 / 17 / 20 / 24 / 32 / 44 / 60px.

Geometry & materials:
  Border radius 4px maximum — 0px on tables, inputs inside tables, and status pips.
  Separation by 1px --rule hairlines, never by shadow. Shadows only on modals/popovers.
  12-column grid, 1240px max content width, 24px gutters (16px under 768px).
  Vertical rhythm on an 8px scale; section padding 96px desktop / 56px mobile.
Motion: almost none. 150ms ease-out on hover/focus. One exception — see the signature element.

--- VISUAL RICHNESS: how this stays attractive without becoming a template ---
The restraint above governs the *system*. The page still has to be beautiful. Beauty here
comes from five sources, in this order of importance:

1. PHOTOGRAPHY carries the warmth. Every category card, department page, portal card, news
   item, event and audience card gets a real photograph of civic life — markets, buses,
   libraries, a swimming pool, roadworks, a council chamber, a park at golden hour. Source
   from Unsplash. Apply one consistent treatment so 40 different photos still feel like one
   site: 6% desaturation, a +4% contrast lift, and a bottom-up --ink gradient scrim from
   0% to 55% opacity where text sits over the image. Fixed aspect ratios — 16:9 for news,
   13:5 for portal cards, 4:3 for department headers, 1:1 for people. Never stretch, always
   object-cover with a sensible focal point.
2. SURFACE RHYTHM breaks the scroll. Alternate section backgrounds down the homepage so no
   two adjacent bands share a surface: fog → paper → INK (full-bleed, light text) → fog →
   NAVY (full-bleed) → paper → fog → INK. The dark bands are what stop the page reading as
   an endless white document. Sections on --ink or --navy invert their type and rules
   automatically via a data-surface attribute — build that as a real mechanism, not by
   hand-overriding colours per section.
3. TYPOGRAPHIC CONTRAST is the main decorative device. Every section opens with the same
   three-part header: a mono uppercase eyebrow at 13px with 0.08em tracking, a 1px --rule
   line running to the edge of the column, then an Archivo 32–44px heading. Large mono
   numerals are used as texture wherever there is a figure worth showing — "84 services",
   "₹1,240 per resident", "12 wards", "MRD-2026-014782", "Closes in 6 days". Set these at
   32–60px in IBM Plex Mono 500 with tabular figures. This is the cheapest and most
   effective way to make a data-heavy site look designed.
4. CRAFT IN THE SMALL DETAILS is what separates good from generic. Specify and apply:
   - Card hover: the 1px --rule border becomes 2px --navy, the trailing chevron slides 4px
     right, any image inside scales to 1.02 over 400ms ease-out. Nothing lifts or shadows.
   - Link affordance: underlined with a 2px offset in body prose; chevron-terminated on
     cards; an external-link glyph plus a visually-hidden "opens in a new tab" for offsite.
   - Status pips: 8px solid circles, always paired with a text label, never colour alone.
   - Tables: zebra-free, hairline row rules, tabular-figure alignment on all numeric
     columns, a sticky header on scroll.
   - Focus ring: 2px --navy with a 2px white offset — designed, not the browser default.
   - Skeletons that match the exact geometry of the content they replace, with a slow
     left-to-right shimmer that respects prefers-reduced-motion.
5. A REPEATING MOTIF drawn from the seal — the bridge arch over three water lines. This is
   the one visual risk and it must appear in exactly four places, never more: as a large
   low-contrast watermark bottom-right of the --ink footer, as a 24px section divider
   between the last two homepage bands, as the drawing in all empty-state and 404
   illustrations (2-colour line art in --navy and --rule, one consistent style), and as the
   loading indicator (the arch drawing itself in). Do not scatter it anywhere else.

Illustration policy: empty states, the 404, confirmation screens and the benefits screener
get simple 2-colour line illustrations in the motif's style. No 3D renders, no isometric
clip-art, no stock illustration libraries, no gradients inside illustrations.

--- NAVIGATION & WAYFINDING ---
Treat findability as the primary feature. A resident arrives stressed, on a phone, with one
task. Build all of the following:

SEARCH is the front door.
  - Above 1024px the search field is permanently visible in the masthead, never collapsed
    behind an icon. Below that, an icon that opens a full-screen overlay.
  - Cmd/Ctrl+K opens it from anywhere; Escape closes and returns focus to the trigger.
  - Type-ahead after 2 characters, results grouped by type (Services / Pages / News /
    Departments / Forms) with a count per group, matched terms bolded, full ↑↓ + Enter
    keyboard navigation and a visible active-row highlight.
  - The empty search panel is useful, not blank: "Recent searches" (last 5), "Popular right
    now" (6 chips), and "Top tasks" (4 links).
  - Misspellings resolve — "propaty tax", "gabage", "buildng permit" must all find the right
    service. Include a "Showing results for X — search instead for Y" line.

ORIENTATION — the user always knows where they are.
  - Breadcrumbs on every page except home. On mobile, collapse middle levels into a "…"
    button that opens a dropdown of the skipped levels; always keep the parent visible.
  - The active top-level nav item carries aria-current="page" and a 3px --navy underline,
    and stays marked while anywhere inside that section.
  - Long pages (service detail, department, transparency, budget, accessibility statement)
    get an in-page contents rail: a sticky right-hand list of section anchors with
    scroll-spy highlighting on desktop, and a horizontally scrolling tab strip that sticks
    beneath the masthead on mobile.
  - Filter and search state lives in the URL. Browser back restores both the filters and
    the scroll position — this is the most commonly broken thing on government sites.

THE MEGA-MENU opens on click, not hover — hover menus misfire and fail keyboard and touch
  users. If you support hover on desktop, use a 200ms intent delay and a safe-triangle
  cursor path. Escape closes it, focus is trapped while open, and it returns focus to the
  trigger. Each panel column has a heading that is itself a link to that section's landing
  page, and each panel ends with a "See all in [section] →" row.

MOBILE navigation.
  - A persistent bottom action bar, 56px tall, four labelled items with icons:
    Search · Report · Pay · Menu. It is the single biggest usability win on this site —
    the three most common tasks are always one thumb-reach away.
  - The drawer never nests more than two levels: tapping a section replaces the panel and
    shows a "‹ Back to menu" row rather than pushing an ever-deeper stack.
  - The drawer opens with the 8 most-used tasks pinned above the full navigation, under a
    "Top tasks" eyebrow.

NO DEAD ENDS.
  - Every task page ends with a "What to do next" block: 3 contextual links plus the
    relevant department's phone number.
  - Every confirmation screen offers the next likely action, not just "Done".
  - Build /a-z, a plain alphabetical index of all 84 services and 24 departments with sticky
    letter headers and a jump bar — the fallback for anyone who does not know which category
    their problem lives in. Link it from the footer and from every empty search result.
  - A "Recently viewed" strip (last 4 pages) in the footer area of interior pages.

PROGRESS. Every multi-step flow shows "Step 2 of 5" plus the named steps, marks completed
  steps as revisitable, and never loses entered data when the user goes back.

--- SIGNATURE ELEMENT (this is what the site is remembered for) ---
"TODAY IN MERIDIAN" — a live civic status board directly under the hero, styled like a
transit departure board. Full-bleed --ink panel, hairline column rules between cells,
IBM Plex Mono labels in uppercase, a date stepper (◀ Thu 30 Jul 2026 ▶) on the left.
Six status cells, each: service name / a coloured status pip + one-word state / one line of
detail / a mono "updated 06:00" timestamp.
  Waste collection      ● On schedule       Zone B collected today
  Parking restrictions  ● In effect         Alternate side, 8am–11am
  Municipal schools     ● Open              Normal hours
  Water supply          ● Advisory          Low pressure in Wards 4, 7
  Air quality           ● Moderate          AQI 84
  Public transit        ● Delays            Blue Line +12 min
Cells whose state changed in the last 24h get an amber left border and a single 2s pulse on
the pip — the ONLY animation on the page, and it is disabled under prefers-reduced-motion.
Stepping the date re-renders the board from seeded data. Wrap in role="status" aria-live="polite".
Mobile: horizontal snap-scroll carousel of the six cells with a scroll-position indicator.

--- APP SHELL ---
1. Utility bar (--ink, 13px, 36px tall): language switcher (English, Español, 简体中文,
   العربية, हिन्दी, Français, Tiếng Việt, Kreyòl — dropdown, sets the html lang attribute),
   Sign language guide, Text size A/A/A, Light/dark toggle, "Saved pages (0)" with a bookmark
   icon, "Sign in".
2. Emergency ribbon: dismissible, three severity levels (info/navy, advisory/amber,
   emergency/red) with an icon and a "Read the full alert" link. Show one advisory by default.
3. Official-site notice: a collapsible one-line strip — "An official website of the City of
   Meridian" with a lock icon; expands into two short paragraphs explaining .gov domains and
   HTTPS. Copy the nyc.gov pattern.
4. Masthead: seal + wordmark left, mega-menu centre, search icon + a solid "Call 311" button
   right. Sticky on scroll with a hairline bottom rule; collapses to a compact 56px bar.
5. Mega-menu — 7 top items, each opening a full-width panel with 3–5 grouped columns:
   Services · Departments · Living in Meridian · Business & permits · Around town ·
   City government · Get involved.
   Column groups under "Living in Meridian": Housing / Utilities & waste / Public health /
   Public safety / Pets & animals. Under "Business & permits": Start a business / Permits &
   inspections / Doing business with the City / Licences. Under "City government": Council /
   Boards & commissions / Mayor's office / Find your ward / Meetings & minutes.
   Keyboard: full arrow-key navigation, Escape closes, focus trapped while open.
   Mobile: full-screen drawer with accordion sections and a persistent search field.
6. Footer: 4 link columns (Popular services / City government / Report & pay / About this
   site), the seal, social row, RSS link, then a legal strip — Accessibility statement,
   Privacy notice, Cookie settings, Terms, Website feedback, © 2026 City of Meridian.

--- HOMEPAGE SECTIONS, IN ORDER ---
A. HERO — a real municipal photograph (Unsplash: city hall, riverfront, a market street) at
   45vh with a subtle --ink scrim, a small mono photo credit bottom-right. Over it:
   H1 "Hello, Meridian. What do you need today?" in Archivo 60px, and a 64px-tall search
   field with a visible label, type-ahead suggestions from the services dataset, and four
   popular-search chips below (Pay property tax · Waste collection day · Building permit ·
   Report a pothole). NOT a centred marketing hero — the search field is left-aligned in an
   8-column well.
B. TODAY IN MERIDIAN — the signature status board described above.
C. POPULAR SERVICES — 8 tiles in a 4x2 grid. Each: a lucide icon in --navy, the service name
   in Archivo 20px, a one-line description, and a mono "Most visited" tag on the top 3.
   Hairline-ruled, no shadows, whole tile is the link target.
D. FIND A SERVICE — an embedded preview of the faceted directory: a left filter rail
   (Category checkboxes with counts, Department checkboxes with counts), a sort control
   (Relevance / A–Z / Z–A), "Showing 9 of 84 services", 9 result cards, and a
   "View all 84 services" button. Filters must actually work here, not just look real.
E. REPORT & REQUEST (311 panel) — a two-column band on a --navy surface: left, a short
   explanation of what 311 handles; right, five stacked action links with chevrons —
   Report a problem · Check the status of a request · Report a water emergency ·
   Report a power outage · Download the Meridian 311 app.
F. I WANT TO… — audience navigator, 4 wide cards: Residents · Businesses · Visitors ·
   New to Meridian. Each card lists its 5 most common tasks as links, not just a CTA.
G. NEWS — one featured story (16:9 image, 24px headline, dek, mono relative timestamp
   "8 hours ago") plus 4 compact items in a 2x2 grid. "View all news" link, right-aligned.
H. WHAT'S NEW — accordion, 4 items, each expanding into a structured record with labelled
   fields "What's happening?" / "Who's it for?" / a CTA button / a thumbnail. Copy the
   nyc.gov pattern exactly — it is unusually good at communicating scope.
I. EVENTS — next 3 events as horizontal rows: a mono date block (JUL / 28) on the left,
   then title, time range, venue with address, and a category tag. "View all events" link.
J. BENEFITS & SCHEMES — a screener CTA band: "You may qualify for help with housing, food,
   childcare or utility bills." + "Check what you're eligible for" button + a photo.
K. CITY PORTALS — 8 image cards (Stockholm's sub-portal pattern), each with a 13:5 photo,
   a category heading, and 4–6 sub-portal links underneath: Schools & childcare · Support &
   family · Youth in Meridian · Things to do · Traffic & streets · Building & housing ·
   Business & organisations · Council & politics.
L. BUDGET AT A GLANCE — a compact open-data band: a Recharts stacked bar of FY2026-27 spend
   by function, three mono KPI figures (Total budget / Per resident / Capital projects), and
   links to the full budget, the open data portal and current tenders.
M. WATCH MERIDIAN — city TV block: a livestream card ("Council meeting — live now" with a
   red dot) and two recent video cards with durations.
N. CONTACT TRIPTYCH — three equal cards with hairline rules: Contact us (phone, email,
   City Hall hours) · Report a fault (streetlight, pothole, graffiti) · Find your councillor
   (ward lookup entry point).
O. ALL CITY SERVICES — a full A–Z accordion of every service category and its links, so the
   homepage doubles as a sitemap. Collapsed by default with an "Expand all" control.

Build the shell, the design system, all routes as stubs, and the complete homepage now.
Create /src/data/ with typed placeholder modules I'll populate in the next step.
```

---

## Prompt 2 — The data layer

```
Create the full dummy dataset under /src/data/ as typed TypeScript modules with exported
interfaces. This is the backbone — be generous and realistic, no placeholders.

services.ts — 84 services. Fields: id, slug, title, shortDescription, longDescription (3–5
  paragraphs of real plain-language guidance), department, categories[], isMostVisited,
  isOnline, estimatedTime, cost, whatYouNeed[] (documents/info required), steps[] (numbered),
  relatedServices[], relatedLinks[], contactPhone, lastUpdated.
  Categories: Activities, Building, Business, Financial, Government, Health, Household,
  Problems & complaints, Public safety, Transportation, Utilities.
  Include the real municipal workhorses: view your waste collection schedule, pay property
  tax, pay a water bill, apply for a residential building permit, apply for a trade licence,
  adopt a pet, apply for a city job, contest a parking ticket, get a birth certificate,
  request a public record, book a community hall, apply for a short-term rental licence,
  report a streetlight outage, request a bulk waste pickup, register a new business.

departments.ts — 24 departments: name, slug, mission, director name + title, phone, email,
  address, office hours, serviceCount, budgetShare, headerImage, 4 quick links.
  e.g. Meridian 311, Water, Energy, Resource Recovery, Development Services, Police, Fire,
  Public Health, Parks & Recreation, Public Library, Transportation & Public Works,
  Municipal Court, Animal Services, Housing, Economic Development, City Clerk, Finance,
  Human Resources, Arts & Culture, Watershed Protection, Emergency Management, Equity &
  Inclusion, Technology Services, Small Business Support.

news.ts — 30 press releases across the last 6 months: title, dek, body (4–6 paragraphs),
  department, publishedAt, image, tags. Real municipal subject matter: budget adoption, a
  heat advisory, a new bus corridor, a pool reopening, a flood ban lifted, a proclamation,
  a senior appointment, a small-business red-tape reform package.

events.ts — 20 events: title, description, start/end datetime, venue name + full address or
  "Virtual", category, isFree, registrationUrl, image.

alerts.ts — 5 alerts with severity info|advisory|emergency, title, body, startsAt, endsAt.

statusBoard.ts — a seeded generator returning the six daily statuses for any given date, so
  the date stepper produces stable, plausible variation (weekends differ from weekdays).

wards.ts — 12 wards: number, name, councillor (name, party-neutral title, photo, phone,
  email, surgery hours), population, boundaryDescription, wasteCollectionDay,
  pollingStation, 3 active local projects.

council.ts — mayor + 12 councillors, plus 18 upcoming/past meetings with date, body name,
  agendaUrl, minutesUrl, videoUrl, status.

tenders.ts — 40 procurement notices: reference number, title, department, category,
  estimatedValue, publishedAt, closesAt, status (open|closing soon|closed|awarded),
  documentsCount.

notices.ts — 25 statutory notices for the digital bulletin board: reference, title, type
  (planning|licensing|by-law|meeting|land acquisition), postedAt, takedownAt, body.

jobs.ts — 18 vacancies: title, department, grade, salaryRange, type, closingDate, location,
  summary, requirements[].

budget.ts — 6 fiscal years of revenue and expenditure by function (public safety, transport,
  utilities, parks, health, housing, admin, debt service), plus per-resident figures.

openData.ts — 4 datasets with 30+ rows each: 311 requests by ward and month, building
  permits issued, park usage, water consumption.

payments.ts — 5 mock bills for the signed-in demo user: type, accountNumber, amount, dueDate,
  status (due|overdue|paid), plus a 12-item payment history.

requests.ts — 8 mock 311 requests for the demo user: ticket number (format MRD-2026-014782),
  type, status (received|assigned|in progress|resolved|closed), openedAt, lastUpdate,
  assignedDepartment, location, a timeline array of status changes with timestamps.

Also add /src/lib/search.ts — a client-side fuzzy search over services, departments, news
and events, returning grouped, ranked results with matched-term highlighting.
```

---

## Prompt 3 — Services directory and service detail template

```
Build /services and /services/:slug.

/services — the faceted directory, the most-used page on the site.
- Sticky left filter rail (desktop) / bottom-sheet filter drawer (mobile): Category
  checkboxes with live counts, Department checkboxes with live counts, an "Online services
  only" toggle, and "Clear all filters".
- Toolbar: result count ("Showing 12 of 84 services"), sort (Relevance / A–Z / Z–A), and a
  view toggle (list / grid).
- Active filters render as removable chips above the results.
- All filter, sort and page state syncs to the URL query string so results are shareable and
  the back button behaves. Restore state from the URL on load.
- Result card: title, one-line description, department badge, category tags, a mono
  "Most visited" marker where applicable, an "Online" indicator.
- Pagination, 12 per page, with proper aria-labels and a "Go to page" control.
- Empty state: "No services match these filters" + the three closest alternatives + a
  "Clear filters" action.

/services/:slug — the service detail template. Left column (68ch max):
  breadcrumb → department badge + category tags → H1 → a one-sentence summary in 20px →
  an optional highlighted callout box for a "New" or "Changed" notice → "What you'll need"
  as a checklist → numbered "How to do it" steps → cost and processing time in a compact
  two-column mono table → collapsible FAQ → "Last updated" date.
Right rail (sticky, 320px): a primary action button (e.g. "Start application"), a
  "Save this page" bookmark toggle that increments the utility-bar counter, "Need help?"
  with the department's phone and hours, Related links, and a share menu.
Bottom: "Was this page helpful? Yes / No" — selecting No reveals a short comment box and a
  thank-you confirmation.
Mobile: the right rail's primary action becomes a sticky bottom bar.
```

---

## Prompt 4 — 311: report a problem and check status

```
Build /report and /report/status — the highest-empathy flows on the site.

/report — a multi-step wizard with a numbered progress indicator, one question per screen,
Back always available, and all answers preserved when navigating backwards.
  Step 1 — What's the problem? A searchable category grid (Roads & footpaths, Waste &
    recycling, Water & drainage, Streetlights, Parks & trees, Noise, Animals, Abandoned
    vehicle, Graffiti, Building violation, Other) each with a lucide icon.
  Step 2 — Where is it? Address input with type-ahead against a seeded street list, an
    "Use my location" button, a landmark/description field, and a static map placeholder
    that shows a pin and resolves the ward from the address.
  Step 3 — Tell us more. Description textarea with a character counter, severity radio
    group, "Is this blocking the road?" toggle, and a photo upload dropzone that accepts
    up to 3 files and renders real thumbnails with remove buttons.
  Step 4 — How should we reach you? Name, phone, email, plus a "Report anonymously"
    checkbox that disables and dims the contact fields with an explanatory line.
  Step 5 — Review. A read-only summary of every answer with an "Edit" link beside each
    section, then "Submit report".
  Confirmation — a full page, not a toast: a large mono ticket number (MRD-2026-014783),
    the expected response time for that category, "Add to calendar", "Track this request",
    and "Report something else". Include a print-friendly stylesheet for this page.
Validation with zod + react-hook-form: errors appear on blur, are announced to screen
readers, and the first invalid field receives focus on a failed submit.

/report/status — look up a request by ticket number (with a "Find my ticket number" helper
that explains where it was emailed). Results render a status timeline: a vertical rail of
timestamped events with the current stage highlighted, the assigned department, the location,
the original description and photos, an estimated resolution date, and buttons to add a
comment or withdraw the request. Also show "Your recent requests" pulled from requests.ts
when the demo user is signed in.
```

---

## Prompt 5 — Payments and permits

```
Build /pay and /permits.

/pay — the payments hub.
- Four payment type cards: Property tax · Water & sewer · Waste collection fee ·
  Parking ticket. Each opens a lookup form (account number or ticket number + PIN/postcode).
- Lookup result: a bill summary card with the amount, due date, billing period, a status
  badge (Due / Overdue / Paid), and a "Download bill (PDF)" link.
- A mock checkout: payment method tabs (Card / Bank transfer / UPI), a card form with input
  masking and card-type detection, a fee breakdown showing any convenience charge, and a
  "Pay ₹X" button whose label carries the exact amount.
- Processing state → receipt page with a mono transaction reference, "Email receipt",
  "Download receipt", and "Set up autopay" as a secondary action.
- A "Payment history" table: sortable columns, status badges, downloadable receipts,
  and a CSV export button.
- Prominent "Payment plan available" callout for overdue bills — link it to a short
  eligibility explainer. Government sites that hide this fail their users.

/permits — permits and licences.
- A guided "What permit do I need?" wizard: 4 questions (What are you doing? Residential or
  commercial? Structural change? Estimated value?) → a results screen listing the required
  permits with fees, processing time and prerequisite documents.
- A browsable permit catalogue with filters by type and department.
- An application form with document upload slots, a save-as-draft action, and a
  submitted-applications table showing each application's stage in a horizontal step tracker
  (Submitted → Under review → Inspection scheduled → Approved).
- An inspection scheduler: pick a date from an availability calendar and a time slot,
  with a confirmation and a reschedule option.
```

---

## Prompt 6 — City government, ward lookup, transparency

```
Build /government, /government/find-my-ward, /government/council, /government/meetings,
/transparency and /tenders.

/government/find-my-ward — the standout utility.
  A single address or postcode input. On submit, render a results panel with: the ward
  number and name, the councillor's photo, contact details and surgery hours, the waste
  collection day, the nearest polling station, the police precinct, the school zone, the
  nearest library and park, and the three active local projects. Include a ward boundary
  illustration (styled SVG, not a real map service). Add "Save my ward" so the homepage
  status board and the events list can be filtered to it afterwards.

/government/council — the mayor's card, then a 12-card councillor grid filterable by ward,
  each linking to a profile page with biography, committee memberships, voting record
  summary and contact form.

/government/meetings — a table of council and committee meetings: date, body, status, and
  links to agenda, minutes and video. Filter by body and year. Show a "Watch live" banner
  when a meeting is in progress. Include "Sign up to speak at a meeting" as a clear CTA with
  its deadline stated.

/transparency — four sections: Budget (Recharts: multi-year stacked spend by function, a
  revenue donut, and a per-resident figure with a year-over-year delta), Open data (dataset
  cards with row counts, an inline sortable/filterable table preview and CSV download),
  Public records request (a form with a subject, date range, department and delivery
  preference, producing a reference number), and Financial reports (a downloadable document
  list with file types and sizes).

/tenders — procurement notices with filters by category, status and value band, sorted by
  closing date. Show a mono countdown ("Closes in 6 days") on open tenders, an amber
  "Closing soon" state under 72 hours, and a detail page with scope, eligibility, the
  document list and a submission checklist.

Also build /notices — the digital bulletin board of statutory notices. A dense, chronological,
table-like list with a type filter, a posted date and a takedown date, styled deliberately
like a physical notice board: mono metadata, hairline rules, zero decoration.
```

---

## Prompt 7 — News, events, departments, search

```
Build /news, /news/:slug, /events, /events/:slug, /departments, /departments/:slug, /search.

/news — a featured lead story, then a filterable grid (by department and date range) with
  relative timestamps for anything under 7 days and absolute dates beyond that. Include an
  RSS link and a "Subscribe to updates" email capture with a category picker.
/news/:slug — a readable article template: 68ch measure, 19px body, a media block with
  caption and credit, a "Media contact" box, share buttons, and 3 related stories.

/events — a month calendar view and a list view sharing the same URL state, with filters for
  category, ward, free/paid and accessibility features. Each event detail page has an
  agenda, venue with a directions link, accessibility notes (step-free access, sign language
  interpretation, hearing loop), and "Add to calendar" (ICS download).

/departments — a searchable grid of all 24, each card showing the department name, a
  one-line remit, its service count and its director.
/departments/:slug — a department page: header image, mission, director card, key services
  as a tile grid, department news, contact block with hours, and its budget share rendered
  as a small Recharts figure.

/search — global results grouped into tabs (All / Services / News / Events / Departments /
  Documents) with result counts on each tab, matched-term highlighting, filters, a "did you
  mean" suggestion for near-misses, and a genuinely useful empty state that offers the
  three most popular services and a link to contact 311.
```

---

## Prompt 8 — My Account, favourites, and mock sign-in

```
Build /my with a mock authentication layer (no real backend — a demo user seeded in context,
with a "Sign in as demo resident" button and no password field pretending to be secure).

/my dashboard — a personal civic overview:
  - "Your ward" summary card with the next waste collection day counted down in mono.
  - "Bills due" — outstanding amounts with a pay action, overdue items flagged in red.
  - "Your requests" — open 311 tickets with their current stage.
  - "Your applications" — permit applications with their step tracker.
  - "Saved pages" — the bookmark list that the utility-bar counter reflects, removable.
  - "Your reminders" — subscriptions to collection-day alerts, meeting notices, tender
    categories and news topics, each toggleable.
Sub-pages: /my/requests, /my/bills, /my/applications, /my/saved, /my/settings
  (contact details, notification channels — email, SMS, push — language preference,
  accessibility preferences including a reduce-motion and a high-contrast toggle that
  actually change the app).

The bookmark toggle must work site-wide: on service pages, news articles, events and
department pages. Persist it in context and reflect the count in the utility bar immediately.
```

---

## Prompt 9 — Accessibility, internationalisation, legal pages

```
Now make the site genuinely accessible and multilingual rather than nominally so.

1. Language switching: implement i18n with an en base and full translations for Spanish and
   Hindi across navigation, buttons, form labels, status board and homepage copy (other
   languages may fall back to English with a visible "This page is not yet translated"
   notice). Switching must set the html lang attribute, persist the choice, and correctly
   flip layout direction to RTL for Arabic — verify the masthead, mega-menu, breadcrumbs and
   status board all mirror properly.
2. Accessibility controls that do something: text size A/A/A scales the root font size and
   the layout reflows without breaking; high-contrast mode raises all pairs above 7:1;
   reduce-motion disables the status pip pulse and all transitions.
3. Full keyboard audit: skip-to-content link, logical tab order on every page, focus trapped
   in modals and the mobile drawer, focus returned to the trigger on close, Escape closing
   every overlay, arrow-key navigation in the mega-menu, tabs and the calendar.
4. Screen reader support: aria-live="polite" on the status board and search results,
   aria-live="assertive" on form submission errors, descriptive labels on all icon-only
   buttons, correct table headers with scope, and figure/figcaption on all charts with a
   text summary of what the chart shows.
5. Build /accessibility (a real accessibility statement: conformance level, known issues
   with target fix dates, how to report a barrier, alternative formats), /privacy,
   /terms, /cookies with a granular consent manager (Necessary / Functional / Statistics,
   with Necessary locked on), and /feedback.
6. Build a 404 page that is actually useful: search field, the 6 most popular services,
   and a "Report a broken link" action.
```

---

## Prompt 10 — Content quality and copy pass

```
Do a copy pass across the whole site. No new features.

- Rewrite every heading, button, helper text, empty state and error message in plain,
  specific municipal English at a grade 8 reading level. Cut all filler.
- Errors explain what happened and what to do next, in the interface's voice: "Enter your
  account number — it's the 10-digit number at the top of your bill", not
  "Invalid input" or "Oops! Something went wrong."
- Empty states invite an action: "You have no open requests. Report a problem to get started."
- Button labels match their outcomes and stay consistent across the flow: the button that
  says "Pay bill" produces a confirmation that says "Bill paid".
- Add real "Last updated" dates to every content page and a "Reviewed by [Department]" line.
- Verify no Lorem ipsum, no "Service 1", no example.com addresses, and no marketing language
  anywhere in the app.
```

---

## Prompt 11 — QA and polish pass

```
Final quality pass. Work through this list and fix what fails.

Responsive: test 360, 390, 768, 1024, 1440 and 1920px. The status board carousel, the filter
  drawer, the mega-menu drawer, all tables (horizontal scroll with a sticky first column),
  and the sticky mobile action bars must all behave.
States: every list has loading skeletons matching the final layout, an empty state and an
  error state with a retry action. No layout shift when data loads.
Forms: validation on blur, first-error focus, disabled submit while pending with a spinner
  and an accessible busy label, and no double submissions.
Performance: lazy-load route components, use responsive image sizes with width and height
  set to prevent CLS, and memoise the filter computations on the services directory.
Consistency: audit every component against the token system — flag and fix any hardcoded
  colour, any border radius above 4px, any drop shadow used for hierarchy, and any font that
  isn't Archivo, Public Sans or IBM Plex Mono.
Dark mode: check every page, including charts, status pips, the emergency ribbon and the
  masthead.
Print: give service detail pages, receipts, ticket confirmations and notices a clean print
  stylesheet with URLs expanded and navigation hidden.
SEO: unique title and meta description per route, Open Graph tags, a sitemap.xml, and
  GovernmentOrganization + Service JSON-LD structured data.
Finally, list anything you could not complete and why.
```

---

## Prompt 12 — Visual and navigation audit

```
Final audit against the two things that decide whether people use this site: can they find
things, and does it look like someone designed it. Go page by page and fix what fails.

NAVIGATION AUDIT
1. First-click test. For each of these tasks, count the clicks from a cold homepage load:
   find my waste collection day · pay a property tax bill · report a pothole · check a 311
   request · apply for a building permit · find my councillor · read the current budget ·
   find a job with the city. Any task over 3 clicks gets a shortcut added to Top tasks,
   the bottom bar, or the popular services grid. Report the click count for each.
2. Search every one of these and confirm the right service ranks first: "bin day",
   "garbage", "rubbish collection", "propaty tax", "pothole", "street light broken",
   "birth certificate", "dog licence", "noise complaint", "building permit". Add synonym
   and misspelling aliases to the search index wherever one fails.
3. Deep-link test: open a filtered services URL, a service detail page and a news article
   directly in a new tab. Each must render fully with correct breadcrumbs and correct
   active navigation state, with no flash of the homepage.
4. Back-button test: apply three filters, open a result, press back. Filters and scroll
   position must both be exactly restored.
5. Confirm every page has a breadcrumb, an H1, an active nav indicator, and a
   "What to do next" block. List any page missing one.
6. Mobile thumb-reach: on a 390px viewport, every primary action must sit in the lower
   two-thirds of the screen or in the bottom bar. Flag anything that doesn't.

VISUAL AUDIT
7. Scroll the homepage and every top-level page at 1440px and confirm no more than one
   viewport-height of undifferentiated white passes without a surface change, a photograph,
   a full-bleed band or a large mono figure. Fix any dead stretch.
8. Confirm every card, portal tile, department, news item and event has a real photograph
   with the standard treatment applied, and that no two adjacent cards use the same image.
9. Confirm every section uses the eyebrow + rule + heading device consistently, and that
   the mono/Archivo contrast is doing visible work on every page.
10. Confirm the arch motif appears in exactly four contexts and nowhere else.
11. Sweep for hardcoded hex values, radii above 4px, drop shadows used for hierarchy, and
    any font outside the three specified. Fix each.
12. Screenshot the homepage, /services, a service detail page and /report at 390px and
    1440px in both light and dark mode. Review your own screenshots and fix the three worst
    problems you see before reporting back.

Report what you changed, and list anything you could not fix and why.
```

---

## Appendix — swapping in a real client

Replace only the `CITY IDENTITY` block in Prompt 1 and the naming inside Prompt 2's datasets.
For an Indian ULB pitch, the mapping is:

| Meridian | Indian equivalent |
|---|---|
| 311 | Municipal helpline / Swachhata app integration |
| Wards + councillors | Wards + Parshads, Mayor, Municipal Commissioner |
| Property tax, water & sewer | Property tax (Griha Kar), Jal Kar, trade licence |
| Building permit | Building plan approval / OC / completion certificate |
| Public records request | RTI application under RTI Act 2005 |
| Digital bulletin board | Statutory notices, tenders on the e-procurement portal |
| Accessibility statement | GIGW 3.0 compliance + WCAG 2.1 AA |
| Language switcher | Hindi + English + regional language, with Hindi as default |

Add this line to Prompt 0 for Indian work: *"Follow GIGW 3.0 (Guidelines for Indian
Government Websites) conventions: Hindi/English toggle in the utility bar, an official
emblem in the masthead, a 'Last reviewed and updated on' stamp in the footer of every page,
and a visible website policies group."*

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/eb91b5da-5351-4390-b4b3-a54b30a3bb9f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
