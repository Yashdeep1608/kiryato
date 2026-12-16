import { initializeApp, getApps } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { addDoc, collection, getFirestore, serverTimestamp } from 'firebase/firestore';
import { firebaseConfig, leadsConfigured } from './firebaseConfig.js';

const KEY = 'kriyato.session.v1';
const app = () => getApps().find((entry) => entry.name === 'kriyato-site') || initializeApp(firebaseConfig, 'kriyato-site');
let signInTask;
let writes = 0;

function sessionId() {
  try {
    let id = sessionStorage.getItem(KEY);
    if (!id) { id = crypto.randomUUID(); sessionStorage.setItem(KEY, id); }
    return id;
  } catch { return crypto.randomUUID(); }
}

export async function recordSiteEvent(name, params, tags) {
  if (!leadsConfigured || writes >= 60) return;
  writes += 1;
  const firebaseApp = app();
  const auth = getAuth(firebaseApp);
  try {
    signInTask ||= signInAnonymously(auth);
    await signInTask;
    await addDoc(collection(getFirestore(firebaseApp), 'siteEvents'), {
      name, sessionId: sessionId(), demo: String(params.demo || 'home').slice(0, 20),
      feature: String(params.feature || '').slice(0, 80), action: String(params.action || '').slice(0, 80),
      channel: String(params.channel || '').slice(0, 20), seconds: Math.max(0, Math.min(3600, Number(params.seconds) || 0)),
      campaignId: String(tags.campaignId || '').slice(0, 80), utmSource: String(tags.utmSource || '').slice(0, 80),
      utmMedium: String(tags.utmMedium || '').slice(0, 80), utmCampaign: String(tags.utmCampaign || '').slice(0, 80),
      utmContent: String(tags.utmContent || '').slice(0, 80), occurredAt: serverTimestamp(), schemaVersion: '1',
    });
  } catch { signInTask = null; }
}
