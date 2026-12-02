# Kriyato

Kriyato is a digital studio site for websites, enquiry flows, marketing work, and selected automation projects. The four sector previews are fictional concept demos; they are not client projects.

## AI workflow demo

Open the **AI solutions in action** section on Kriyato or visit `http://127.0.0.1:5173/?demo=ai`. This detailed concept shows how a business could use an existing OpenAI or Claude model inside a defined workflow. Select a predefined customer question about a website enquiry, bulk sweet order, or coaching course. The scripted automation then plays on its own, gradually revealing intake, classification, read-only business lookups, rule checks, a drafted reply, and a staff review handoff. A replay button restarts the selected example; no step-by-step clicks are needed.

The model selector is an illustrative adapter choice. Every output is scripted sample content: no model API, API key, database, inbox, payment, message, order, or CRM task is connected. The demo explains what production integration would require without claiming that the workflow is live.

## Local development

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite. To check a production build:

```powershell
npm.cmd run build
npm.cmd run preview
```

The project uses React, Vite, and plain CSS. It is currently a local build; no deployment has been configured. The old custom-domain file was removed because that domain is no longer owned.

Lead capture and visitor analytics are prepared for a future Firebase Spark project. See [FIREBASE_SETUP.md](FIREBASE_SETUP.md) for credentials, Firestore rules, event definitions, limits, and verification steps. Until the project is configured, the form is disabled and email, WhatsApp, and Instagram links remain available. This setup does not collect visitor IP addresses.

## Decor journey demo

Open **Explore concepts → Decor & interiors** or visit `http://127.0.0.1:5173/?demo=decor` while the local server is running. The demo includes a visitor website, a sample Instagram campaign path, and an owner enquiry desk. Submit a fictional project brief to see it appear in the desk. You can change its stage, next action, and notes, and create an editable sample reply. **Reset demo** restores the two starter enquiries.

All demo data stays in this browser's local storage. The campaign is not live, the response draft is generated from a local template rather than an AI service, and no messages are sent. Use sample information only.

## Medical journey demo

Open **Explore concepts → Medical & wellness** or visit `http://127.0.0.1:5173/?demo=medical`. The Hindi-first fictional clinic concept has a patient site, a visit guide, and a reception desk. The language and larger-text controls are part of the preview. A demo visit request appears in the reception desk, where staff can update its status and prepare an administrative reply.

The visit guide is a local, rules-based preview of a possible AI-assisted feature. It answers only clinic-process and visit-preparation questions, redirects health questions to a clinician, and sends no text to an AI service. Do not enter real patient information. Demo requests use browser local storage and are not real appointments. The generic illustrations were reused from the local `shiv-kripa-clinic-demo` reference; its doctor portraits and real clinic contact details were not reused.

The general visit-preparation checklist follows [NHS guidance on preparing questions and medicine lists](https://www.nhs.uk/nhs-services/gps/what-to-ask-your-doctor/). The guide's limited scope and human handoff are intentional; [WHO guidance on AI for health](https://www.who.int/news/item/18-01-2024-who-releases-ai-ethics-and-governance-guidance-for-large-multi-modal-models) emphasizes oversight and privacy. Any real clinic version would need practitioner-approved copy and an appropriate data-handling design.

## Food journey demo

Open **Explore concepts → Food & hospitality** or visit `http://127.0.0.1:5173/?demo=food`. Madhur Misthan Bhandar is a fictional local sweet shop. Its customer menu and owner desk share one demo data set: purchasing ingredients increases raw stock, preparing a batch consumes ingredients and increases finished stock, and sample online or counter sales reduce finished stock and update daily figures. The desk also shows a seven-day sales chart, stock watch and activity logs. **Reset demo** restores the sample data.

Prices, recipes, stock, suppliers and orders are illustrative. Data is stored only in the current browser. No real purchase, payment, order fulfilment or supplier message takes place.

## Education journey demo

Open **Explore concepts → Education** or visit `http://127.0.0.1:5173/?demo=education`. Udaan Learning Studio is a fictional coaching academy. The public site shows upcoming courses, teacher-linked YouTube playlists, and free or paid material previews. A teacher desk can add courses, public YouTube playlist links, materials, paper schedules and marks. The student portal shows sample student profiles, upcoming papers, recorded scores and subject performance; teacher changes appear there immediately. **Reset demo** restores the sample data.

The initial playlists are empty so a teacher can demonstrate adding their own real YouTube playlist URL without implying a fictional teacher owns someone else's videos. Sample free materials open short in-page previews; teacher-added HTTPS links can open full free resources. Paid material is a locked preview only: there is no checkout, account access control, file storage or payment. Student names and marks are fictional and stored only in this browser. Do not enter real student data.

## Content and contacts

The working business model is in [BUSINESS_FOUNDATION.md](BUSINESS_FOUNDATION.md). Public contact actions use `kriyato.it.solutions@gmail.com` and the WhatsApp number ending in `8422`, both confirmed as working by the owner. Before public launch, check the final copy, social links, phone response process, and any claims against current operations.
