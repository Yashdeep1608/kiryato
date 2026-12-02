# Kriyato coding agent handoff

Updated 2 December 2026. This file describes the local checkout as it stands now. Read the current code and `git status` before changing anything; work may be in progress and uncommitted.

## Product and business intent

Kriyato is a founder-led digital studio serving businesses in Rajasthan and elsewhere in India. The site offers websites, enquiry and follow-up flows, selected marketing work, and useful AI or automation projects. The former SaaS product and lost domain are not part of this site. Do not add SaaS pricing, inactive product links, old domain references, or a narrative about the old site.

The four sector projects and AI Lab are **fictional capability demos**, not completed client work. Keep that distinction visible on the homepage, within demos, and in any new marketing copy. Do not invent client names, testimonials, revenue, campaign results, medical qualifications, or a large delivery team. See [BUSINESS_FOUNDATION.md](BUSINESS_FOUNDATION.md) for positioning, offers, sales approach, and open business decisions.

The owner wants this business to grow based on demand. Do not describe the public offer in terms of their job, weekly availability, or an arbitrary fixed budget.

## Runtime and entry points

- React 19, Vite 6, plain CSS, and `lucide-react`; JavaScript/JSX with ES modules. `package.json` has no router, Firebase SDK, state library, or backend.
- `src/main.jsx` owns the homepage and selects a full-page demo from `?demo=decor|medical|food|education|ai`. `?demo=...` is the current route contract. `src/LeadWidget.jsx` is rendered next to `<App />`, so its enquiry control appears on every route.
- `vite.config.js` uses `base: './'` for relative asset paths. This is a local build for now. No hosting, domain, or deployment has been chosen.
- Run `npm.cmd run dev` for local viewing and `npm.cmd run build` for a production build. In PowerShell, prefer `npm.cmd` if script execution blocks `npm.ps1`.
- Existing focused model/validation tests can be run with `node --test src\foodModel.test.js src\educationModel.test.js src\aiWorkflowModel.test.js src\leadService.test.js`.

## Demo map

| Route | Main files | Current behaviour and boundary |
| --- | --- | --- |
| `?demo=decor` | `src/DecorJourney.jsx`, `src/decor.css` | Fictional interior studio; visitor site, sample Instagram campaign path, owner enquiry desk, stages, reply draft. Demo enquiries live in browser `localStorage`; no campaign or message is sent. |
| `?demo=medical` | `src/MedicalJourney.jsx`, `src/medical.css` | Fictional Hindi-first clinic; patient site, local rules-based visit guide, reception desk. No diagnosis, real AI, real appointment, or patient-data service. Keep human/clinician handoff and sample-data boundaries. |
| `?demo=food` | `src/FoodJourney.jsx`, `src/foodModel.js`, `src/food.css` | Fictional misthan bhandar; menu and sample cart plus purchase, batch production, stock, sales, and seven-day figures. Shared demo state lives in browser `localStorage`; no real order or payment. Food sample cart analytics is in `FoodJourney.jsx`. |
| `?demo=education` | `src/EducationJourney.jsx`, `src/educationModel.js`, `src/education.css` | Fictional coaching centre; courses, teacher-added YouTube playlists, free/paid material previews, paper schedule, marks, student performance. Paid content has no checkout or access control. Student data is fictional and browser-local. |
| `?demo=ai` | `src/AIJourney.jsx`, `src/aiWorkflowModel.js`, `src/ai*.css` | AI Lab: select a predefined business question and watch the whole scripted workflow reveal itself automatically. The OpenAI/Claude selector is illustrative; no model API, external tool, inbox, CRM, or message is connected. Keep results labelled scripted. |

The homepage concept cards and service copy live in `src/main.jsx` with `src/style.css` and `src/ai-home.css`. The README contains fuller walkthroughs of each demo. New demo features should preserve the end-to-end example and show clearly when an action is simulated.

## Lead capture, contacts, and analytics

- `src/LeadWidget.jsx` and `src/lead-widget.css`: global enquiry drawer, WhatsApp/email/Instagram links, optional Firebase form, analytics choice. Contact details were confirmed as working by the owner, though not actively used; verify them before public launch. The form is disabled until configured.
- `src/leadService.js`: validates a lead, performs anonymous Firebase Authentication via REST, then writes one Cloud Firestore `leads` document via REST with the ID token. It saves the source demo and UTM tags. Browser code cannot read lead documents under the supplied rules.
- `src/firebaseConfig.js` reads `VITE_` values from `.env.local`; `.env.example` contains placeholders. Never place a service-account key or other private secret in client-side Vite variables. `.env.local` is ignored by Git.
- `firestore.rules`: validates anonymous `leads` creates and denies public reads, updates, deletes, and other collections. The rules have **not** been deployed or tested against a live Firebase project.
- `src/analytics.js`: consent-gated GA4 loading and allowlisted events. It records page/demo/feature views, actions, contact clicks, visible engagement time, lead outcomes, and sample food cart events. Do not send names, contact details, message text, student/patient details, or other personal data as analytics event parameters. Feature tracking observes sections added after initial render.
- `public/privacy.html` explains the intended data handling. Update it when collection or providers change.
- [FIREBASE_SETUP.md](FIREBASE_SETUP.md) is the setup and verification checklist. No real Firebase project credentials are present. Live writes, Security Rules, Analytics reports, spam protection, and notification delivery remain unverified. This REST-only version does not provide App Check tokens; do not enable Firestore App Check enforcement without implementing them. Firestore does not automatically email new leads.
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

- Create the owner's Firebase Spark project and set `.env.local` from its web configuration; enable Anonymous Authentication, create Firestore, publish and test `firestore.rules`, then verify a fictional lead and consented GA4 events. Follow `FIREBASE_SETUP.md`.
- Add abuse protection before broad public use of the form and decide how new-lead notifications will reach the owner.
- Choose hosting and a new domain only after the site and contact process are reviewed. The project is intentionally local at present.
- Replace concept proof with real, permissioned project stories as actual work is delivered.
