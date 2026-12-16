# Firebase deployment and operations for Kriyato

The site is deployed on Firebase project `kriyato-6b350`. The owner added `kriyato.in` in GoDaddy and Firebase Hosting, but public DNS still served a GoDaddy lander and HTTPS failed on 16 December 2026. The working `https://kriyato-6b350.web.app/` address remains the campaign-link destination until this is resolved. Hosting serves `dist`. The web app identifiers are in Git-ignored `.env.local`; do not commit that file. The enquiry form, Anonymous Authentication, and Firestore rules are live. Direct email, WhatsApp, and Instagram links also remain available.

## Custom domain status

The authoritative nameservers are GoDaddy `ns15.domaincontrol.com` and `ns16.domaincontrol.com`. Public Google DNS returned apex A records `15.197.148.33` and `3.33.130.190`, and `www` aliased to the apex. The HTTP response redirected with JavaScript to `/lander`; HTTPS failed to negotiate. These are not the live Kriyato site. In GoDaddy DNS, replace the parking/forwarding records with the exact A/CNAME/TXT records shown by Firebase Hosting's custom-domain setup for `kriyato.in` and `www.kriyato.in`. Keep Firebase's ownership TXT record. When Firebase shows Connected and HTTPS serves Kriyato from an independent network, update `src/adminModel.js` to the custom origin, rebuild, and deploy Hosting. Also verify Google sign-in from `/admin` on the custom domain; Firebase Authentication may require the domain in its authorised-domain list.

On 15 December 2026, one fictional REST lead and one fictional lead through the hosted form were saved successfully. The REST check also confirmed that a browser-authenticated client cannot read a lead or create one with `agreed: false`. These two test entries are labelled as deployment tests in Firestore. GA4 event arrival and reporting have not yet been verified.

## What is wired in the site

- One **Enquire with Kriyato** drawer appears on the homepage and every demo. It records the originating demo, service, selected reply channel, message, and any `utm_source`, `utm_medium`, and `utm_campaign` tags.
- After configuration, submitting the form signs in anonymously using the Firebase Authentication REST API, then creates one `leads` document using the Cloud Firestore REST API. The public site never reads lead documents.
- Analytics loads only after a visitor selects **Allow analytics**. It records `page_view`, `demo_view`, `feature_view`, `demo_action`, `engagement_time`, `contact_click`, `lead_submit`, and `intent_signal`. The food demo additionally records `demo_cart_add`, `demo_cart_abandon`, and `demo_order` for **sample** cart activity.
- Source and demo-interest fields help you understand an enquiry. Demo-interest history is included with a lead only if analytics was allowed in that browser session. No form name, message, email, or phone number is sent as an analytics event.

## Recreate or check the Firebase project setup

1. Create a Firebase project on the **Spark** plan. Enable Google Analytics during setup if you want visitor reports.
2. Add a **Web app** in Project settings. Copy the Web API key, project ID, app ID, and Analytics measurement ID into a new `.env.local` copied from `.env.example`. These are web app identifiers, not private admin credentials. Never put a service-account key or private secret in a `VITE_` variable.
3. Under **Authentication → Sign-in method**, enable **Anonymous**. The form uses it only when someone submits an enquiry.
4. Create the default **Cloud Firestore** database in Standard edition. Pick a region suitable for the business and its users. Start in production mode, then publish the rules in [`firestore.rules`](firestore.rules). They allow only validated anonymous `leads` creates and deny all browser reads, updates, and deletes.
5. Restart the local Vite server after editing `.env.local`. Submit a fictional enquiry. Check that exactly one document appears in Firestore `leads`. Check the document's `sourceDemo`, `service`, `contactMethod`, `submittedAt`, and UTM values. Test the form from a demo route and from the homepage.
6. In Analytics, use **DebugView** or Realtime to check events after choosing **Allow analytics**. Create event-scoped custom dimensions for `demo`, `feature`, `action`, `channel`, and `service`; create a custom metric for `seconds` if you want the custom visible-time event in reports. Report totals may take time to populate.

Example `.env.local`:

```dotenv
VITE_FIREBASE_API_KEY=your_web_api_key
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_APP_ID=your_web_app_id
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

The app needs `VITE_FIREBASE_API_KEY` and `VITE_FIREBASE_PROJECT_ID` for lead writes, and `VITE_FIREBASE_MEASUREMENT_ID` for Analytics. Other values are kept for the standard Web app configuration and future Firebase SDK work. `firebase.json` deploys Hosting from `dist`, Firestore rules/indexes, and the Anonymous Authentication provider. Deploy the built site with `npm.cmd run build` followed by `firebase deploy --only hosting --project kriyato-6b350`; deploy rule or auth changes with their matching `--only` target.

## What each report means

| Question | Signal |
| --- | --- |
| Which demo is opened most? | `demo_view` grouped by `demo` |
| Which site features are seen? | `feature_view` grouped by `demo` and `feature` |
| How long is a visible page used? | GA4 engagement reports; custom `engagement_time` with `seconds` and `demo` |
| Which contact route gets clicks? | `contact_click` grouped by `channel` and `demo` |
| Which visitors show interest? | Aggregate `intent_signal` when multiple demos are explored or a sample cart is started |
| Which enquiries can we actually contact? | Firestore `leads` documents submitted voluntarily |
| Is the sample food cart abandoned? | `demo_cart_add` followed by `demo_cart_abandon` on leaving with items; this is a concept metric, not a real sale |

**A particular IP's visit count is not available from this setup.** Google Analytics uses IP addresses during collection for location processing but does not log or store raw IP addresses for your reports. Use GA4's pseudonymous users and sessions to understand repeat visits. An IP can also represent many people or change for one person, so it would not identify a reliable buyer. A visitor becomes a contactable lead only after they submit the form. [Google's Analytics data explanation](https://support.google.com/analytics/answer/6004245?hl=en).

## Live-site operations and remaining checks

- Firestore rules were deployed and checked with allowed and denied live requests on 15 December 2026. Re-run `node scripts/firebase-deployment-smoke.mjs` only when you intend to create another clearly labelled test lead.
- Anonymous authentication and validation rules do **not** stop a determined bot from creating accounts and writing leads. Add abuse protection before publishing the form broadly. Firebase recommends App Check for Firestore; this REST-only preview does not send App Check tokens, so **do not enable App Check enforcement yet**. A later integration can add the Firebase SDK with reCAPTCHA Enterprise App Check, or move submission behind a rate-limited backend. [Firebase App Check setup](https://firebase.google.com/docs/app-check/web/recaptcha-enterprise-provider).
- Spark can stop a product for the remainder of its quota period if its free allowance is exceeded. As checked on 2 December 2026, Cloud Firestore's free allowance includes 20,000 document writes and 50,000 reads per day for one free database; check current pricing before launch. [Firestore free quota](https://firebase.google.com/docs/firestore/quotas), [Spark plan](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans).
- Firestore does not automatically email you when a lead is created. Use the Firebase console to review leads initially. An email alert would need a separately configured service or backend; this checkout does not claim to send one.
- Confirm the contact links are actively monitored, define a lead-retention period, review access to the Firebase project, and check GA4 DebugView or Realtime after consenting on the live site.

## References

- [Firebase Authentication REST anonymous sign-in](https://firebase.google.com/docs/reference/rest/auth/)
- [Cloud Firestore REST API and Firebase ID tokens](https://firebase.google.com/docs/firestore/use-rest-api)
- [Cloud Firestore Security Rules](https://firebase.google.com/docs/firestore/security/rules-conditions)
- [Firebase Analytics for Web](https://firebase.google.com/docs/analytics/web/get-started)
# Campaign desk (16 December 2026)

The private dashboard is at `/admin`. It uses Google sign-in and Firestore rules allowing the verified Google account `yashdeeps0509@gmail.com` to read leads, site events and campaigns. Change the email in both `firestore.rules` and `src/admin.jsx` if the owner account changes. Google sign-in is configured in `firebase.json`; deploy `auth`, `firestore`, and `hosting` after building.

Create a campaign in the dashboard with a name, platform, creative label and destination demo. The generated landing link adds UTM source, medium, campaign, content and a campaign ID. Put that link in an ad or social profile. The separate direct WhatsApp link contains a reference in its prepared message; it does not create a site visit. Ads Manager impressions, clicks and spend are manual fields; there is no Meta API connection.

Only consented visitors create internal `siteEvents`. Reports count browser sessions, demo views, feature views, contact-link clicks and submitted enquiries. Contact clicks are not confirmed messages. The admin Activity view loads the most recent 2,000 events and 500 leads, so long-term totals may be incomplete at higher volume. Firestore rules validate public event writes but cannot fully prevent automated spam. The deployed `/admin` page, anonymous read denials and validated event write were live-tested on 16 December 2026. Owner Google login and campaign creation still need an interactive owner sign-in test.
