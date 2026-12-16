import { readFileSync } from 'node:fs';

// Writes one clearly labelled fictional lead to the configured live Firebase project.
const config = JSON.parse(readFileSync(new URL('../firebase-web-config.local', import.meta.url), 'utf8'));
if (config.projectId !== 'kriyato-6b350' || !config.apiKey) {
  throw new Error('Unexpected or incomplete Firebase web configuration.');
}

async function jsonResponse(url, options) {
  const response = await fetch(url, options);
  const body = await response.json();
  return { response, body };
}

const auth = await jsonResponse(
  `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${encodeURIComponent(config.apiKey)}`,
  { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ returnSecureToken: true }) },
);
if (!auth.response.ok || !auth.body.idToken || !auth.body.localId) {
  throw new Error(`Anonymous sign-in failed: ${auth.body.error?.message || auth.response.status}`);
}
console.log('Anonymous Authentication: OK');

const values = {
  name: 'Kriyato Deployment Test', email: '', phone: '919999999999', contactMethod: 'whatsapp',
  service: 'Website', message: 'Fictional deployment test for the Kriyato enquiry form. No reply is needed.',
  sourceDemo: 'home', interests: '', utmSource: 'deployment', utmMedium: 'smoke-test', utmCampaign: '',
  agreed: true, authUid: auth.body.localId, schemaVersion: '1',
};
const fields = Object.fromEntries(Object.entries(values).map(([key, value]) => [key,
  typeof value === 'boolean' ? { booleanValue: value } : { stringValue: value },
]));
fields.submittedAt = { timestampValue: new Date().toISOString() };
const collection = `https://firestore.googleapis.com/v1/projects/${config.projectId}/databases/(default)/documents/leads`;
const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${auth.body.idToken}` };

const create = await jsonResponse(collection, { method: 'POST', headers, body: JSON.stringify({ fields }) });
if (!create.response.ok || !create.body.name) {
  throw new Error(`Valid lead create failed: ${create.body.error?.message || create.response.status}`);
}
console.log(`Valid fictional lead: OK (${create.body.name.split('/').at(-1)})`);

const read = await fetch(`https://firestore.googleapis.com/v1/${create.body.name}`, { headers });
if (read.status !== 403) throw new Error(`Lead read should be denied, received ${read.status}.`);
console.log('Client read denied: OK');

const deniedFields = { ...fields, agreed: { booleanValue: false } };
const denied = await fetch(collection, { method: 'POST', headers, body: JSON.stringify({ fields: deniedFields }) });
if (denied.status !== 403) throw new Error(`Invalid lead should be denied, received ${denied.status}.`);
console.log('Invalid lead create denied: OK');
