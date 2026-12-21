import { firebaseConfig, leadsConfigured } from './firebaseConfig.js';

export const services = ['Website', 'Online store or bookings', 'Business portal', 'AI solution', 'Workflow automation', 'Marketing and leads', 'Other'];
export const demoIds = ['home', 'decor', 'medical', 'food', 'education', 'ai', 'ecommerce', 'hotel'];
const clean = (value, max) => String(value || '').trim().slice(0, max);
const shortTag = (value) => clean(value, 80).replace(/[^a-zA-Z0-9 _.-]/g, '');

export function validateLead(input) {
  const name = clean(input.name, 100);
  const email = clean(input.email, 160).toLowerCase();
  const phone = clean(input.phone, 20).replace(/[\s()-]/g, '');
  const message = clean(input.message, 2000);
  const contactMethod = input.contactMethod;
  if (name.length < 2) throw new Error('Please enter your name.');
  if (!services.includes(input.service)) throw new Error('Choose the service you want to discuss.');
  if (message.length < 20) throw new Error('Please add a little more detail about your project.');
  if (!['email', 'whatsapp'].includes(contactMethod)) throw new Error('Choose how you want us to reply.');
  if (contactMethod === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Enter a valid email address.');
  if (contactMethod === 'whatsapp' && !/^\+?[0-9]{10,15}$/.test(phone)) throw new Error('Enter a WhatsApp number with country code if outside India.');
  if (input.agreed !== true) throw new Error('Please agree to share these details so we can respond.');
  if (input.website) throw new Error('Unable to submit this enquiry.'); // Honeypot.
  return {
    name, email: contactMethod === 'email' ? email : '', phone: contactMethod === 'whatsapp' ? phone : '',
    contactMethod, service: input.service, message,
    sourceDemo: demoIds.includes(input.sourceDemo) ? input.sourceDemo : 'home',
    interests: clean(input.interests, 160),
    utmSource: shortTag(input.utmSource), utmMedium: shortTag(input.utmMedium), utmCampaign: shortTag(input.utmCampaign),
    utmContent: shortTag(input.utmContent), campaignId: shortTag(input.campaignId),
    agreed: true,
  };
}

async function postJson(url, body, token) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error('The enquiry could not be saved. Please try email or WhatsApp instead.');
  return response.json();
}

const firestoreFields = (data) => Object.fromEntries(Object.entries(data).map(([key, entry]) => [key, typeof entry === 'boolean' ? { booleanValue: entry } : { stringValue: String(entry) }]));

export async function submitLead(input) {
  const lead = validateLead(input);
  if (!leadsConfigured) throw new Error('Firebase is not connected yet. Please use email or WhatsApp.');
  const auth = await postJson(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${encodeURIComponent(firebaseConfig.apiKey)}`, { returnSecureToken: true });
  if (!auth.idToken || !auth.localId) throw new Error('The enquiry could not be saved. Please use email or WhatsApp.');
  const fields = firestoreFields({ ...lead, authUid: auth.localId, schemaVersion: '1' });
  fields.submittedAt = { timestampValue: new Date().toISOString() };
  const endpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(firebaseConfig.projectId)}/databases/(default)/documents/leads`;
  await postJson(endpoint, { fields }, auth.idToken);
  return true;
}
