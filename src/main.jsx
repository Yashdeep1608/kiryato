import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowRight, Check, ChevronDown, Code2, Globe2, HeartPulse, GraduationCap, Lamp, UtensilsCrossed, Instagram, Mail, Menu, MessageCircle, MousePointer2, Play, Sparkles, X, Zap, Megaphone, Layers3 } from 'lucide-react';
import DecorJourney from './DecorJourney.jsx';
import MedicalJourney from './MedicalJourney.jsx';
import FoodJourney from './FoodJourney.jsx';
import EducationJourney from './EducationJourney.jsx';
import AIJourney from './AIJourney.jsx';
import LeadWidget from './LeadWidget.jsx';
import './style.css';
import './ai-home.css';
import './preview-motion.css';

const email = 'kriyato.it.solutions@gmail.com';
const whatsapp = 'https://wa.me/919352028422?text=Hi%20Kriyato%2C%20I%27d%20like%20to%20discuss%20a%20project.';
const enquiry = `mailto:${email}?subject=Project%20enquiry%20for%20Kriyato`;

const sectors = [
  { id: 'medical', name: 'Medical & wellness', icon: HeartPulse, className: 'medical', eyebrow: 'Care, made easier to find', title: 'Care feels closer when the next step is clear.', features: ['Services and specialities', 'Appointment enquiry', 'Clinic hours and location'], brand: 'Aarogya Care', tag: 'Clinic concept' },
  { id: 'education', name: 'Education', icon: GraduationCap, className: 'education', eyebrow: 'Learn, practise and improve', title: 'One place to learn, practise and see progress.', features: ['Teacher video playlists', 'Free and paid material previews', 'Papers and marks'], brand: 'Udaan Learning Studio', tag: 'Coaching concept' },
  { id: 'decor', name: 'Decor & interiors', icon: Lamp, className: 'decor', eyebrow: 'Spaces with a story', title: 'Let the work speak. Make the next step easy.', features: ['Project showcase', 'Service details', 'Consultation request'], brand: 'Mitti & Form', tag: 'Studio concept' },
  { id: 'food', name: 'Food & hospitality', icon: UtensilsCrossed, className: 'food', eyebrow: 'From the sweet box to the sales desk', title: 'From sweet box to stock room, in sync.', features: ['Sweet shop menu', 'Purchases and production', 'Daily sales analytics'], brand: 'Madhur Misthan Bhandar', tag: 'Sweet shop concept' },
];

const previewMoments = {
  medical: { action: 'Visit enquiry', outcome: 'Reception ready', detail: 'Next step shown' },
  education: { action: 'Lesson opened', outcome: 'Progress updated', detail: 'Practice in view' },
  decor: { action: 'Project explored', outcome: 'Brief started', detail: 'Ideas take shape' },
  food: { action: 'Sweet box added', outcome: 'Stock updated', detail: 'Order in motion' },
};

const services = [
  { number: '01', icon: Globe2, title: 'High-converting websites', text: 'Fast, modern sites engineered to turn visitors into WhatsApp enquiries.', tags: ['Business websites', 'Landing pages', 'Next.js & React'] },
  { number: '02', icon: Layers3, title: 'AI & WhatsApp enquiry flows', text: 'Capture leads 24/7, answer FAQs automatically, and qualify buyers before you call.', tags: ['Lead capture', 'WhatsApp automation', 'AI assistants'] },
  { number: '03', icon: Code2, title: 'Custom portals & web apps', text: 'Tailored CRMs, inventory trackers, booking systems, and dashboards built for your team.', tags: ['Admin dashboards', 'CRM & inventory', 'API & DB integration'] },
];

function Logo({ light = false }) {
  return <a className={`logo ${light ? 'logo-light' : ''}`} href="#top" aria-label="Kriyato home"><img src="./assets/logos/logo3.png" alt="" /><span>KRIYATO<span className="logo-dot">.</span></span></a>;
}

function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="container header-inner">
    <Logo />
    <nav className={open ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
      <a href="#services" onClick={() => setOpen(false)}>What we do</a>
      <a href="#concepts" onClick={() => setOpen(false)}>Explore concepts</a>
      <a href="#process" onClick={() => setOpen(false)}>How it works</a>
      <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
    </nav>
    <a className="header-cta" href={whatsapp} target="_blank" rel="noreferrer">Let's talk <ArrowUpRight size={16} /></a>
    <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </div></header>;
}

function Hero() {
  return <section id="top" className="hero"><div className="hero-glow" /><div className="container hero-grid">
    <div className="hero-copy"><div className="eyebrow light"><span className="eyebrow-line" /> CUSTOM SOFTWARE & AI STUDIO · INDIA</div>
      <h1>Stop running your business<br />on spreadsheets. <em>Automate it.</em></h1>
      <p>Custom web portals, fast websites, and AI enquiry systems—built in days, not months.</p>
      <div className="hero-actions"><a className="button button-primary" href="#concepts">See live workflows <ArrowUpRight size={18} /></a><a className="button button-ghost" href={whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowRight size={18} /></a></div>
      <div className="hero-note"><span className="mini-orbit"><Sparkles size={14} /></span><span>Built for speed. Engineered for real daily operations.</span></div>
    </div>
    <div className="hero-visual" aria-label="Illustration of a business system connecting enquiries and operations">
      <div className="visual-grid" />
      <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
      <div className="mock-browser"><div className="browser-top"><div className="browser-dots"><i /><i /><i /></div><span>yourbusiness.in</span><span className="browser-symbol">✳</span></div>
        <div className="browser-content"><span className="browser-label">LIVE SYSTEM PREVIEW</span><div className="browser-headline">Zero<br /><i>missed leads.</i></div><div className="browser-text"><b /><b /><b /></div><div className="browser-button">Let's connect <ArrowUpRight size={12} /></div></div>
        <div className="browser-card"><div className="browser-card-icon"><MessageCircle size={19} /></div><div><strong>New order synced</strong><small>Stock & billing updated</small></div><span className="pulse-dot" /></div>
      </div>
      <div className="floating-tile tile-top"><MousePointer2 size={16} /> Enquiry to WhatsApp in 5 sec</div>
      <div className="floating-tile tile-bottom"><span className="tile-spark">✦</span> Web Apps · Portals · AI</div>
    </div>
  </div><div className="hero-bottom container"><span>STRATEGY</span><i /><span>DESIGN</span><i /><span>BUILD</span><i /><span>GROWTH</span><div className="hero-scroll">SCROLL TO EXPLORE <span>↓</span></div></div></section>;
}

function Intro() {
  return <section className="intro section-pad"><div className="container intro-grid"><div><span className="eyebrow"><span className="eyebrow-line" /> WHAT KRIYATO IS</span><h2>Software that pays <span>for itself.</span></h2></div><div className="intro-right"><p>Replace manual follow-ups, slow websites, and scattered Excel sheets with one clean system.</p><div className="intro-small"><span className="asterisk">✳</span><span>Fast delivery. Clean architecture. Direct developer access.</span></div></div></div></section>;
}

function Services() {
  return <section id="services" className="services section-pad"><div className="container"><div className="section-heading"><div><span className="eyebrow"><span className="eyebrow-line" /> WHAT WE CAN DO</span><h2>Built around how you<br /><span>actually work.</span></h2></div><p>From rapid MVPs to full internal operations portals.</p></div><div className="service-grid">{services.map((service) => <article className="service-card" key={service.number}><div className="service-top"><span>{service.number} / 03</span><service.icon size={28} strokeWidth={1.5} /></div><div><h3>{service.title}</h3><p>{service.text}</p><div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div></article>)}</div><div className="service-foot"><div><Sparkles size={19} /><strong>Need a custom portal,</strong><span>SaaS MVP, or database fix?</span></div><a href={enquiry}>Start a conversation <ArrowUpRight size={17} /></a></div></div></section>;
}

function AIShowcase() {
  return <section className="ai-showcase"><div className="container ai-showcase-grid"><div><span className="eyebrow light"><span className="eyebrow-line" /> AI SOLUTIONS IN ACTION</span><h2>AI with a job<br /><em>to do.</em></h2><p>Draft replies. Check the facts. Prepare the next move.</p><div className="ai-showcase-actions"><a className="button button-primary" href="?demo=ai#ai-gen">Try the content demo</a><a className="button button-ghost" href="?demo=ai#ai-workspace">Watch the agent demo</a></div><small>Scripted concepts · no live model</small></div><a className="ai-showcase-flow" href="?demo=ai#ai-workspace" aria-label="Open the AI agent workflow demo"><div className="ai-flow-step"><span>01 / REQUEST</span><strong>“Is there a weekend Class 10 batch?”</strong><b className="ai-flow-badge">Question received</b></div><i aria-hidden="true">↓</i><div className="ai-flow-step"><span>02 / AGENT WORKFLOW</span><strong>Check facts · apply rules · draft</strong><b className="ai-flow-badge">Answer prepared</b></div><i aria-hidden="true">↓</i><div className="ai-flow-step"><span>03 / HUMAN REVIEW</span><strong>Approve a safe next step</strong><b className="ai-flow-badge">Ready to review</b></div><span className="ai-flow-open">Explore the workflow <ArrowUpRight size={14} /></span></a></div></section>;
}

function PreviewArt({ sector, large = false }) {
  const moment = previewMoments[sector.id];
  return <div className={`preview-art ${sector.className} ${large ? 'preview-art-large' : ''}`}><div className="preview-art-top"><span className="preview-brand-mark"><sector.icon size={15} /></span><span className="preview-brand-name">{sector.brand}</span><span className="preview-nav-text">About&nbsp;&nbsp; Services&nbsp;&nbsp; Contact</span></div><div className="preview-art-body"><div className="preview-art-copy"><small>{sector.eyebrow}</small><strong>{sector.title}</strong><span>Explore services <ArrowUpRight size={12} /></span></div><div className="preview-art-shape"><sector.icon strokeWidth={1} /></div><div className="preview-motion" aria-hidden="true"><div className="preview-motion-cue"><span className="preview-motion-dot" /> A MOMENT IN MOTION</div><div className="preview-motion-card preview-motion-action"><span className="preview-motion-icon"><sector.icon size={15} /></span><span><b>{moment.action}</b><small>{moment.detail}</small></span></div><div className="preview-motion-card preview-motion-outcome"><span className="preview-motion-check"><Check size={14} /></span><span><b>{moment.outcome}</b><small>Concept workflow</small></span></div><div className="preview-motion-track"><span /></div></div></div><div className="preview-art-bottom"><span>Thoughtful by design</span><span>Discover more ↗</span></div></div>;
}

function Concepts({ onSelect }) {
  return <section id="concepts" className="concepts section-pad"><div className="container"><div className="section-heading concepts-heading"><div><span className="eyebrow"><span className="eyebrow-line" /> IDEAS YOU CAN EXPLORE</span><h2>See what your business<br /><span>could become.</span></h2></div><p>Step inside four ideas built around real business moments.</p></div><div className="concept-grid">{sectors.map((sector) => <button type="button" className="concept-card" key={sector.id} onClick={() => onSelect(sector.id)} aria-label={`Open ${sector.name} concept preview`}><PreviewArt sector={sector} /><div className="concept-card-bottom"><div><span>CONCEPT PREVIEW · {sector.tag.toUpperCase()}</span><h3>{sector.name}</h3></div><span className="concept-arrow"><ArrowUpRight size={22} /></span></div></button>)}</div><p className="concept-disclaimer"><Sparkles size={15} /> Fictional concepts by Kriyato · not client projects</p></div></section>;
}

function Process() {
  const steps = [
    { title: 'We listen first', text: 'Show us the business, the audience, and the sticking point.' },
    { title: 'We shape a clear plan', text: 'A focused scope. A timeline you can follow.' },
    { title: 'We build and refine', text: 'See it take shape. Refine it. Put it to work.' },
    { title: 'We keep improving', text: 'Keep what works. Improve what could work harder.' },
  ];
  return <section id="process" className="process section-pad"><div className="container process-grid"><div className="process-intro"><span className="eyebrow light"><span className="eyebrow-line" /> OUR APPROACH</span><h2>Clear steps.<br /><span>Visible progress.</span></h2><p>Know what is being built, why it matters, and what comes next.</p><a className="text-link light-link" href="#contact">Let's plan your project <ArrowUpRight size={17} /></a></div><div className="steps">{steps.map((step, i) => <div className="step" key={step.title}><span className="step-index">0{i + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><span className="step-dot" /></div>)}</div></div></section>;
}

function Why() {
  return <section className="why section-pad"><div className="container why-grid"><div className="why-card"><div className="why-card-top"><span>THE KRIYATO APPROACH</span><span>✳</span></div><div className="why-graphic"><div className="graphic-ring ring-a" /><div className="graphic-ring ring-b" /><div className="graphic-core">K<span>.</span></div><span className="graphic-label label-one">Clarity</span><span className="graphic-label label-two">Craft</span><span className="graphic-label label-three">Momentum</span></div><div className="why-card-bottom">Built to look good and do good work.</div></div><div className="why-copy"><span className="eyebrow"><span className="eyebrow-line" /> WHY WORK WITH US</span><h2>Enterprise tech, <span>startup speed.</span></h2><p>No agency layers or slow timelines. You work directly with the engineer building your system.</p><ul><li><Check size={18} /> Working prototype in 48 hours</li><li><Check size={18} /> Direct WhatsApp access—no middlemen</li><li><Check size={18} /> Scalable stack (.NET, Python, Laravel, React)</li></ul></div></div></section>;
}

function Faq() {
  const items = [
    ['Do I need to know exactly what I want?', 'No. Tell us about your business, customers, and current challenge. We can help shape a focused first project.'],
    ['Can you help after the website is live?', 'Yes. We can discuss ongoing updates, internal portals, integrations, and automation as separately scoped work.'],
    ['Are the businesses in your previews real clients?', 'No. The previews are fictional concept demos created by Kriyato to show possible design and customer journeys.'],
    ['How fast can you launch a website or custom portal?', 'Most business websites and lead funnels go live in 3–5 days. Custom dashboards, booking systems, and internal portals typically launch within 1–2 weeks, starting with a working preview in 48 hours.'],
  ];
  return <section className="faq section-pad"><div className="container faq-grid"><div><span className="eyebrow"><span className="eyebrow-line" /> COMMON QUESTIONS</span><h2>Let's make things <span>clear.</span></h2><p>Ask us anything before we build.</p></div><div className="faq-list">{items.map(([q, a]) => <details key={q}><summary>{q}<ChevronDown size={20} /></summary><p>{a}</p></details>)}</div></div></section>;
}

function Contact() {
  return <section id="contact" className="contact section-pad"><div className="container contact-panel"><div className="contact-orb" /><div className="contact-copy"><span className="eyebrow light"><span className="eyebrow-line" /> LET'S BUILD SOMETHING USEFUL</span><h2>Tell us what’s slowing you down.<br /><em>We’ll build the fix.</em></h2><p>Get a free workflow plan and ballpark quote on WhatsApp within hours.</p><div className="contact-actions"><a className="button button-primary" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Chat on WhatsApp <ArrowUpRight size={18} /></a><a className="button button-outline" href={enquiry}><Mail size={18} /> Send an email</a></div></div><div className="contact-aside"><span>START WITH A CONVERSATION</span><div className="contact-symbol">✳</div><p>Websites<br />Business portals<br />Enquiry systems<br />AI & automation</p></div></div></section>;
}

function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-main"><div><Logo light /><p>Digital work with a job to do.</p></div><div className="footer-links"><div><strong>Explore</strong><a href="#services">What we do</a><a href="#concepts">Concept previews</a><a href="#process">Our approach</a></div><div><strong>Connect</strong><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a><a href={`mailto:${email}`}>Email</a><a href="https://instagram.com/kriyato.it.solutions" target="_blank" rel="noreferrer">Instagram</a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Kriyato. Built with intention.</span><span>India · Building for businesses worldwide</span></div></div></footer>;
}

const demoContent = {
  medical: { hero: 'Care that feels close to home.', supporting: 'Help people find the next step in care.', cta: 'Request an appointment', blocks: ['General consultation', 'Preventive care', 'Wellness support'], note: 'Services. Location. A clear way to ask for a visit.' },
  education: { hero: 'Your next chapter starts here.', supporting: 'Learn with direction. Grow with confidence.', cta: 'Enquire about a course', blocks: ['Foundation programmes', 'Skill-based learning', 'Mentor support'], note: 'Courses, batches, and a direct path to enquire.' },
  decor: { hero: 'Spaces with room for your story.', supporting: 'Spaces made to live and work beautifully.', cta: 'Plan a consultation', blocks: ['Residential spaces', 'Commercial interiors', 'Styling and details'], note: 'Show the work. Spark the conversation.' },
  food: { hero: 'Good food. Good company.', supporting: 'Find your next favourite.', cta: 'Explore the menu', blocks: ['Signature plates', 'Seasonal specials', 'Gather around'], note: 'Explore the menu. Plan the next visit.' },
};

function PreviewModal({ id, onClose, onChange }) {
  const sector = sectors.find((item) => item.id === id);
  const demo = demoContent[id];
  const [selected, setSelected] = useState(0);
  useEffect(() => { setSelected(0); }, [id]);
  useEffect(() => {
    if (!id) return;
    const onKey = (event) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = previous; };
  }, [id, onClose]);
  if (!sector) return null;
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-toolbar"><div><span className="modal-kicker">INTERACTIVE CONCEPT · FICTIONAL BUSINESS</span><h2 id="modal-title">{sector.name} website concept</h2></div><button type="button" onClick={onClose} aria-label="Close preview"><X size={22} /></button></div><div className={`demo-site ${sector.className}`}><div className="demo-nav"><div className="demo-logo"><sector.icon size={20} /><strong>{sector.brand}</strong></div><span>About&nbsp;&nbsp;&nbsp; Services&nbsp;&nbsp;&nbsp; Contact</span><span className="demo-nav-button">Get in touch</span></div><div className="demo-hero"><div className="demo-hero-copy"><span className="demo-eyebrow">{sector.eyebrow.toUpperCase()}</span><h3>{demo.hero}</h3><p>{demo.supporting}</p><button type="button" onClick={() => document.getElementById('demo-detail')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })}>{demo.cta} <ArrowUpRight size={17} /></button></div><div className="demo-hero-art"><div className="demo-art-circle"><sector.icon strokeWidth={1} /></div><span>{sector.brand}</span></div></div><div className="demo-detail" id="demo-detail"><div><span className="demo-eyebrow">EXPLORE THE EXPERIENCE</span><h4>A clearer path from curious to connected.</h4><p>{demo.note}</p></div><div className="demo-options">{demo.blocks.map((block, index) => <button className={selected === index ? 'selected' : ''} type="button" key={block} onClick={() => setSelected(index)}><span>0{index + 1}</span>{block}<ArrowUpRight size={16} /></button>)}<div className="demo-option-detail"><Check size={17} /> {demo.blocks[selected]} — a dedicated section with useful details and a clear next step.</div></div></div></div><div className="modal-footer"><span><Sparkles size={16} /> Fictional Kriyato concept</span><a href={enquiry}>Build something like this <ArrowUpRight size={17} /></a></div></div></div>;
}

function App() {
  const [preview, setPreview] = useState(null);
  const demo = new URLSearchParams(window.location.search).get('demo');
  if (demo === 'decor') return <DecorJourney />;
  if (demo === 'medical') return <MedicalJourney />;
  if (demo === 'food') return <FoodJourney />;
  if (demo === 'education') return <EducationJourney />;
  if (demo === 'ai') return <AIJourney />;
  const openPreview = (id) => {
    if (id === 'decor') window.location.href = '?demo=decor';
    else if (id === 'medical') window.location.href = '?demo=medical';
    else if (id === 'food') window.location.href = '?demo=food';
    else if (id === 'education') window.location.href = '?demo=education';
    else setPreview(id);
  };
  return <><SiteHeader /><main><Hero /><Intro /><Services /><AIShowcase /><Concepts onSelect={openPreview} /><Process /><Why /><Faq /><Contact /></main><Footer /><PreviewModal id={preview} onClose={() => setPreview(null)} /></>;
}

createRoot(document.getElementById('root')).render(<><App /><LeadWidget /></>);
