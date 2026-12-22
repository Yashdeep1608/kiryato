# Kriyato coding agent handoff

Updated 16 December 2026. This file describes the local checkout as it stands now. Read the current code and `git status` before changing anything; work may be in progress and uncommitted.

## Product and business intent

Kriyato is a founder-led digital studio serving businesses in Rajasthan and elsewhere in India. The site offers websites, enquiry and follow-up flows, selected marketing work, and useful AI or automation projects. The former SaaS product and lost domain are not part of this site. Do not add SaaS pricing, inactive product links, old domain references, or a narrative about the old site.

The six sector projects and AI Lab are **fictional capability demos**, not completed client work. Keep that distinction visible through concept labels and within demos, without a blanket disclaimer below the homepage cards. Do not invent client names, testimonials, revenue, campaign results, medical qualifications, or a large delivery team. See [BUSINESS_FOUNDATION.md](BUSINESS_FOUNDATION.md) for positioning, offers, sales approach, and open business decisions.

The owner wants this business to grow based on demand. Do not describe the public offer in terms of their job, weekly availability, or an arbitrary fixed budget.

Marketing work belongs in [marketing/README.md](marketing/README.md) and its linked strategy, content, sales and experiment files. Use those as the handoff for a separate CMO-focused chat; record measured results only when real campaigns or conversations produce them.

## Runtime and entry points

- React 19, Vite 6, plain CSS, and `lucide-react`; JavaScript/JSX with ES modules. `firebase` is installed, but the lead form currently uses the existing REST implementation; there is no router, state library, or app backend.
- `src/main.jsx` owns the homepage and selects full-page demos at `/demos/{decor|medical|food|education|ecommerce|hotel|ai}`. `src/demoRoutes.js` keeps old `?demo=...` links working through a redirect, preserving campaign parameters and hashes. `src/LeadWidget.jsx` is rendered next to `<App />`, so its enquiry control appears on every route.
- `admin.html` and `src/admin.jsx` provide the private campaign desk at `/admin`. It uses Google sign-in; Firestore rules restrict campaign, event and lead reads to the verified owner account. The owner email currently comes from the Firebase CLI account used for this project. Review it if ownership changes.
- `vite.config.js` uses `base: './'` for relative asset paths. Firebase Hosting serves `dist` on `kriyato.in`; `firebase.json` rewrites clean demo paths to their dedicated HTML entry points. Vite builds those pages from `demos/*.html`. The `/admin` domain is authorised for Firebase Authentication. `firebase.json` also defines Firestore rules and Anonymous Authentication.
- Run `npm.cmd run dev` for local viewing and `npm.cmd run build` for a production build. In PowerShell, prefer `npm.cmd` if script execution blocks `npm.ps1`.
- Existing focused model/validation tests can be run with `node --test src\foodModel.test.js src\educationModel.test.js src\aiWorkflowModel.test.js src\leadService.test.js`.

## Demo map

| Route | Main files | Current behaviour and boundary |
| --- | --- | --- |
| `/demos/decor` | `src/DecorJourney.jsx`, `src/decor.css` | Fictional interior studio; visitor site, sample Instagram campaign path, owner enquiry desk, stages, reply draft. Demo enquiries live in browser `localStorage`; no campaign or message is sent. |
| `/demos/medical` | `src/MedicalJourney.jsx`, `src/medical.css` | Fictional English-only clinic; patient site with service, doctor, contact and visit-history placeholders; scripted Medical AI with ten predefined process questions; department-based reception desk with specialist assignment placeholders. Sample requests and status changes stay in browser local storage. No diagnosis, live model, real appointment, or patient-data service. Keep the sample-data and clinician-handoff boundaries. |
| `/demos/food` | `src/FoodJourney.jsx`, `src/foodModel.js`, `src/food.css` | Fictional misthan bhandar; menu and sample cart plus purchase, batch production, stock, sales, and seven-day figures. Shared demo state lives in browser `localStorage`; no real order or payment. Food sample cart analytics is in `FoodJourney.jsx`. |
| `/demos/education` | `src/EducationJourney.jsx`, `src/educationModel.js`, `src/education.css` | Fictional coaching centre; courses, teacher-added YouTube playlists, free/paid material previews, paper schedule, marks, student performance. Paid content has no checkout or access control. Student data is fictional and browser-local. |
| `/demos/ecommerce` | `src/EcommerceJourney.jsx`, `src/ecommerceModel.js`, `src/ecommerce.css` | Fictional home-goods shop with catalogue, search, categories, wishlist, cart, coupon, simulated payment and local orders; admin inventory, products, categories, offers, banners, coupons, orders, campaign signals and illustrative margin view. No real gateway or buyer tracking. |
| `/demos/hotel` | `src/HotelJourney.jsx`, `src/hotelModel.js`, `src/hotel.css` | Fictional Jaipur heritage stay; date search, room inventory, sample offer and booking quote, simulated payment, scripted stay guide; owner calendar, reservations, rates, offers and illustrative booking insights. Guest details and bookings remain browser-local. No live hotel or payment system. |
| `/demos/ai` | `src/AIJourney.jsx`, `src/AIExplainers.jsx`, `src/aiWorkflowModel.js`, `src/ai*.css` | AI Lab: LLM basics, a scripted generative content draft demo at `#ai-gen`, and a scripted agent workflow at `#ai-workspace`. The latter plays automatically after a predefined question is selected. The OpenAI/Claude selector is illustrative; no model API, external tool, inbox, CRM, or message is connected. Keep results labelled scripted. |

The homepage concept cards and service copy live in `src/main.jsx` with `src/style.css` and `src/ai-home.css`. The README contains fuller walkthroughs of each demo. New demo features should preserve the end-to-end example and show clearly when an action is simulated.

`AI_CAMPAIGN_BRIEF.md` holds the two AI campaign concepts, deep links, draft messages and prerequisites. The Firebase Hosting links are public; the demos remain scripted concepts.

## Lead capture, contacts, and analytics

- `src/LeadWidget.jsx` and `src/lead-widget.css`: global enquiry drawer, WhatsApp/email/Instagram links, live Firebase form, analytics choice. Contact details were confirmed as working by the owner, though not actively used; confirm they are monitored before ads send traffic.
- `src/leadService.js`: validates a lead, performs anonymous Firebase Authentication via REST, then writes one Cloud Firestore `leads` document via REST with the ID token. It saves the source demo and UTM tags. Browser code cannot read lead documents under the supplied rules.
- `src/firebaseConfig.js` reads `VITE_` values from `.env.local`; `.env.example` contains placeholders. Never place a service-account key or other private secret in client-side Vite variables. `.env.local` is ignored by Git.
- `firestore.rules`: validates anonymous `leads` creates and denies public reads, updates, deletes, and other collections. Deployed and live-tested on 15 December 2026; `scripts/firebase-deployment-smoke.mjs` creates a labelled fictional test lead and checks read/invalid-write denials.
- `src/analytics.js`: consent-gated GA4 loading and allowlisted events. It records page/demo/feature views, actions, contact clicks, visible engagement time, lead outcomes, and sample food cart events. Do not send names, contact details, message text, student/patient details, or other personal data as analytics event parameters. Feature tracking observes sections added after initial render.
- `src/campaignTracker.js` stores a capped set of consented site events in `siteEvents` with session and campaign tags; it does not store raw IPs or form content. `src/adminModel.js` builds UTM links and campaign metrics. Admin campaign spend, impressions, and platform clicks are entered manually; no Meta API is connected. Direct WhatsApp ad visits cannot be measured as site visits.
- `public/privacy.html` explains the intended data handling. Update it when collection or providers change.
- [FIREBASE_SETUP.md](FIREBASE_SETUP.md) records the deployed setup and remaining checks. Public web app identifiers are in ignored `.env.local`; no private service-account credentials are present. Live lead writes and rule denials passed; GA4 reports, spam protection, and notification delivery remain unverified. This REST-only version does not provide App Check tokens; do not enable Firestore App Check enforcement without implementing them. Firestore does not automatically email new leads.
- Google Analytics does not provide a report of visits by raw IP address. Treat `intent_signal` and cart events as aggregate interest signals, not proof of an identified buyer or a real abandoned purchase. Only a voluntarily submitted enquiry is a contactable lead.

## How to work in this checkout

1. Inspect `git status --short` first. Preserve unrelated and uncommitted work. This checkout currently includes new and modified files that may not have been committed.
2. For a demo change, follow its existing JSX/CSS and pure model file where present. Keep sample state isolated to that demo and make reset behaviour predictable. Do not accidentally wire fictional customer, patient, or student data to the global lead form or external services.
3. For a new enquiry field, change the form, `validateLead`, Firestore field mapping, `firestore.rules`, privacy copy, and setup documentation together. Keep the explicit form agreement and server-side rule constraints.
4. For a new analytics event, use the allowlist in `src/analytics.js`, document its meaning, and keep analytics off until consent. Use stable event names and parameters so reports remain comparable.
5. Keep direct contact possible from every demo. Distinguish a demo's internal simulated action from a real enquiry to Kriyato.
6. Check `npm.cmd run build` after code changes. Run the relevant focused model or validation tests when behaviour changes. A passing build is not proof that Firebase, an external model, payments, ads, or messaging work live.
7. Do not deploy, publish, connect third-party accounts, or claim a production integration merely because local UI works. Record what was verified and what still needs real credentials or an external service.

## Current next steps when the owner chooses them

- Verify consented GA4 events in Realtime or DebugView and decide how new-lead notifications will reach the owner.
- Add abuse protection before broad paid traffic to the form. Anonymous auth and Firestore validation do not rate-limit determined bots.
- Deploy the SEO pages when approved, then submit `https://kriyato.in/sitemap.xml` in Search Console and request a home-page recrawl.
- Replace concept proof with real, permissioned project stories as actual work is delivered.
