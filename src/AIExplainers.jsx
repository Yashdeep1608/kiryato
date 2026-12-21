import React, { useEffect, useState } from 'react';
import { BookOpen, Check, ClipboardCheck, FileText, MessageSquareText, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import './ai-explain.css';
import { gmailCompose } from './contactLinks.js';

const briefs = [
  {
    id: 'coaching', label: 'Coaching enquiry', sector: 'Education',
    prompt: 'Write a helpful Instagram post and enquiry reply for parents asking about a Class 10 weekend revision batch.',
    facts: ['Weekend revision is being planned', 'Maths help can be discussed', 'Fee and start date are not confirmed'],
    drafts: [
      { label: 'Instagram caption', text: 'Planning weekend revision for Class 10? Tell us which subjects your child wants to strengthen. Maths support can be discussed. Message us for the confirmed batch date and fee.' },
      { label: 'WhatsApp reply draft', text: 'Thanks for asking about the Class 10 weekend batch. We can discuss support for maths. The start date and fee still need confirmation from the team. May I note your child’s subjects and a contact number for an update?' },
      { label: 'Landing page headline', text: 'Class 10 weekend revision, shaped around the subjects your child needs.' },
    ],
    review: 'Confirm the timetable, fee, teacher and availability before publishing or replying.',
  },
  {
    id: 'sweets', label: 'Sweet shop campaign', sector: 'Food',
    prompt: 'Prepare a festive gift-box post and a reply for customers asking about a bulk order.',
    facts: ['Gift boxes are a proposed offer', 'Bulk enquiries can be taken', 'Prices and delivery details are not supplied'],
    drafts: [
      { label: 'Instagram caption', text: 'A sweet way to share the season. Ask us about a gift box for your family, team or event. Tell us the quantity and date you have in mind, and we will confirm the options and price.' },
      { label: 'WhatsApp reply draft', text: 'Thanks for your gift-box enquiry. How many boxes do you need, and for which date? We will check the available sweets, packaging, price and collection or delivery options before confirming.' },
      { label: 'Landing page headline', text: 'Gift boxes for the moments you want to share.' },
    ],
    review: 'Confirm products, ingredients, price, stock, packaging and fulfilment before using the copy.',
  },
  {
    id: 'decor', label: 'Interior studio lead', sector: 'Decor',
    prompt: 'Draft a project enquiry post and first reply for a Jaipur interior studio.',
    facts: ['Consultation enquiries are welcome', 'The studio serves Jaipur', 'No portfolio result or turnaround is provided'],
    drafts: [
      { label: 'Instagram caption', text: 'Planning a space in Jaipur? Share what you are creating, how you want it to feel, and where you are in the process. We can start with a conversation about your project.' },
      { label: 'WhatsApp reply draft', text: 'Thank you for reaching out. Is this a home or commercial space? Please share the location, approximate size and the kind of help you need so we can discuss the next step.' },
      { label: 'Landing page headline', text: 'A thoughtful starting point for your Jaipur space.' },
    ],
    review: 'Check services, service area and any portfolio images with the business owner.',
  },
];

export function AIBasics() {
  return <section id="ai-basics" className="ai-section ai-basics">
    <div className="ai-wrap">
      <div className="ai-section-head"><div><span className="ai-kicker">AI, EXPLAINED SIMPLY</span><h2>Three ideas.<br /><em>One practical difference.</em></h2></div><p>One useful task. Trusted facts. Clear limits.</p></div>
      <div className="ai-basics-grid">
        <article><div className="ai-basics-icon"><BookOpen size={23} /></div><span>THE FOUNDATION</span><h3>What is an LLM?</h3><p>A large language model learns patterns from large amounts of text and can draft, summarize and answer in natural language. It can sound certain even when a fact is missing, so business facts must be checked.</p><div className="ai-basics-example"><strong>Input</strong><span>“Explain our weekend batch.”</span><strong>Output</strong><span>A draft explanation to verify.</span></div></article>
        <article><div className="ai-basics-icon"><Sparkles size={23} /></div><span>CREATE CONTENT</span><h3>Generative AI</h3><p>Use a model to turn an approved brief into first drafts: a post, a reply, a headline or a summary. A person checks the facts, voice and claims before anything is published.</p><div className="ai-basics-example"><strong>Input</strong><span>Brief + approved facts</span><strong>Output</strong><span>Content drafts for review.</span></div></article>
        <article><div className="ai-basics-icon"><Workflow size={23} /></div><span>MOVE A PROCESS</span><h3>Agentic AI</h3><p>Give a model a defined job with approved tools. A workflow can look up facts, choose a next step and prepare an action. Permissions, checks and human approval decide what actually happens.</p><div className="ai-basics-example"><strong>Input</strong><span>Customer question + business tools</span><strong>Output</strong><span>Checked draft + proposed task.</span></div></article>
      </div>
      <p className="ai-basics-note"><ShieldCheck size={18} /> Scripted examples · no live model or autonomous agent</p>
    </div>
  </section>;
}

export function GenAIStudio() {
  const [selectedId, setSelectedId] = useState(null);
  const [visible, setVisible] = useState(0);
  const brief = briefs.find((item) => item.id === selectedId);

  useEffect(() => {
    if (!brief || visible >= brief.drafts.length) return undefined;
    const timer = window.setTimeout(() => setVisible((current) => current + 1), visible === 0 ? 550 : 950);
    return () => window.clearTimeout(timer);
  }, [brief, visible]);

  const select = (id) => { setSelectedId(id); setVisible(0); };
  return <section id="ai-gen" className="ai-section ai-gen">
    <div className="ai-wrap">
      <div className="ai-section-head"><div><span className="ai-kicker">INTERACTIVE GENERATIVE AI CONCEPT</span><h2>One brief.<br /><em>Three useful drafts.</em></h2></div><p>Pick a brief. Watch three drafts take shape.</p></div>
      <div className="ai-gen-shell">
        <div className="ai-gen-select"><span className="ai-panel-label">SELECT A SAMPLE BRIEF</span><div role="group" aria-label="Generative AI sample briefs">{briefs.map((item) => <button type="button" key={item.id} className={selectedId === item.id ? 'active' : ''} aria-pressed={selectedId === item.id} data-track-action={`gen_brief_${item.id}`} onClick={() => select(item.id)}><span>{item.sector}</span><strong>{item.label}</strong></button>)}</div><p>Fictional briefs · local preview</p></div>
        <div className="ai-gen-output">
          {!brief ? <div className="ai-gen-empty"><Sparkles size={29} /><h3>Choose a brief to see the drafts.</h3><p>Pick a brief. See what it could become.</p></div> : <>
            <div className="ai-gen-source"><div><span className="ai-panel-label">SAMPLE PROMPT</span><p>“{brief.prompt}”</p></div><div><span className="ai-panel-label">FACTS PROVIDED</span><ul>{brief.facts.map((fact) => <li key={fact}><Check size={14} /> {fact}</li>)}</ul></div></div>
            <div className="ai-gen-drafts"><div className="ai-gen-status" role="status" aria-live="polite"><FileText size={18} /><strong>{visible === brief.drafts.length ? 'Draft set prepared for review' : 'Preparing scripted draft previews…'}</strong><span>{visible}/{brief.drafts.length}</span></div>{brief.drafts.slice(0, visible).map((draft) => <article key={draft.label}><span>{draft.label}</span><p>{draft.text}</p></article>)}</div>
            {visible === brief.drafts.length && <div className="ai-gen-review"><ClipboardCheck size={18} /><p><strong>Human review:</strong> {brief.review} Nothing was generated by a live model or sent to a customer.</p></div>}
          </>}
        </div>
      </div>
      <div className="ai-gen-next"><MessageSquareText size={19} /><p><strong>For a real business:</strong> connect an existing model on a server, supply approved brand and product facts, test outputs, and keep publishing under staff approval.</p><a href={gmailCompose("Generative AI project for Kriyato")} target="_blank" rel="noreferrer">Discuss a content workflow</a></div>
    </div>
  </section>;
}

export function AIProjectInputs() {
  const inputs = [
    ['One task', 'A repeatable job worth improving, such as a campaign draft or enquiry response.'],
    ['Approved facts', 'Current offers, FAQs, policies and examples of good answers.'],
    ['A decision owner', 'The person who will review customer-facing outputs and exceptions.'],
    ['System access', 'Only if the workflow must read data or prepare actions in your tools.'],
  ];
  return <section id="ai-start" className="ai-section ai-start"><div className="ai-wrap ai-start-grid"><div><span className="ai-kicker">WHAT WE NEED TO START</span><h2>Bring a real task.<br /><em>We can shape the rest.</em></h2><p>Bring one real task. We’ll shape the model, data, and review around it.</p><a href={gmailCompose("AI project idea for Kriyato")} target="_blank" rel="noreferrer">Share your AI project idea</a></div><div className="ai-start-list">{inputs.map(([name, detail]) => <div key={name}><Check size={17} /><div><strong>{name}</strong><p>{detail}</p></div></div>)}</div></div></section>;
}
