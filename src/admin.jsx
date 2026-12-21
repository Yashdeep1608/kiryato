import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { addDoc, collection, doc, getDocs, getFirestore, limit, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore';
import { ArrowUpRight, BarChart3, Copy, ExternalLink, LayoutGrid, LogOut, Megaphone, MessageCircle, Plus, RefreshCw, Users, X } from 'lucide-react';
import { firebaseConfig, leadsConfigured } from './firebaseConfig.js';
import { campaignLinks, campaignMetrics, isTestLead, platforms, slugify, statuses, targets } from './adminModel.js';
import { gmailCompose } from './contactLinks.js';
import './admin.css';

const ownerEmail = 'yashdeeps0509@gmail.com';
const firebaseApp = leadsConfigured ? initializeApp(firebaseConfig, 'kriyato-admin') : null;
const auth = firebaseApp ? getAuth(firebaseApp) : null;
const db = firebaseApp ? getFirestore(firebaseApp) : null;
const freshForm = () => ({ title: '', slug: '', platform: 'instagram', platformUrl: '', medium: 'paid_social', creative: 'main', target: 'education', status: 'draft', spend: 0, impressions: 0, platformClicks: 0, notes: '' });
const money = (value) => `₹${Math.round(Number(value) || 0).toLocaleString('en-IN')}`;
const when = (stamp) => stamp?.toDate?.().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) || '—';
const unwrap = (snap) => ({ id: snap.id, ...snap.data() });

function Metric({ label, value, hint }) { return <div className="ad-metric"><span>{label}</span><strong>{value}</strong><small>{hint}</small></div>; }

function App() {
  const [user, setUser] = useState(undefined);
  const [tab, setTab] = useState('overview');
  const [campaigns, setCampaigns] = useState([]);
  const [events, setEvents] = useState([]);
  const [leads, setLeads] = useState([]);
  const [form, setForm] = useState(freshForm);
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const [days, setDays] = useState(30);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => auth ? onAuthStateChanged(auth, setUser) : (setUser(null), undefined), []);
  const isOwner = user?.email === ownerEmail && user.emailVerified && user.providerData.some((entry) => entry.providerId === 'google.com');

  async function refresh() {
    if (!db || !isOwner) return;
    setBusy(true); setNotice('');
    try {
      const [c, e, l] = await Promise.all([
        getDocs(query(collection(db, 'campaigns'), orderBy('createdAt', 'desc'), limit(200))),
        getDocs(query(collection(db, 'siteEvents'), orderBy('occurredAt', 'desc'), limit(2000))),
        getDocs(query(collection(db, 'leads'), orderBy('submittedAt', 'desc'), limit(500))),
      ]);
      setCampaigns(c.docs.map(unwrap)); setEvents(e.docs.map(unwrap)); setLeads(l.docs.map(unwrap));
    } catch (error) { setNotice(`Could not load private data: ${error.message}`); }
    finally { setBusy(false); }
  }
  useEffect(() => { if (isOwner) refresh(); }, [isOwner]);

  const cutoff = Date.now() - days * 86400000;
  const recentEvents = useMemo(() => events.filter((item) => (item.occurredAt?.toMillis?.() || 0) >= cutoff), [events, days]);
  const recentLeads = useMemo(() => leads.filter((item) => (item.submittedAt?.toMillis?.() || 0) >= cutoff && !isTestLead(item)), [leads, days]);
  const allSessions = new Set(recentEvents.filter((item) => item.name === 'page_view').map((item) => item.sessionId)).size;
  const overview = {
    demoViews: recentEvents.filter((item) => item.name === 'demo_view').length,
    contactClicks: recentEvents.filter((item) => item.name === 'contact_click').length,
    engaged: Math.round(recentEvents.filter((item) => item.name === 'engagement_time').reduce((sum, item) => sum + (Number(item.seconds) || 0), 0) / 60),
    qualified: recentLeads.filter((item) => ['qualified', 'proposal', 'won'].includes(item.status)).length,
  };
  const features = Object.entries(recentEvents.filter((event) => event.name === 'feature_view').reduce((acc, event) => ({ ...acc, [event.feature]: (acc[event.feature] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const demos = targets.slice(1).map((target) => ({ target, count: recentEvents.filter((event) => event.name === 'demo_view' && event.demo === target).length }));
  const maxDemo = Math.max(1, ...demos.map((item) => item.count));

  function editCampaign(campaign) { setEditing(campaign.id); setForm({ ...campaign }); setOpen(true); setTab('campaigns'); }
  function newCampaign() { setEditing(null); setForm(freshForm()); setOpen(true); setTab('campaigns'); }
  async function saveCampaign(event) {
    event.preventDefault(); setBusy(true); setNotice('');
    const payload = {
      title: form.title.trim(), slug: slugify(form.slug || form.title), platform: form.platform,
      medium: form.medium.trim(), creative: slugify(form.creative) || 'main', target: form.target,
      platformUrl: form.platformUrl.trim(),
      status: form.status, spend: Number(form.spend) || 0, impressions: Number(form.impressions) || 0,
      platformClicks: Number(form.platformClicks) || 0, notes: form.notes.trim(), updatedAt: serverTimestamp(),
    };
    if (payload.title.length < 3 || payload.slug.length < 3) { setNotice('Give the campaign a clear title of at least three characters.'); setBusy(false); return; }
    if (payload.platformUrl && !/^https:\/\//i.test(payload.platformUrl)) { setNotice('Use a full https:// link for the Instagram post or ad reference.'); setBusy(false); return; }
    try {
      if (editing) await updateDoc(doc(db, 'campaigns', editing), payload);
      else await addDoc(collection(db, 'campaigns'), { ...payload, createdAt: serverTimestamp() });
      setOpen(false); setNotice(editing ? 'Campaign updated.' : 'Campaign created. Copy its tracked link below.'); await refresh();
    } catch (error) { setNotice(`Campaign was not saved: ${error.message}`); }
    finally { setBusy(false); }
  }
  async function saveLead(id, changes) {
    try { await updateDoc(doc(db, 'leads', id), { ...changes, updatedAt: serverTimestamp() }); setLeads((items) => items.map((item) => item.id === id ? { ...item, ...changes } : item)); }
    catch (error) { setNotice(`Lead update failed: ${error.message}`); }
  }
  async function copy(text) { try { await navigator.clipboard.writeText(text); setNotice('Link copied.'); } catch { setNotice('Copy failed. Select and copy the link manually.'); } }

  if (!firebaseApp) return <div className="ad-gate"><h1>Kriyato admin</h1><p>Firebase web configuration is missing. Add it to .env.local and rebuild.</p></div>;
  if (user === undefined) return <div className="ad-gate">Opening Kriyato Studio…</div>;
  if (!isOwner) return <div className="ad-gate"><div className="ad-gate-mark">K<span>.</span></div><span className="ad-overline">PRIVATE WORKSPACE</span><h1>The Kriyato campaign desk.</h1><p>Sign in with the studio owner’s Google account to manage campaigns, view consented site activity, and follow up on enquiries.</p>{user && <p className="ad-gate-error">{user.email || 'This account'} is not an authorised admin.</p>}<button onClick={async () => { try { if (user) await signOut(auth); await signInWithPopup(auth, new GoogleAuthProvider()); } catch (error) { setNotice(error.message); } }}>Continue with Google <ArrowUpRight size={18} /></button>{notice && <small role="alert">{notice}</small>}<a href="/">← Back to Kriyato</a></div>;

  return <div className="ad-shell"><aside className="ad-sidebar"><div className="ad-brand"><span className="ad-brand-icon">K<span>.</span></span><div><strong>KRIYATO</strong><small>STUDIO / ADMIN</small></div></div><div className="ad-sidebar-label">WORKSPACE</div><nav>{[['overview', LayoutGrid, 'Overview'], ['campaigns', Megaphone, 'Campaigns'], ['leads', Users, 'Leads'], ['events', BarChart3, 'Activity']].map(([key, Icon, label]) => <button className={tab === key ? 'active' : ''} key={key} onClick={() => setTab(key)}><Icon size={18} />{label}<span>{key === 'campaigns' ? campaigns.length : key === 'leads' ? leads.length : ''}</span></button>)}</nav><div className="ad-sidebar-foot"><span>Signed in as<br /><b>{user.email}</b></span><button onClick={() => signOut(auth)}><LogOut size={16} /> Sign out</button></div></aside>
    <main className="ad-main"><header className="ad-top"><div><span className="ad-overline">KRIYATO / CAMPAIGN INTELLIGENCE</span><h1>{({ overview: 'Your growth, in focus.', campaigns: 'Campaigns with a destination.', leads: 'Every conversation counts.', events: 'See what sparked interest.' })[tab]}</h1></div><div className="ad-top-actions"><select aria-label="Reporting period" value={days} onChange={(event) => setDays(Number(event.target.value))}><option value={7}>Last 7 days</option><option value={30}>Last 30 days</option><option value={90}>Last 90 days</option></select><button title="Refresh data" onClick={refresh} disabled={busy}><RefreshCw size={17} className={busy ? 'spinning' : ''} /></button><button className="ad-primary" onClick={newCampaign}><Plus size={18} /> New campaign</button></div></header>{notice && <div className="ad-notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={15} /></button></div>}
      {tab === 'overview' && <><div className="ad-metrics"><Metric label="CONSENTED VISITORS" value={allSessions} hint="Unique browser sessions" /><Metric label="DEMO EXPLORATIONS" value={overview.demoViews} hint="Demo page views" /><Metric label="CONTACT INTENT" value={overview.contactClicks} hint="Link clicks, not messages" /><Metric label="REAL ENQUIRIES" value={recentLeads.length} hint={`${overview.qualified} qualified · ${overview.engaged} engaged min`} /></div><div className="ad-grid"><section className="ad-panel"><div className="ad-panel-heading"><div><span>INTEREST BY DEMO</span><h2>Where people explored</h2></div><span>Consented views</span></div><div className="ad-bars">{demos.map(({ target, count }) => <div className="ad-bar-row" key={target}><b>{target}</b><div><i style={{ width: `${Math.max(2, count / maxDemo * 100)}%` }} /></div><strong>{count}</strong></div>)}</div></section><section className="ad-panel"><div className="ad-panel-heading"><div><span>FEATURE MOMENTUM</span><h2>What caught attention</h2></div></div>{features.length ? <div className="ad-feature-list">{features.map(([feature, count], i) => <div key={feature}><span>0{i + 1}</span><b>{feature.replace(/[-_]/g, ' ')}</b><strong>{count}</strong></div>)}</div> : <p className="ad-empty">Feature interest appears after visitors opt into analytics and view demo sections.</p>}</section></div><section className="ad-panel"><div className="ad-panel-heading"><div><span>CAMPAIGN PULSE</span><h2>From link to enquiry</h2><small>Loaded history · manual spend</small></div><button className="ad-text-button" onClick={() => setTab('campaigns')}>All campaigns <ArrowUpRight size={15} /></button></div><div className="ad-table-wrap"><table><thead><tr><th>CAMPAIGN</th><th>DESTINATION</th><th>VISITORS</th><th>CONTACT CLICKS</th><th>ENQUIRIES</th><th>SPEND</th><th>COST / ENQUIRY</th></tr></thead><tbody>{campaigns.slice(0, 6).map((item) => { const m = campaignMetrics(item, events, leads); return <tr key={item.id}><td><strong>{item.title}</strong><small>{item.platform} · {item.status}</small></td><td>{item.target}</td><td>{m.visitors}</td><td>{m.contactClicks}</td><td>{m.enquiries}</td><td>{money(m.spend)}</td><td>{m.costPerEnquiry === null ? '—' : money(m.costPerEnquiry)}</td></tr>; })}</tbody></table>{!campaigns.length && <p className="ad-empty">Create your first campaign to generate a tracked demo link.</p>}</div></section></>}
      {tab === 'campaigns' && <><p className="ad-intro">Give each ad a unique campaign and creative label. Use the landing link in Instagram, Facebook or WhatsApp. Record platform numbers from Ads Manager to compare them with on-site activity. Campaign cards use all records currently loaded.</p><div className="ad-campaign-grid">{campaigns.map((item) => { const m = campaignMetrics(item, events, leads); const links = campaignLinks(item, item.id); return <article className="ad-campaign" key={item.id}><div className="ad-campaign-head"><span className={`ad-status ${item.status}`}>{item.status}</span><span>{item.platform.toUpperCase()} / {item.target.toUpperCase()}</span></div><h2>{item.title}</h2><p>{item.creative} · {item.medium} · {item.slug}</p><div className="ad-campaign-numbers"><div><strong>{m.visitors}</strong><span>visitors</span></div><div><strong>{m.contactClicks}</strong><span>contact clicks</span></div><div><strong>{m.enquiries}</strong><span>enquiries</span></div><div><strong>{m.qualified}</strong><span>qualified</span></div></div><div className="ad-link"><span>TRACKED DEMO LINK</span><div><input readOnly value={links.landing} aria-label={`${item.title} tracked landing link`} /><button onClick={() => copy(links.landing)} title="Copy landing link"><Copy size={16} /></button><a href={links.landing} target="_blank" rel="noreferrer" title="Open landing link"><ExternalLink size={16} /></a></div></div><div className="ad-campaign-foot"><button onClick={() => copy(links.whatsapp)}><MessageCircle size={16} /> Copy direct WhatsApp link</button><button onClick={() => editCampaign(item)}>Edit campaign <ArrowUpRight size={15} /></button></div><div className="ad-platform-figures"><span>Manual: {money(item.spend)} spend · {Number(item.impressions || 0).toLocaleString('en-IN')} impressions · {Number(item.platformClicks || 0).toLocaleString('en-IN')} clicks</span>{item.platformUrl && <a href={item.platformUrl} target="_blank" rel="noreferrer">Open platform post <ExternalLink size={13} /></a>}</div><small className="ad-campaign-note">Direct WhatsApp ads do not create a site visit. Check messages and Ads Manager separately.</small></article>; })}</div>{!campaigns.length && <div className="ad-empty-card"><Megaphone size={30} /><h2>Your first campaign starts here.</h2><p>Choose an audience, a demo, and a creative. We’ll generate a link with source and campaign tags.</p><button className="ad-primary" onClick={newCampaign}><Plus size={17} /> Create campaign</button></div>}</>}
      {tab === 'leads' && <><div className="ad-filter"><p>Submitted enquiries only. Contact clicks and demo activity are interest signals, not people you can contact.</p><select value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All stages</option>{statuses.map((item) => <option key={item}>{item}</option>)}</select></div><div className="ad-lead-grid">{leads.filter((lead) => !isTestLead(lead) && (filter === 'all' || (lead.status || 'new') === filter)).map((lead) => <article className="ad-lead" key={lead.id}><div className="ad-lead-top"><div><strong>{lead.name}</strong><span>{when(lead.submittedAt)} · {lead.service}</span></div><select value={lead.status || 'new'} onChange={(event) => saveLead(lead.id, { status: event.target.value, adminNote: lead.adminNote || '' })}>{statuses.map((item) => <option key={item}>{item}</option>)}</select></div><p>{lead.message}</p><div className="ad-lead-tags"><span>{lead.sourceDemo || 'home'} demo</span><span>{lead.utmSource || 'direct'} / {lead.utmCampaign || 'no campaign'}</span>{lead.campaignId && <span>Campaign: {campaigns.find((item) => item.id === lead.campaignId)?.title || lead.campaignId}</span>}</div><div className="ad-lead-bottom"><a href={lead.contactMethod === 'whatsapp' ? `https://wa.me/${String(lead.phone).replace(/\D/g, '')}` : gmailCompose('Re: Your Kriyato enquiry', lead.email)} target="_blank" rel="noreferrer">Reply via {lead.contactMethod} <ArrowUpRight size={15} /></a><input defaultValue={lead.adminNote || ''} key={`${lead.id}-note`} placeholder="Private follow-up note" aria-label={`Note for ${lead.name}`} onBlur={(event) => { if (event.target.value !== (lead.adminNote || '')) saveLead(lead.id, { status: lead.status || 'new', adminNote: event.target.value.slice(0, 1000) }); }} /></div></article>)}</div>{!leads.length && <p className="ad-empty">New form enquiries will appear here. Direct WhatsApp and Instagram conversations stay in those apps.</p>}</>}
      {tab === 'events' && <><p className="ad-intro">On-site activity from visitors who allowed analytics. A session is one browser tab journey; it is not a unique person. Events are capped per page load and recent records are shown here.</p><div className="ad-panel ad-events"><div className="ad-panel-heading"><div><span>ACTIVITY STREAM</span><h2>Recent moments</h2></div><span>{recentEvents.length} loaded</span></div><div className="ad-table-wrap"><table><thead><tr><th>WHEN</th><th>EVENT</th><th>DEMO</th><th>DETAIL</th><th>CAMPAIGN</th><th>SOURCE</th></tr></thead><tbody>{recentEvents.slice(0, 250).map((item) => <tr key={item.id}><td>{when(item.occurredAt)}</td><td><strong>{item.name.replace(/_/g, ' ')}</strong></td><td>{item.demo}</td><td>{item.feature || item.action || item.channel || (item.seconds ? `${item.seconds}s` : '—')}</td><td>{campaigns.find((campaign) => campaign.id === item.campaignId)?.title || item.utmCampaign || '—'}</td><td>{item.utmSource || 'direct'}</td></tr>)}</tbody></table>{!recentEvents.length && <p className="ad-empty">No consented activity in this period yet.</p>}</div></div></>}
    </main>
    {open && <div className="ad-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}><div className="ad-modal" role="dialog" aria-modal="true" aria-labelledby="ad-modal-title"><div className="ad-modal-header"><div><span className="ad-overline">CAMPAIGN BUILDER</span><h2 id="ad-modal-title">{editing ? 'Edit campaign' : 'Create a campaign'}</h2></div><button onClick={() => setOpen(false)} aria-label="Close"><X size={20} /></button></div><form onSubmit={saveCampaign}><div className="ad-form-grid"><label className="wide">Campaign name<input required maxLength="100" placeholder="e.g. Rajasthan coaching websites" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value, slug: editing ? form.slug : slugify(event.target.value) })} /></label><label>Campaign slug<input required maxLength="60" value={form.slug} onChange={(event) => setForm({ ...form, slug: slugify(event.target.value) })} /></label><label>Creative label<input maxLength="80" placeholder="e.g. reel-01" value={form.creative} onChange={(event) => setForm({ ...form, creative: event.target.value })} /></label><label>Platform<select value={form.platform} onChange={(event) => setForm({ ...form, platform: event.target.value })}>{platforms.map((item) => <option key={item}>{item}</option>)}</select></label><label>Destination demo<select value={form.target} onChange={(event) => setForm({ ...form, target: event.target.value })}>{targets.map((item) => <option key={item}>{item}</option>)}</select></label><label className="wide">Instagram post / ad reference URL (optional)<input type="url" maxLength="400" placeholder="https://www.instagram.com/p/..." value={form.platformUrl || ''} onChange={(event) => setForm({ ...form, platformUrl: event.target.value })} /></label><label>Medium<input maxLength="40" value={form.medium} onChange={(event) => setForm({ ...form, medium: event.target.value })} /></label><label>Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>{['draft', 'active', 'paused', 'complete'].map((item) => <option key={item}>{item}</option>)}</select></label><label>Ad spend (₹, manual)<input type="number" min="0" value={form.spend} onChange={(event) => setForm({ ...form, spend: event.target.value })} /></label><label>Impressions (manual)<input type="number" min="0" value={form.impressions} onChange={(event) => setForm({ ...form, impressions: event.target.value })} /></label><label>Platform clicks (manual)<input type="number" min="0" value={form.platformClicks} onChange={(event) => setForm({ ...form, platformClicks: event.target.value })} /></label><label className="wide">Private notes<textarea rows="3" maxLength="1000" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} placeholder="Audience, offer, ad placement, testing idea…" /></label></div><div className="ad-modal-actions"><button type="button" onClick={() => setOpen(false)}>Cancel</button><button className="ad-primary" disabled={busy} type="submit">{busy ? 'Saving…' : editing ? 'Save changes' : 'Create campaign'} <ArrowUpRight size={16} /></button></div></form></div></div>}
  </div>;
}

createRoot(document.getElementById('admin-root')).render(<App />);
