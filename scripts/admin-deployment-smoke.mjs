import { readFileSync } from 'node:fs';
import { initializeApp, deleteApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { addDoc, collection, getDocs, getFirestore, serverTimestamp, terminate } from 'firebase/firestore';

const config = JSON.parse(readFileSync(new URL('../firebase-web-config.local', import.meta.url), 'utf8'));
if (config.projectId !== 'kriyato-6b350') throw new Error('Unexpected Firebase project.');
const app = initializeApp(config, 'admin-smoke');
const auth = getAuth(app);
const db = getFirestore(app);
await signInAnonymously(auth);

for (const name of ['leads', 'siteEvents', 'campaigns']) {
  try { await getDocs(collection(db, name)); throw new Error(`Anonymous ${name} read unexpectedly succeeded.`); }
  catch (error) { if (error.code !== 'permission-denied') throw error; }
  console.log(`Anonymous ${name} read denied: OK`);
}

const empty = { name: 'demo_action', sessionId: 'deployment-test', demo: 'home', feature: '', action: 'deployment_test', channel: '', seconds: 0, campaignId: '', utmSource: '', utmMedium: '', utmCampaign: '', utmContent: '', occurredAt: serverTimestamp(), schemaVersion: '1' };
await addDoc(collection(db, 'siteEvents'), empty);
console.log('Validated anonymous event write: OK');
try { await addDoc(collection(db, 'siteEvents'), { ...empty, action: 'invalid', privateData: 'not allowed' }); throw new Error('Invalid event write unexpectedly succeeded.'); }
catch (error) { if (error.code !== 'permission-denied') throw error; }
console.log('Invalid event write denied: OK');
await terminate(db);
await deleteApp(app);
