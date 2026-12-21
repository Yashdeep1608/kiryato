import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowRight, BedDouble, Bot, Check, ChevronDown, ChevronLeft, ChevronRight, Code2, Copy, Database, Globe2, HeartPulse, GraduationCap, Lamp, UtensilsCrossed, ShoppingBag, Instagram, Mail, Menu, MessageCircle, MousePointer2, ShieldCheck, Sparkles, X, Zap, Megaphone, Layers3 } from 'lucide-react';
import DecorJourney from './DecorJourney.jsx';
import MedicalJourney from './MedicalJourney.jsx';
import FoodJourney from './FoodJourney.jsx';
import EducationJourney from './EducationJourney.jsx';
import AIJourney from './AIJourney.jsx';
import EcommerceJourney from './EcommerceJourney.jsx';
import HotelJourney from './HotelJourney.jsx';
import LeadWidget from './LeadWidget.jsx';
import { contactEmail, copyContactEmail, gmailCompose } from './contactLinks.js';
import HeroScenes from './HeroScenes.jsx';
import whyMascot from '../marketing/brand/mascot-concepts/kriyato-mascot.png';
import './style.css';
import './ai-home.css';
import './preview-motion.css';
import './why.css';
import './hero-carousel.css';
import './hero-scenes.css';
import './services.css';
import './process.css';
import './faq.css';
import './contact.css';

const email = contactEmail;
const whatsapp = 'https://wa.me/919352028422?text=Hi%20Kriyato%2C%20I%27d%20like%20to%20discuss%20a%20project.';
const enquiry = gmailCompose('Project enquiry for Kriyato');

const sectors = [
  { id: 'medical', name: 'Medical & wellness', icon: HeartPulse, className: 'medical', eyebrow: 'Care, made easier to find', title: 'Care feels closer when the next step is clear.', pitch: 'See how a clinic can guide patients to the right department, carry each enquiry to reception, and make follow-ups easier to see.', brand: 'Saanjh Clinic', tag: 'Clinic workflow' },
  { id: 'education', name: 'Education', icon: GraduationCap, className: 'education', eyebrow: 'Learn, practise and improve', title: 'One place to learn, practise and see progress.', pitch: 'Bring lessons, notes, paper dates and marks together so teachers spend less time chasing updates and students know what comes next.', brand: 'Udaan Learning Studio', tag: 'Coaching journey' },
  { id: 'decor', name: 'Decor & interiors', icon: Lamp, className: 'decor', eyebrow: 'Spaces with a story', title: 'Let the work speak. Make the next step easy.', pitch: 'Turn a beautiful portfolio into a real project conversation, with a brief and follow-up desk that keeps good enquiries moving.', brand: 'Mitti & Form', tag: 'Studio journey' },
  { id: 'food', name: 'Food & hospitality', icon: UtensilsCrossed, className: 'food', eyebrow: 'From the sweet box to the sales desk', title: 'From sweet box to stock room, in sync.', pitch: 'Let customers discover the menu while the owner sees what sold, what was prepared and what needs to be bought next.', brand: 'Madhur Misthan Bhandar', tag: 'Food operations' },
  { id: 'ecommerce', name: 'Ecommerce', icon: ShoppingBag, className: 'ecommerce', eyebrow: 'From discovery to delivery', title: 'A store people want to explore.', pitch: 'Make browsing feel effortless, then connect the bag and checkout to stock, orders, offers and the signals behind each sale.', brand: 'Aurá Living Goods', tag: 'Commerce flow' },
  { id: 'hotel', name: 'Hotels & stays', icon: BedDouble, className: 'hotel', eyebrow: 'A stay begins before arrival', title: 'From first look to a room booked.', pitch: 'Help guests choose the right stay while the team sees room availability, bookings, rates and where new interest comes from.', brand: 'The Haveli House', tag: 'Direct booking' },
];

const previewMoments = {
  medical: { action: 'Visit enquiry', outcome: 'Reception ready', detail: 'Next step shown' },
  education: { action: 'Lesson opened', outcome: 'Progress updated', detail: 'Practice in view' },
  decor: { action: 'Project explored', outcome: 'Brief started', detail: 'Ideas take shape' },
  food: { action: 'Sweet box added', outcome: 'Stock updated', detail: 'Order in motion' },
  ecommerce: { action: 'Piece added to bag', outcome: 'Order ready', detail: 'Stock & sales in sync' },
  hotel: { action: 'Dates selected', outcome: 'Room reserved', detail: 'Calendar in sync' },
};

const services = [
  { number: '01', icon: Globe2, title: 'Websites that open doors', text: 'Give people a clear reason to choose you, explore your work, and get in touch.', tags: ['Business websites', 'Landing pages', 'Service catalogs'] },
  { number: '02', icon: ShoppingBag, title: 'Online stores & bookings', text: 'Make it easy to discover products or services, place orders, and book a time.', tags: ['Ecommerce', 'Orders', 'Appointments'] },
  { number: '03', icon: Database, title: 'Tools for daily operations', text: 'Bring customers, stock, tasks, and reports into a system your team can actually use.', tags: ['Admin portals', 'Inventory', 'Dashboards'] },
  { number: '04', icon: Bot, title: 'Practical AI solutions', text: 'Help your team answer questions, prepare content, read information, and move work forward.', tags: ['AI assistants', 'Content support', 'Data extraction'] },
  { number: '05', icon: Zap, title: 'Connected workflows', text: 'Carry enquiries and updates between your website, team, and everyday tools.', tags: ['Lead routing', 'Follow-ups', 'Integrations'] },
  { number: '06', icon: Megaphone, title: 'Marketing & lead growth', text: 'Connect campaigns to focused pages, track enquiries, and see what brings people in.', tags: ['Campaign pages', 'Ads support', 'Lead insights'] },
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

const heroStories = [
  { id: 'website', label: 'Websites', title: 'Be found. Be chosen.', accent: 'Grow online.', description: 'A website that shows what you do, earns trust, and makes the next step easy for customers.', action: 'Explore services', href: '#services' },
  { id: 'leads', label: 'Enquiries', title: 'Every enquiry deserves', accent: 'a next step.', description: 'Bring new enquiries into one view, follow up on time, and see which conversations need attention.', action: 'View enquiry flow' },
  { id: 'operations', label: 'Operations', title: 'Stop chasing sheets.', accent: 'Connect the work.', description: 'Move orders, stock, bookings, and team updates into a workflow built around your daily operations.', action: 'See the workflow' },
  { id: 'ai', label: 'AI solutions', title: 'Give your team', accent: 'an AI head start.', description: 'Use your approved business information to draft answers, organise requests, and prepare work for review.', action: 'Explore AI flow', href: '?demo=ai' },
  { id: 'commerce', label: 'Ecommerce', title: 'Make buying easy.', accent: 'Know what sells.', description: 'Give customers a store they enjoy using while orders, offers, payments, and inventory stay connected.', action: 'Explore store demo', href: '?demo=ecommerce' },
  { id: 'marketing', label: 'Marketing', title: 'Run campaigns.', accent: 'See what works.', description: 'Connect landing pages and campaign links to enquiries so you can see where interest comes from.', action: 'Discuss a campaign', href: '#contact' },
];

function HeroCopyPanel({ story, exiting = false }) {
  return <div className={`hero-copy-panel ${exiting ? 'hero-panel-exit' : 'hero-panel-enter'}`} aria-hidden={exiting || undefined}>
    <div className="hero-story">
      <span className="hero-story-label">{story.label}</span>
      <h1>{story.title} <em>{story.accent}</em></h1>
      <p>{story.description}</p>
    </div>
    <div className="hero-actions"><a className="button button-primary" href={story.href || '#concepts'} tabIndex={exiting ? -1 : undefined}>{story.action} <ArrowUpRight size={18} /></a><a className="button button-ghost" href={whatsapp} target="_blank" rel="noreferrer" tabIndex={exiting ? -1 : undefined}>Chat on WhatsApp <ArrowRight size={18} /></a></div>
  </div>;
}

function Hero() {
  const [activeStory, setActiveStory] = useState(0);
  const [previousStory, setPreviousStory] = useState(null);
  const [usingArrow, setUsingArrow] = useState(false);
  const activeStoryRef = useRef(0);
  const transitionTimer = useRef(null);
  const showStory = (next) => {
    if (next === activeStoryRef.current) return;
    window.clearTimeout(transitionTimer.current);
    setPreviousStory(activeStoryRef.current);
    activeStoryRef.current = next;
    setActiveStory(next);
    transitionTimer.current = window.setTimeout(() => setPreviousStory(null), 1000);
  };
  useEffect(() => {
    if (usingArrow || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') showStory((activeStoryRef.current + 1) % heroStories.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [usingArrow, activeStory]);
  useEffect(() => () => window.clearTimeout(transitionTimer.current), []);
  const story = heroStories[activeStory];
  const moveStory = (direction) => showStory((activeStoryRef.current + direction + heroStories.length) % heroStories.length);
  return <section id="top" className={`hero hero-${story.id}`}><div className="hero-glow" /><div className="container hero-grid">
    <div className="hero-copy"><div className="eyebrow light"><span className="eyebrow-line" /> DIGITAL SOLUTIONS FOR REAL BUSINESS</div>
      <div className="hero-copy-stage">
        {previousStory !== null && <HeroCopyPanel key={`previous-${previousStory}`} story={heroStories[previousStory]} exiting />}
        <HeroCopyPanel key={story.id} story={story} />
      </div>
    </div>
    <div className="hero-visual" aria-hidden="true">
      {previousStory !== null && <div className="hero-display hero-panel-exit" key={`previous-${previousStory}`}><HeroScenes id={heroStories[previousStory].id} /></div>}
      <div className="hero-display hero-panel-enter" key={story.id}><HeroScenes id={story.id} /></div>
    </div>
  </div>
    <button type="button" className="hero-arrow hero-arrow-prev" aria-label="Previous service banner" onClick={() => moveStory(-1)} onMouseEnter={() => setUsingArrow(true)} onMouseLeave={() => setUsingArrow(false)} onFocus={() => setUsingArrow(true)} onBlur={() => setUsingArrow(false)}><ChevronLeft size={19} /></button>
    <button type="button" className="hero-arrow hero-arrow-next" aria-label="Next service banner" onClick={() => moveStory(1)} onMouseEnter={() => setUsingArrow(true)} onMouseLeave={() => setUsingArrow(false)} onFocus={() => setUsingArrow(true)} onBlur={() => setUsingArrow(false)}><ChevronRight size={19} /></button>
    <div className="hero-bottom container"><span>STRATEGY</span><i /><span>DESIGN</span><i /><span>BUILD</span><i /><span>GROWTH</span></div></section>;
}

function Intro() {
  return <section className="intro section-pad"><div className="container intro-grid"><div><span className="eyebrow"><span className="eyebrow-line" /> WHAT KRIYATO IS</span><h2>Software that pays <span>for itself.</span></h2></div><div className="intro-right"><p>Replace manual follow-ups, slow websites, and scattered Excel sheets with one clean system.</p><div className="intro-small"><span className="asterisk">✳</span><span>Fast delivery. Clean architecture. Direct developer access.</span></div></div></div></section>;
}

function Services() {
  return <section id="services" className="services section-pad"><div className="container"><div className="section-heading"><div><span className="eyebrow"><span className="eyebrow-line" /> WHAT WE CAN DO</span><h2>Built around how you<br /><span>actually work.</span></h2></div><p>From your first online impression to the systems behind your daily work.</p></div><div className="service-grid">{services.map((service) => <article className="service-card" key={service.number}><div className="service-top"><span>{service.number} / {String(services.length).padStart(2, '0')}</span><service.icon size={26} strokeWidth={1.5} /></div><div className="service-content"><h3>{service.title}</h3><p>{service.text}</p><div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div></article>)}</div><div className="service-foot"><div><Sparkles size={19} /><strong>Have a different challenge?</strong><span>Let's find the right starting point.</span></div><a href={enquiry}>Start a conversation <ArrowUpRight size={17} /></a></div></div></section>;
}

function AIShowcase() {
  return <section className="ai-showcase"><div className="ai-showcase-glow glow-one" aria-hidden="true" /><div className="ai-showcase-glow glow-two" aria-hidden="true" /><div className="container ai-showcase-grid"><div className="ai-showcase-copy"><span className="ai-showcase-eyebrow"><span className="ai-showcase-eyebrow-star">✳</span> AI THAT MOVES WORK FORWARD</span><h2>A question arrives.<br /><em>A workflow wakes up.</em></h2><p>Capture the request, check the right business facts, and prepare a useful reply for your team to review.</p><div className="ai-showcase-points"><span><MessageCircle size={16} /> Understand intent</span><span><Database size={16} /> Check your data</span><span><ShieldCheck size={16} /> Keep people in control</span></div><div className="ai-showcase-actions"><a className="ai-showcase-primary" href="?demo=ai#ai-workspace">Watch the workflow <ArrowUpRight size={17} /></a><a className="ai-showcase-secondary" href="?demo=ai#ai-gen">Explore AI demos <ArrowRight size={16} /></a></div><small>Interactive concept · scripted responses, no live model</small></div><a className="ai-showcase-console" href="?demo=ai#ai-workspace" aria-label="Open the AI workflow concept demo"><div className="ai-console-top"><span className="ai-console-dots"><i /><i /><i /></span><span>WORKFLOW / 01</span><b><span /> CONCEPT PREVIEW</b></div><div className="ai-console-body"><div className="ai-console-query"><span className="ai-console-avatar"><MessageCircle size={17} /></span><div><small>INCOMING QUESTION</small><strong>“Is there a weekend revision batch for Class 10? My child needs maths help.”</strong></div></div><div className="ai-console-processor"><div className="ai-processor-orbit orbit-a" /><div className="ai-processor-orbit orbit-b" /><span className="ai-processor-core"><Bot size={29} /></span><div className="ai-processor-label">AI WORKFLOW <span className="ai-typing-dots"><i /><i /><i /></span></div></div><div className="ai-console-tasks"><div><span><Check size={13} /></span><strong>Identify the request</strong><small>Class 10 · weekend · maths</small></div><div><span><Database size={13} /></span><strong>Check approved details</strong><small>Schedule · price · subject support</small></div><div><span><ShieldCheck size={13} /></span><strong>Prepare for review</strong><small>No invented batch or fee</small></div></div><div className="ai-console-result"><span className="ai-result-spark"><Sparkles size={17} /></span><div><small>READY FOR THE TEAM</small><strong>Reply drafted. Missing details flagged.</strong></div><ArrowUpRight size={17} /></div></div><span className="ai-console-open">Explore the full workflow <ArrowUpRight size={15} /></span></a></div></section>;
}

function PreviewArt({ sector, large = false }) {
  const moment = previewMoments[sector.id];
  return <div className={`preview-art ${sector.className} ${large ? 'preview-art-large' : ''}`}><div className="preview-art-top"><span className="preview-brand-mark"><sector.icon size={15} /></span><span className="preview-brand-name">{sector.brand}</span><span className="preview-nav-text">About&nbsp;&nbsp; Services&nbsp;&nbsp; Contact</span></div><div className="preview-art-body"><div className="preview-art-copy"><small>{sector.eyebrow}</small><strong>{sector.title}</strong><span>Explore services <ArrowUpRight size={12} /></span></div><div className="preview-art-shape"><sector.icon strokeWidth={1} /></div><div className="preview-motion" aria-hidden="true"><div className="preview-motion-cue"><span className="preview-motion-dot" /> A MOMENT IN MOTION</div><div className="preview-motion-card preview-motion-action"><span className="preview-motion-icon"><sector.icon size={15} /></span><span><b>{moment.action}</b><small>{moment.detail}</small></span></div><div className="preview-motion-card preview-motion-outcome"><span className="preview-motion-check"><Check size={14} /></span><span><b>{moment.outcome}</b><small>Concept workflow</small></span></div><div className="preview-motion-track"><span /></div></div></div><div className="preview-art-bottom"><span>Thoughtful by design</span><span>Discover more ↗</span></div></div>;
}

function Concepts({ onSelect }) {
  return <section id="concepts" className="concepts section-pad"><div className="container"><div className="section-heading concepts-heading"><div><span className="eyebrow"><span className="eyebrow-line" /> BUSINESS JOURNEYS TO EXPLORE</span><h2>See the work behind<br /><span>a better website.</span></h2></div></div><div className="concept-grid">{sectors.map((sector) => <button type="button" className="concept-card" key={sector.id} onClick={() => onSelect(sector.id)} aria-label={`Open ${sector.name} concept preview`}><PreviewArt sector={sector} /><div className="concept-card-bottom"><div><span>INTERACTIVE CONCEPT · {sector.tag.toUpperCase()}</span><h3>{sector.name}</h3><p>{sector.pitch}</p><strong className="concept-card-cta">Explore the journey <ArrowRight size={15} /></strong></div><span className="concept-arrow"><ArrowUpRight size={22} /></span></div></button>)}</div><div className="concept-tail"><span>Built to start a conversation.</span></div></div></section>;
}

const processSteps = [
  { title: 'We listen first', text: 'Tell us what you do, who you serve, and where work gets stuck.', from: 'Your day-to-day', to: 'The real problem', outcome: 'We find the part worth solving first.', icon: MessageCircle },
  { title: 'We shape a clear plan', text: 'See what we will build, what it includes, and how we will get there.', from: 'The real problem', to: 'A clear plan', outcome: 'You know what is coming before work begins.', icon: Layers3 },
  { title: 'We build and refine', text: 'Try the work as it takes shape and tell us what needs to change.', from: 'A clear plan', to: 'A working solution', outcome: 'Real feedback shapes the finished experience.', icon: Code2 },
  { title: 'We keep improving', text: 'Put it to work, see what happens, and improve what matters next.', from: 'A working solution', to: 'What works better', outcome: 'The solution keeps up with your business.', icon: Zap },
];

function Process() {
  const sectionRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') setActiveStep((step) => (step + 1) % processSteps.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isVisible, isPaused]);

  const step = processSteps[activeStep];
  return <section id="process" className="process section-pad" ref={sectionRef} onFocusCapture={() => setIsPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false); }}>
    <div className="container process-grid">
      <div className="process-intro">
        <span className="eyebrow light"><span className="eyebrow-line" /> OUR APPROACH</span>
        <h2>Clear steps.<br /><span>Visible progress.</span></h2>
        <p>From the first conversation to the next improvement, you can see what is taking shape.</p>
        <div className="process-stage" key={activeStep} aria-live="off">
          <div className="process-stage-top"><span>STEP 0{activeStep + 1}</span><span className="process-stage-live"><i /> IN MOTION</span></div>
          <div className="process-stage-main"><span className="process-stage-icon"><step.icon size={31} strokeWidth={1.5} /></span><strong>{step.outcome}</strong></div>
          <div className="process-stage-flow"><span>{step.from}</span><span className="process-stage-track" aria-hidden="true"><i /></span><span>{step.to}</span></div>
        </div>
        <a className="text-link light-link" href="#contact">Let's plan your project <ArrowUpRight size={17} /></a>
      </div>
      <div className="steps" aria-label="Our four step approach">{processSteps.map((item, i) => <button type="button" className={`step ${activeStep === i ? 'step-active' : ''}`} key={item.title} onClick={() => setActiveStep(i)} aria-current={activeStep === i ? 'step' : undefined}>
        <span className="step-index">0{i + 1}</span><span className="step-copy"><strong>{item.title}</strong><span>{item.text}</span></span><span className="step-dot" aria-hidden="true" />
      </button>)}</div>
    </div>
  </section>;
}

function Why() {
  return <section className="why section-pad"><div className="container why-grid">
    <div className="why-card">
      <div className="why-card-top"><span>THE KRIYATO APPROACH</span><span aria-hidden="true">✳</span></div>
      <div className="why-graphic" aria-hidden="true">
        <div className="graphic-ring ring-a" /><div className="graphic-ring ring-b" />
        <div className="why-mascot-glow" /><img className="why-mascot" src={whyMascot} alt="" loading="lazy" decoding="async" />
        <span className="graphic-label label-one">Get seen</span>
        <span className="graphic-label label-two">Work smarter</span>
        <span className="graphic-label label-three">Keep growing</span>
        <span className="why-spark why-spark-one" /><span className="why-spark why-spark-two" />
      </div>
      <div className="why-card-bottom">Your next step starts where you are.</div>
    </div>
    <div className="why-copy">
      <span className="eyebrow"><span className="eyebrow-line" /> WHY WORK WITH US</span>
      <h2>Built for your business, <span>at every size.</span></h2>
      <p>From a local shop taking its first step online to a growing team with complex work, we build around how your business runs and what it needs next.</p>
      <ul>
        <li><Check size={18} /> Start with the problem that matters most</li>
        <li><Check size={18} /> Speak directly with the people building your solution</li>
        <li><Check size={18} /> Scalable stack that grows with your business</li>
      </ul>
    </div>
  </div></section>;
}

function Faq() {
  const items = [
    ['I have a problem, but no clear project brief. Can we still talk?', 'Yes. Tell us what is happening in your business and what you want to improve. We will help define a practical first step.'],
    ['Do you build more than websites?', 'Yes. We can build online stores, booking journeys, customer portals, internal dashboards, AI helpers, and connected workflows around your business.'],
    ['Can you improve a site or system we already use?', 'Often, yes. We will look at what you have, what is working, and where people get stuck before suggesting changes or a new build.'],
    ['How do you decide the price and timeline?', 'We agree on the work first, then share a quote and milestones for that scope. A simple website and a custom operations system need different plans.'],
    ['Can you help us get and manage enquiries?', 'We can connect campaign pages, enquiry forms, WhatsApp contact, and follow-up views. Ad setup or ongoing campaign work can be planned separately.'],
    ['Are the businesses in your previews real clients?', 'No. They are fictional concept demos made by Kriyato to show how design and business workflows could work together.'],
    ['What happens after launch?', 'We can help with updates, fixes, new features, and improvements based on how people actually use the solution. We agree on that support with you.'],
  ];
  return <section className="faq section-pad"><div className="container faq-grid"><div className="faq-intro"><span className="eyebrow"><span className="eyebrow-line" /> COMMON QUESTIONS</span><h2>Let's make things <span>clear.</span></h2><p>Good projects start with good questions.</p><a className="faq-contact" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={19} /><span><strong>Have a different question?</strong><small>Ask us on WhatsApp</small></span><ArrowUpRight size={18} /></a></div><div className="faq-list">{items.map(([q, a]) => <details key={q}><summary>{q}<ChevronDown size={20} /></summary><p>{a}</p></details>)}</div></div></section>;
}

function Contact() {
  const [copyStatus, setCopyStatus] = useState('');
  const copyEmail = async () => {
    try {
      await copyContactEmail();
      setCopyStatus('Email address copied');
    } catch {
      setCopyStatus('Select the address to copy it');
    }
  };
  return <section id="contact" className="contact section-pad"><div className="container contact-panel"><div className="contact-orb" />
    <div className="contact-copy"><span className="eyebrow light"><span className="eyebrow-line" /> LET'S BUILD SOMETHING USEFUL</span><h2>Let's talk about<br /><em>your next move.</em></h2><p>Tell us what you want to build or improve. We’ll help find a clear place to start.</p><div className="contact-actions"><a className="button button-primary" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Chat on WhatsApp <ArrowUpRight size={18} /></a><a className="button button-outline" href={enquiry} target="_blank" rel="noreferrer"><Mail size={18} /> Write in Gmail</a></div></div>
    <div className="contact-aside"><span>EMAIL KRIYATO</span><div className="contact-email"><a href={enquiry} target="_blank" rel="noreferrer">{email}</a><button type="button" onClick={copyEmail} aria-label="Copy Kriyato email address">{copyStatus === 'Email address copied' ? <Check size={17} /> : <Copy size={17} />}</button></div><small className="contact-copy-status" role="status">{copyStatus || 'Open Gmail or copy the address to use another email app.'}</small><div className="contact-aside-divider" /><span>NOT SURE WHAT TO SAY?</span><p>Share your business, what is getting in the way, and what you would like to change. A rough idea is enough.</p></div>
  </div></section>;
}

function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-main"><div><Logo light /><p>Digital work with a job to do.</p></div><div className="footer-links"><div><strong>Explore</strong><a href="#services">What we do</a><a href="#concepts">Concept previews</a><a href="#process">Our approach</a></div><div><strong>Connect</strong><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a><a href={enquiry} target="_blank" rel="noreferrer">Gmail</a><a href="https://instagram.com/kriyato.it.solutions" target="_blank" rel="noreferrer">Instagram</a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Kriyato. Built with intention.</span><span>India · Building for businesses worldwide</span></div></div></footer>;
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
  if (demo === 'ecommerce') return <EcommerceJourney />;
  if (demo === 'hotel') return <HotelJourney />;
  const openPreview = (id) => {
    if (id === 'decor') window.location.href = '?demo=decor';
    else if (id === 'medical') window.location.href = '?demo=medical';
    else if (id === 'food') window.location.href = '?demo=food';
    else if (id === 'education') window.location.href = '?demo=education';
    else if (id === 'ecommerce') window.location.href = '?demo=ecommerce';
    else if (id === 'hotel') window.location.href = '?demo=hotel';
    else setPreview(id);
  };
  return <><SiteHeader /><main><Hero /><Intro /><Services /><AIShowcase /><Concepts onSelect={openPreview} /><Process /><Why /><Faq /><Contact /></main><Footer /><PreviewModal id={preview} onClose={() => setPreview(null)} /></>;
}

createRoot(document.getElementById('root')).render(<><App /><LeadWidget /></>);
