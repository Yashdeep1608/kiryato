# Kriyato

Kriyato is a digital studio site for websites, enquiry flows, marketing work, and selected automation projects. Its six sector previews are interactive concepts shaped around sample business workflows, not completed client projects.

For business positioning, acquisition, content, sales and campaign decisions, start with the [marketing workspace](marketing/README.md). It is the handoff for the separate CMO/marketing chat and links to the living strategy and experiment files.

## AI workflow demo

Open the **AI solutions in action** section on Kriyato or visit `http://127.0.0.1:5173/demos/ai`. AI Lab explains LLM, generative AI and agentic workflows in plain language. Its new content demo at `/demos/ai#ai-gen` shows a fictional brief turning into three timed draft previews for a post, reply and headline. The existing workflow demo at `/demos/ai#ai-workspace` takes a predefined question about a website enquiry, bulk sweet order or coaching course, then gradually reveals intake, classification, read-only lookups, rule checks, a reply draft and staff handoff. Both sections have direct links suitable for distinct campaign landing destinations. See [AI_CAMPAIGN_BRIEF.md](AI_CAMPAIGN_BRIEF.md) for draft messages and readiness requirements.

The model selector is an illustrative adapter choice. Every output in both demos is scripted sample content: no model API, API key, database, inbox, payment, message, order, or CRM task is connected. The page explains what production integration would require without claiming that either demo is live AI.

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

The project uses React, Vite, and plain CSS. Firebase Hosting serves the site at `kriyato.in`. Demo pages have clean `/demos/...` URLs, unique HTML metadata, a sitemap, and a root favicon. Old `?demo=...` links redirect to the corresponding clean path.

## Google Search setup

After an approved Hosting deployment, confirm that `https://kriyato.in/favicon.png`, `https://kriyato.in/robots.txt`, and `https://kriyato.in/sitemap.xml` load. Submit the sitemap in Google Search Console and request indexing for the home page and the most important demo pages. Google chooses whether to show the favicon and sitelinks; the site provides crawlable pages and internal links but cannot force either search result feature.

The enquiry form is connected to Firebase project `kriyato-6b350`; Firestore rules and Anonymous Authentication are deployed. Consent-gated analytics has a measurement ID, but reporting still needs a live GA4 check. See [FIREBASE_SETUP.md](FIREBASE_SETUP.md) for the setup, verification results, limits, and remaining checks. This setup does not provide visitor IP-address reports.

## Private campaign desk

Open [Kriyato admin](https://kriyato.in/admin) and sign in with the authorised owner Google account. Create a campaign for a demo, select Instagram, Facebook or WhatsApp, attach an optional post/ad URL, then copy the tracked landing link. The dashboard shows consented visits and demo interest alongside submitted enquiries and their follow-up stages. Enter ad spend, impressions and platform clicks manually; a direct WhatsApp conversation is not a tracked website visit. The private Firestore rules prevent anonymous reads of campaigns, leads and activity.

## Decor journey demo

Open **Explore concepts → Decor & interiors** or visit `http://127.0.0.1:5173/demos/decor` while the local server is running. The demo includes a visitor website, a sample Instagram campaign path, and an owner enquiry desk. Submit a fictional project brief to see it appear in the desk. You can change its stage, next action, and notes, and create an editable sample reply. **Reset demo** restores the two starter enquiries.

All demo data stays in this browser's local storage. The campaign is not live, the response draft is generated from a local template rather than an AI service, and no messages are sent. Use sample information only.

## Medical journey demo

Open **Explore concepts → Medical & wellness** or visit `http://127.0.0.1:5173/demos/medical`. The English-only fictional clinic concept has a patient site, a scripted Medical AI guide, and a reception desk. The patient site shows department, doctor-profile and contact placeholders plus a sample visit timeline with follow-up status. A demo visit request appears in the reception desk, where staff can filter by department, assign a placeholder specialist, update status and prepare an administrative reply.

Medical AI is a local, scripted preview with ten predefined clinic-process and visit-preparation answers. It redirects personal health questions to a clinician and sends no text to an AI service. Do not enter real patient information. Demo requests use browser local storage and are not real appointments. The generic illustrations were reused from the local `shiv-kripa-clinic-demo` reference; its doctor portraits and real clinic contact details were not reused.

The general visit-preparation checklist follows [NHS guidance on preparing questions and medicine lists](https://www.nhs.uk/nhs-services/gps/what-to-ask-your-doctor/). The guide's limited scope and human handoff are intentional; [WHO guidance on AI for health](https://www.who.int/news/item/18-01-2024-who-releases-ai-ethics-and-governance-guidance-for-large-multi-modal-models) emphasizes oversight and privacy. Any real clinic version would need practitioner-approved copy and an appropriate data-handling design.

## Food journey demo

Open **Explore concepts → Food & hospitality** or visit `http://127.0.0.1:5173/demos/food`. Madhur Misthan Bhandar is a fictional local sweet shop. Its customer menu and owner desk share one demo data set: purchasing ingredients increases raw stock, preparing a batch consumes ingredients and increases finished stock, and sample online or counter sales reduce finished stock and update daily figures. The desk also shows a seven-day sales chart, stock watch and activity logs. **Reset demo** restores the sample data.

Prices, recipes, stock, suppliers and orders are illustrative. Data is stored only in the current browser. No real purchase, payment, order fulfilment or supplier message takes place.

## Education journey demo

Open **Explore concepts → Education** or visit `http://127.0.0.1:5173/demos/education`. Udaan Learning Studio is a fictional coaching academy. The public site shows upcoming courses, teacher-linked YouTube playlists, and free or paid material previews. A teacher desk can add courses, public YouTube playlist links, materials, paper schedules and marks. The student portal shows sample student profiles, upcoming papers, recorded scores and subject performance; teacher changes appear there immediately. **Reset demo** restores the sample data.

The initial playlists are empty so a teacher can demonstrate adding their own real YouTube playlist URL without implying a fictional teacher owns someone else's videos. Sample free materials open short in-page previews; teacher-added HTTPS links can open full free resources. Paid material is a locked preview only: there is no checkout, account access control, file storage or payment. Student names and marks are fictional and stored only in this browser. Do not enter real student data.

## Ecommerce journey demo

Open **Explore concepts → Ecommerce** or visit `http://127.0.0.1:5173/demos/ecommerce`. Aurá Living Goods is a fictional home-goods store. Browse categories and offers, search products, save a wishlist, add to bag, apply a coupon and place a sample order. The admin studio shows the same stock and orders, with product, category, offer, banner and coupon controls plus illustrative sales, margin and campaign signals. No real checkout gateway, shipping or visitor identification is connected; sample records and local actions stay in browser storage.

## Hotel journey demo

Open **Explore concepts → Hotels & stays** or visit `http://127.0.0.1:5173/demos/hotel`. The Haveli House is a fictional Jaipur hotel. Choose dates and guests, compare room availability, view a stay quote, try the sample offer code `STAY3`, and place a local demo booking without payment details. The owner desk shares that booking in its room calendar and reservation list, and allows sample rate, inventory and offer changes. Its occupancy, booking value and source figures use illustrative data, not real hotel performance. The scripted stay guide answers approved sample questions; no hotel, AI model or payment provider is connected.

## Content and contacts

The working business model is in [BUSINESS_FOUNDATION.md](BUSINESS_FOUNDATION.md). Public contact actions use `kriyato.it.solutions@gmail.com` and the WhatsApp number ending in `8422`, both confirmed as working by the owner. Before public launch, check the final copy, social links, phone response process, and any claims against current operations.
