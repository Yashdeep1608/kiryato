import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, ClipboardList, Copy, Heart, Instagram, LayoutDashboard, Mail, MapPin, Menu, MessageCircle, Plus, RotateCcw, Search, Send, Sparkles, X } from 'lucide-react';
import './decor.css';

const STORAGE_KEY = 'kriyato.decor-journey.v1';
const statuses = ['New', 'Contacted', 'Visit scheduled', 'Proposal sent', 'Won', 'Lost'];
const starterLeads = [
  { id: 'sample-1', name: 'Ananya', city: 'Jaipur', project: 'Living room', budget: '₹5–10 lakh', timeline: 'Within 3 months', message: 'Looking for a warm, practical living room for our family.', source: 'Website', status: 'Contacted', note: 'Asked for room measurements and inspiration photos.', nextAction: 'Review photos', createdAt: '2026-12-01T10:00:00.000Z', sample: true },
  { id: 'sample-2', name: 'Rohit', city: 'Udaipur', project: 'Full home', budget: '₹10 lakh+', timeline: 'Just exploring', message: 'Planning interiors for a new apartment.', source: 'Instagram ad', status: 'New', note: '', nextAction: 'First reply', createdAt: '2026-12-01T09:00:00.000Z', sample: true },
];
const emptyForm = { name: '', city: '', project: '', budget: '', timeline: '', message: '' };
const projectTypes = ['Living room', 'Full home', 'Bedroom', 'Office or retail', 'Something else'];
const budgets = ['Under ₹5 lakh', '₹5–10 lakh', '₹10 lakh+', 'Not sure yet'];
const timelines = ['As soon as possible', 'Within 3 months', '3–6 months', 'Just exploring'];

function readLeads() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) return saved;
  } catch { /* Return the safe starting state. */ }
  return starterLeads;
}

function Brand() {
  return <span className="dj-brand"><span className="dj-brand-symbol">m<span>.</span></span><span>mitti <i>&</i> form</span></span>;
}

function Notice() {
  return <div className="dj-notice"><div className="dj-shell"><span><Sparkles size={14} /> KRIYATO CONCEPT DEMO</span><span>Fictional studio · sample data · no messages are sent</span></div></div>;
}

function ProjectArt({ type }) {
  return <div className={`dj-project-art art-${type}`} aria-hidden="true"><div className="art-wall"/><div className="art-arch"/><div className="art-window"/><div className="art-floor"/><div className="art-sofa"/><div className="art-sofa-back"/><div className="art-lamp"/><div className="art-plant"/><div className="art-pot"/><div className="art-table"/></div>;
}

function LeadForm({ source, onSubmit }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const update = (field, value) => { setForm((current) => ({ ...current, [field]: value })); setError(''); };
  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.city.trim() || !form.project || !form.budget || !form.timeline) {
      setError('Please complete the highlighted project details.');
      return;
    }
    const lead = {
      ...form,
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name: form.name.trim(), city: form.city.trim(), message: form.message.trim(),
      source, status: 'New', note: '', nextAction: 'First reply', createdAt: new Date().toISOString(), sample: false,
    };
    onSubmit(lead);
    setForm(emptyForm);
  };
  return <section id="consultation" className="dj-enquiry"><div className="dj-shell dj-enquiry-grid"><div className="dj-enquiry-intro"><span className="dj-kicker">START A CONVERSATION</span><h2>Tell us about the space you're imagining.</h2><p>A thoughtful first conversation begins with a few details. Show us what you're planning and we'll take it from there.</p><div className="dj-enquiry-promise"><span><Check size={15} /> A clear starting point</span><span><Check size={15} /> No commitment to explore</span></div><div className="dj-form-disclaimer">Demo only. Use sample details; this stays in this browser and is never sent to a real studio.</div></div><form onSubmit={submit} className="dj-form" noValidate><div className="dj-form-head"><span>YOUR PROJECT BRIEF</span><span>01 / 01</span></div><div className="dj-form-row"><label>Your name<input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="e.g. Aditi" maxLength={60} required /></label><label>City<input value={form.city} onChange={(e) => update('city', e.target.value)} placeholder="e.g. Jaipur" maxLength={60} required /></label></div><div className="dj-form-row"><label>What space?<select value={form.project} onChange={(e) => update('project', e.target.value)} required><option value="">Select a space</option>{projectTypes.map((v) => <option key={v}>{v}</option>)}</select></label><label>Estimated budget<select value={form.budget} onChange={(e) => update('budget', e.target.value)} required><option value="">Choose a range</option>{budgets.map((v) => <option key={v}>{v}</option>)}</select></label></div><label>When would you like to begin?<select value={form.timeline} onChange={(e) => update('timeline', e.target.value)} required><option value="">Choose a timeline</option>{timelines.map((v) => <option key={v}>{v}</option>)}</select></label><label>A little more about your project<textarea value={form.message} onChange={(e) => update('message', e.target.value)} placeholder="What would make this space feel right for you?" rows="3" maxLength={500} /></label>{error && <p className="dj-form-error" role="alert">{error}</p>}<button className="dj-primary dj-submit" type="submit">Send demo enquiry <ArrowUpRight size={18} /></button><small>Source tracked as: {source}</small></form></div></section>;
}

function Visitor({ source, onLead, onOpenDesk }) {
  const [submitted, setSubmitted] = useState(null);
  const addLead = (lead) => { onLead(lead); setSubmitted(lead); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  return <div className="dj-visitor"><div className="dj-site-nav dj-shell"><Brand /><nav aria-label="Concept site navigation"><a href="#about">Our approach</a><a href="#spaces">Spaces</a><a href="#consultation">Start a project</a></nav><a className="dj-nav-cta" href="#consultation">Let's talk <ArrowUpRight size={15} /></a></div>{submitted ? <div className="dj-success dj-shell"><div className="dj-success-icon"><Check size={32} /></div><span className="dj-kicker">ENQUIRY CREATED</span><h1>Your project brief is ready.</h1><p>The demo owner desk now has <strong>{submitted.name}'s</strong> {submitted.project.toLowerCase()} enquiry from {submitted.city}. No external message was sent.</p><div className="dj-success-actions"><button className="dj-primary" type="button" onClick={onOpenDesk}>See it in the owner desk <ArrowUpRight size={17}/></button><button type="button" onClick={() => setSubmitted(null)}>Return to concept site</button></div></div> : <><div className="dj-hero"><div className="dj-shell dj-hero-grid"><div className="dj-hero-copy"><span className="dj-kicker">INTERIORS WITH INTENTION · RAJASTHAN</span><h1>Rooms that feel<br />like <em>you.</em></h1><p>Thoughtful interiors rooted in the way you live. From the first sketch to the finishing detail, let's make space for what matters.</p><div className="dj-hero-actions"><a className="dj-primary" href="#consultation">Start your project <ArrowUpRight size={17}/></a><a className="dj-secondary" href="#spaces">Explore our spaces <ArrowRight size={17}/></a></div><div className="dj-hero-foot"><span>01 — Residential</span><span>02 — Workspaces</span><span>03 — Styling</span></div></div><div className="dj-hero-visual"><ProjectArt type="hero"/><div className="dj-visual-sticker"><span>FORM & FEELING</span><strong>Made for living.</strong></div></div></div></div><section id="about" className="dj-about"><div className="dj-shell dj-about-grid"><span className="dj-kicker">THE STUDIO</span><h2>Beautiful is only the beginning. <em>It should feel right every day.</em></h2><p>Every room has a purpose and a personality. We start by listening, then bring together layout, material, light and detail to create a space that fits your life.</p></div></section><section id="spaces" className="dj-spaces"><div className="dj-shell"><div className="dj-section-head"><div><span className="dj-kicker">EXPLORE THE POSSIBILITIES</span><h2>Spaces with a story.</h2></div><p>A few directions a studio could present—each with a clear path to ask for something similar.</p></div><div className="dj-project-grid"><article><ProjectArt type="living"/><div><span>RESIDENTIAL · CONCEPT</span><h3>Warmth in every corner</h3><a href="#consultation">Discuss a living room <ArrowUpRight size={16}/></a></div></article><article><ProjectArt type="work"/><div><span>WORKSPACE · CONCEPT</span><h3>A place to do your best work</h3><a href="#consultation">Discuss a workspace <ArrowUpRight size={16}/></a></div></article><article><ProjectArt type="detail"/><div><span>STYLING · CONCEPT</span><h3>The details make it yours</h3><a href="#consultation">Discuss styling <ArrowUpRight size={16}/></a></div></article></div></div></section><div className="dj-quote"><div className="dj-shell"><span>THE APPROACH</span><h2>Listen closely. Design thoughtfully. Make it feel like home.</h2></div></div><LeadForm source={source} onSubmit={addLead} /></> }<footer className="dj-site-footer"><div className="dj-shell"><Brand /><span>Fictional business concept by Kriyato. No real projects or testimonials are represented.</span></div></footer></div>;
}

function makeDraft(lead) {
  const name = lead.name.trim().split(/\s+/)[0] || 'there';
  const detail = lead.message ? ` You shared: “${lead.message.trim()}”` : '';
  return `Hi ${name}, thank you for sharing your ${lead.project.toLowerCase()} project in ${lead.city}.${detail} I'd be happy to understand the space and your priorities in more detail. You mentioned a ${lead.budget} budget and a timeline of ${lead.timeline.toLowerCase()}. Could you share a few photos or a floor plan, and a convenient time for a short call? — Mitti & Form`;
}

function OwnerDesk({ leads, onUpdate, onReset, onVisitor }) {
  const [selectedId, setSelectedId] = useState(leads[0]?.id || null);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState(false);
  const selected = leads.find((lead) => lead.id === selectedId) || leads[0];
  useEffect(() => { if (selected && selected.id !== selectedId) setSelectedId(selected.id); }, [leads, selected, selectedId]);
  useEffect(() => { setDraft(''); setCopied(false); }, [selectedId]);
  const shown = useMemo(() => leads.filter((lead) => (filter === 'All' || lead.status === filter) && `${lead.name} ${lead.city} ${lead.project}`.toLowerCase().includes(search.toLowerCase())), [leads, filter, search]);
  const count = (status) => leads.filter((lead) => lead.status === status).length;
  const active = leads.filter((lead) => !['Won', 'Lost'].includes(lead.status)).length;
  const copyDraft = async () => { if (!draft) return; try { await navigator.clipboard.writeText(draft); setCopied(true); } catch { setCopied(false); } };
  return <div className="dj-desk"><div className="dj-desk-sidebar"><Brand /><div className="dj-sidebar-group"><span>WORKSPACE</span><div className="dj-sidebar-active"><LayoutDashboard size={17}/> Enquiry desk</div><button type="button" onClick={onVisitor}><Plus size={17}/> New demo enquiry</button></div><div className="dj-sidebar-bottom"><span className="dj-demo-indicator"/> Local demo workspace<br/><small>Data stays in this browser</small></div></div><div className="dj-desk-main"><div className="dj-desk-top"><div><span>MITTI & FORM / WORKSPACE</span><h1>Enquiry desk</h1><p>One view of what arrived, what happens next, and where it came from.</p></div><button type="button" onClick={onReset} title="Restore the original sample enquiries"><RotateCcw size={16}/> Reset demo</button></div><div className="dj-metrics"><div><span>Total enquiries</span><strong>{leads.length}</strong><small>All sources</small></div><div><span>Need a first reply</span><strong>{count('New')}</strong><small>New conversations</small></div><div><span>In progress</span><strong>{active}</strong><small>Excludes won and lost</small></div><div><span>From Instagram</span><strong>{leads.filter((lead) => lead.source === 'Instagram ad').length}</strong><small>Demo attribution</small></div></div><div className="dj-desk-content"><section className="dj-inbox"><div className="dj-inbox-head"><div><span>ENQUIRY INBOX</span><strong>{shown.length} shown</strong></div><label className="dj-search"><Search size={15}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search enquiries" aria-label="Search enquiries"/></label><select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter by status"><option>All</option>{statuses.map((s) => <option key={s}>{s}</option>)}</select></div><div className="dj-lead-list">{shown.map((lead) => <button type="button" className={`dj-lead-card ${selected?.id === lead.id ? 'active' : ''}`} key={lead.id} onClick={() => setSelectedId(lead.id)}><span className="dj-lead-avatar">{lead.name.charAt(0).toUpperCase()}</span><span className="dj-lead-content"><strong>{lead.name} {lead.sample && <small>sample</small>}</strong><span>{lead.project} · {lead.city}</span><em>{lead.source}</em></span><span className={`dj-status status-${lead.status.toLowerCase().replaceAll(' ', '-')}`}>{lead.status}</span></button>)}{shown.length === 0 && <p className="dj-empty">No enquiries match this view.</p>}</div></section><section className="dj-lead-detail">{selected ? <><div className="dj-detail-top"><span>PROJECT BRIEF {selected.sample && <i>· SAMPLE</i>}</span><span className={`dj-status status-${selected.status.toLowerCase().replaceAll(' ', '-')}`}>{selected.status}</span></div><h2>{selected.name}'s {selected.project.toLowerCase()}</h2><p className="dj-detail-meta"><MapPin size={14}/> {selected.city} <span>·</span> {selected.source}</p><div className="dj-detail-grid"><div><span>PROJECT TYPE</span><strong>{selected.project}</strong></div><div><span>ESTIMATED BUDGET</span><strong>{selected.budget}</strong></div><div><span>TIMELINE</span><strong>{selected.timeline}</strong></div><div><span>NEXT ACTION</span><strong>{selected.nextAction || 'Not set'}</strong></div></div><div className="dj-client-note"><span>WHAT THEY SHARED</span><p>{selected.message || 'No additional details yet.'}</p></div><div className="dj-edit-row"><label>Stage<select value={selected.status} onChange={(e) => onUpdate(selected.id, { status: e.target.value })}>{statuses.map((s) => <option key={s}>{s}</option>)}</select></label><label>Next action<input value={selected.nextAction || ''} onChange={(e) => onUpdate(selected.id, { nextAction: e.target.value })} placeholder="e.g. Arrange a call" maxLength={80}/></label></div><label className="dj-note-label">Owner note<textarea value={selected.note || ''} onChange={(e) => onUpdate(selected.id, { note: e.target.value })} placeholder="Add a private note about the next step..." rows="2" maxLength={500}/></label><div className="dj-draft"><div className="dj-draft-head"><div><Sparkles size={17}/><strong>Response assistant</strong></div><span>LOCAL SIMULATION</span></div><p>Turn the brief into a first reply. Review and edit before you send it through your own channel.</p>{draft && <textarea value={draft} onChange={(e) => setDraft(e.target.value)} aria-label="Editable response draft" rows="6"/>}<div className="dj-draft-actions"><button type="button" onClick={() => setDraft(makeDraft(selected))}>{draft ? 'Regenerate draft' : 'Create sample draft'} <ArrowUpRight size={15}/></button>{draft && <button type="button" className="dj-copy" onClick={copyDraft}><Copy size={14}/>{copied ? 'Copied' : 'Copy text'}</button>}</div><small>This uses a local template. It does not call an AI model or message the lead.</small></div></> : <div className="dj-empty">Create an enquiry to see its project brief.</div>}</section></div></div></div>;
}

function Campaign({ onContinue }) {
  return <div className="dj-campaign"><div className="dj-campaign-layout"><div className="dj-campaign-copy"><span className="dj-kicker">FROM AD TO ACTION</span><h1>A campaign should lead somewhere useful.</h1><p>This example shows how an Instagram ad could take a prospective client into the decor website. The enquiry is tagged as “Instagram ad” in the owner desk, so the source is visible after submission.</p><ul><li><Check size={17}/> One clear audience and offer</li><li><Check size={17}/> A matching website journey</li><li><Check size={17}/> A tracked enquiry and follow-up</li></ul><button className="dj-primary" type="button" onClick={onContinue}>Follow the sample ad <ArrowUpRight size={17}/></button><small>Illustration only. No ad is live, and no performance result is claimed.</small></div><div className="dj-social-card"><div className="dj-social-head"><span className="dj-social-avatar">m.</span><div><strong>mittiandform</strong><span>Sponsored · Concept</span></div><span>•••</span></div><div className="dj-social-image"><ProjectArt type="social"/><div className="dj-social-overlay"><span>A SPACE THAT FEELS LIKE YOU</span><strong>Let's make room for what matters.</strong></div></div><div className="dj-social-actions"><Heart size={20}/><MessageCircle size={20}/><Send size={20}/><span>⌑</span></div><p><strong>mittiandform</strong> Your next chapter deserves a space that fits. Explore a more thoughtful way to begin your interior project.</p><div className="dj-social-cta">Learn more <ArrowUpRight size={16}/></div></div></div></div>;
}

export default function DecorJourney() {
  const [view, setView] = useState('visitor');
  const [source, setSource] = useState('Website');
  const [leads, setLeads] = useState(readLeads);
  useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(leads)); } catch { /* Demo remains usable without persistence. */ } }, [leads]);
  const addLead = (lead) => setLeads((current) => [lead, ...current]);
  const updateLead = (id, patch) => setLeads((current) => current.map((lead) => lead.id === id ? { ...lead, ...patch } : lead));
  const reset = () => { setLeads(starterLeads); setView('desk'); };
  const switchView = (next) => { setView(next); window.scrollTo(0, 0); };
  const followAd = () => { setSource('Instagram ad'); switchView('visitor'); };
  return <div className="dj-root"><Notice/><div className="dj-demo-bar"><div className="dj-shell"><a href="./" className="dj-back"><ArrowLeft size={16}/> Back to Kriyato</a><div className="dj-demo-tabs" role="tablist" aria-label="Decor journey views"><button type="button" role="tab" aria-selected={view === 'visitor'} className={view === 'visitor' ? 'active' : ''} onClick={() => switchView('visitor')}><span>01</span> Visitor website</button><button type="button" role="tab" aria-selected={view === 'campaign'} className={view === 'campaign' ? 'active' : ''} onClick={() => switchView('campaign')}><span>02</span> Campaign path</button><button type="button" role="tab" aria-selected={view === 'desk'} className={view === 'desk' ? 'active' : ''} onClick={() => switchView('desk')}><span>03</span> Owner desk <i>{leads.filter((lead) => lead.status === 'New').length}</i></button></div><span className="dj-demo-label">INTERACTIVE DEMO</span></div></div>{view === 'visitor' && <Visitor source={source} onLead={addLead} onOpenDesk={() => switchView('desk')} />}{view === 'campaign' && <Campaign onContinue={followAd} />}{view === 'desk' && <OwnerDesk leads={leads} onUpdate={updateLead} onReset={reset} onVisitor={() => { setSource('Website'); switchView('visitor'); }} />}</div>;
}
