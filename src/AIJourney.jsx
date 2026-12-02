import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Bot, Check, CheckCircle2, ChevronRight, CircleHelp, ClipboardCheck, Database, FileText, GitBranch, LockKeyhole, MessageSquareText, PauseCircle, RotateCcw, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import { createRun, providers, scenarios, stages, stageOutput, stepRun } from './aiWorkflowModel.js';
import './ai.css';
import './ai-auto.css';

const stageIcons = { intake: MessageSquareText, classify: Sparkles, lookup: Database, guard: ShieldCheck, draft: FileText, handoff: ClipboardCheck };
const scenarioIcons = { lead: MessageSquareText, stock: Database, course: FileText };
const mail = 'mailto:kriyato.it.solutions@gmail.com?subject=AI%20workflow%20enquiry%20for%20Kriyato';

function Header() { return <><div className="ai-demo-band"><span>✳ KRIYATO CONCEPT DEMO</span><span>Scripted sample workflow · no live AI model or external action</span><a href="./"><ArrowLeft size={14} /> Back to Kriyato</a></div><header className="ai-header"><div className="ai-wrap ai-header-row"><a className="ai-brand" href="./"><span>K<span>✳</span></span><strong>KRIYATO <small>/ AI LAB</small></strong></a><nav aria-label="AI demo navigation"><a href="#ai-possibilities">What we build</a><a href="#ai-workspace">Try the workflow</a><a href="#ai-blueprint">How it connects</a></nav><a className="ai-header-cta" href={mail}>Discuss an idea <ArrowUpRight size={15} /></a></div></header></>; }

function Hero() { return <section className="ai-hero"><div className="ai-wrap ai-hero-grid"><div className="ai-hero-copy"><div className="ai-eyebrow"><span /> APPLIED AI FOR REAL WORK</div><h1>Give your business<br />a smarter <em>next step.</em></h1><p>We build useful workflows around existing OpenAI or Claude models, your business information, and the tools your team already uses.</p><div className="ai-hero-actions"><a className="ai-button ai-button-coral" href="#ai-workspace">Try the agent workflow <ArrowRight size={17} /></a><a className="ai-hero-link" href="#ai-blueprint">See how it works <ArrowUpRight size={16} /></a></div><div className="ai-hero-foot"><span><Check size={15} /> Existing model</span><span><Check size={15} /> Business tools</span><span><Check size={15} /> Human control</span></div></div><div className="ai-hero-visual" aria-label="A diagram showing a request passing through a model, business tools and human review"><div className="ai-halo halo-one" /><div className="ai-halo halo-two" /><div className="ai-visual-card visual-input"><span>01 / INCOMING REQUEST</span><strong>“Can you confirm this order?”</strong><small>Message, form or document</small></div><div className="ai-visual-card visual-core"><div><Bot size={25} /></div><strong>AI workflow</strong><small>Think · check · prepare</small></div><div className="ai-visual-card visual-tools"><span>02 / BUSINESS CONTEXT</span><strong>Stock · policy · records</strong><small>Read the right facts</small></div><div className="ai-visual-card visual-review"><ShieldCheck size={19} /><span>Human review before action</span></div><div className="ai-flowline line-a" /><div className="ai-flowline line-b" /></div></div></section>; }

function Possibilities() { const items = [
  { number: '01', icon: MessageSquareText, title: 'Enquiry intelligence', text: 'Read incoming requests, identify intent, find missing information and draft a useful response for review.', chips: ['Lead triage', 'Reply drafts', 'Follow-up tasks'] },
  { number: '02', icon: Database, title: 'Operations assistant', text: 'Check catalogue, stock or schedule data before suggesting the next step. Route exceptions to the right person.', chips: ['Stock checks', 'Order review', 'Internal handoff'] },
  { number: '03', icon: FileText, title: 'Knowledge & documents', text: 'Find answers in approved business material, summarize documents and show what evidence supported the output.', chips: ['Knowledge search', 'Document intake', 'Source references'] },
  { number: '04', icon: Workflow, title: 'Connected agent workflows', text: 'Join models with forms, databases and existing software so a process can move across steps with visible controls.', chips: ['Tool use', 'Approvals', 'Run history'] },
]; return <section id="ai-possibilities" className="ai-section ai-possibilities"><div className="ai-wrap"><div className="ai-section-head"><div><span className="ai-kicker">WHAT WE CAN CREATE</span><h2>Useful AI, built around<br /><em>your actual workflow.</em></h2></div><p>Start with one repeatable job. Connect the information it needs, define what it may do, and keep a person in charge of consequential decisions.</p></div><div className="ai-capability-grid">{items.map((item) => <article className="ai-capability" key={item.number}><div className="ai-capability-top"><span>{item.number} / 04</span><item.icon size={25} /></div><div><h3>{item.title}</h3><p>{item.text}</p></div><div className="ai-chips">{item.chips.map((chip) => <span key={chip}>{chip}</span>)}</div></article>)}</div></div></section>; }

function StepRail({ run, scenario, railRef }) { const visibleStages = stages.slice(0, run.visible + (run.outcome === 'idle' ? 1 : 0)); return <div className="ai-step-list ai-step-list-auto" ref={railRef} aria-label="Automated workflow progress">{visibleStages.map((stage, index) => { const Icon = stageIcons[stage.id]; const done = index < run.visible; const current = index === run.visible && run.outcome === 'idle'; return <div className={`ai-step ${done ? 'done' : ''} ${current ? 'current' : ''}`} key={stage.id}><div className="ai-step-marker">{done ? <Check size={15} /> : <span>{String(index + 1).padStart(2, '0')}</span>}</div><div className="ai-step-content"><div className="ai-step-title"><Icon size={16} /><strong>{stage.title}</strong><span>{stage.type}</span></div><p>{stage.description}</p>{done && <div className="ai-step-result"><small>{stage.tool} · scripted output</small><p>{stageOutput(scenario, stage.id)}</p></div>}</div></div>; })}</div>; }

function AgentWorkspace() {
  const [scenarioId, setScenarioId] = useState(null);
  const [providerId, setProviderId] = useState('openai');
  const [run, setRun] = useState(null);
  const railRef = useRef(null);
  const scenario = scenarios.find((item) => item.id === scenarioId);

  useEffect(() => {
    if (!run || run.outcome !== 'idle') return;
    const timer = window.setTimeout(() => setRun((current) => current?.scenarioId === scenarioId && current?.providerId === providerId ? stepRun(current) : current), run.visible === 0 ? 650 : 1350);
    return () => window.clearTimeout(timer);
  }, [run, scenarioId, providerId]);

  useEffect(() => {
    if (railRef.current) railRef.current.scrollTo({ top: railRef.current.scrollHeight, behavior: 'smooth' });
  }, [run?.visible]);

  const chooseScenario = (id) => {
    setScenarioId(id);
    setRun(createRun(id, providerId));
  };
  const chooseProvider = (id) => {
    setProviderId(id);
    if (scenarioId) setRun(createRun(scenarioId, id));
  };
  const replay = () => {
    if (scenarioId) setRun(createRun(scenarioId, providerId));
  };
  const activeStage = run?.outcome === 'idle' ? stages[run.visible] : null;

  return <section id="ai-workspace" className="ai-section ai-workspace-section">
    <div className="ai-wrap">
      <div className="ai-section-head ai-workspace-intro">
        <div><span className="ai-kicker">INTERACTIVE WORKFLOW DEMO</span><h2>Watch the work<br /><em>between input and action.</em></h2></div>
        <p>Select a sample customer question. The workflow will play automatically and reveal the checks and draft at a readable pace. All results are scripted; no OpenAI or Claude API is called.</p>
      </div>
      <div className="ai-sim-label"><span><span className="ai-live-dot" /> LOCAL SIMULATION</span><span>No real messages, orders, tasks or model calls</span></div>
      <div className="ai-workspace">
        <div className="ai-workspace-sidebar">
          <div className="ai-workspace-block">
            <span className="ai-panel-label">01 / SELECT A SAMPLE QUESTION</span>
            <div className="ai-scenario-options ai-prompt-options">{scenarios.map((item) => {
              const Icon = scenarioIcons[item.id];
              return <button type="button" className={scenarioId === item.id ? 'active' : ''} onClick={() => chooseScenario(item.id)} key={item.id} aria-label={`Play automation for ${item.title}`}>
                <span><Icon size={18} /></span>
                <span><strong>{item.title}</strong><small>“{item.input}”</small></span>
                <ChevronRight size={15} />
              </button>;
            })}</div>
          </div>
          <div className="ai-workspace-block">
            <span className="ai-panel-label">02 / EXISTING MODEL ADAPTER</span>
            <div className="ai-provider-options" role="group" aria-label="Model provider for concept demo">{providers.map((provider) => <button type="button" className={providerId === provider.id ? 'active' : ''} onClick={() => chooseProvider(provider.id)} key={provider.id}><span>{provider.name}</span><small>{providerId === provider.id ? 'Selected for diagram' : 'Use this adapter'}</small></button>)}</div>
            <p className="ai-sidebar-note"><LockKeyhole size={15} /> In a real build, API keys and model calls stay on the server. Switching here only changes the labelled adapter and replays the sample.</p>
          </div>
          {scenario && <div className="ai-workspace-block ai-input-panel">
            <span className="ai-panel-label">03 / INPUT RECEIVED</span>
            <div className="ai-input-meta"><span>{scenario.from}</span><span>{scenario.sender}</span></div>
            <p>“{scenario.input}”</p>
          </div>}
        </div>
        <div className="ai-workspace-main">
          {!scenario ? <div className="ai-empty-run">
            <div><Workflow size={31} /></div>
            <h4>Choose a customer question.</h4>
            <p>Select one of the prompts on the left. The entire sample automation will start and play on its own.</p>
          </div> : <>
            <div className="ai-workspace-main-head"><div><span className="ai-panel-label">AUTOMATED TRACE / {scenario.sector.toUpperCase()}</span><h3>{scenario.title}</h3><p>{scenario.short}</p></div><div className="ai-provider-badge"><Bot size={16} /> {providers.find((item) => item.id === providerId).name} adapter</div></div>
            <div className="ai-flow-summary"><span><Database size={15} /> {scenario.records.length} sample records</span><span><GitBranch size={15} /> {stages.length} automated steps</span><span><PauseCircle size={15} /> Stops at human review</span></div>
            <div className="ai-auto-status" role="status" aria-live="polite">
              <span>{run?.outcome === 'pending' ? <CheckCircle2 size={17} /> : <span className="ai-auto-spinner" />}</span>
              <div><strong>{run?.outcome === 'pending' ? 'Automation complete · ready for staff review' : `Automating: ${activeStage?.title || 'Preparing'}`}</strong><small>{run?.outcome === 'pending' ? 'The draft and task are prepared. Nothing was sent or created.' : `Step ${Math.min((run?.visible || 0) + 1, stages.length)} of ${stages.length} · scripted demonstration`}</small></div>
              <span className="ai-auto-count">{run?.visible || 0}/{stages.length}</span>
            </div>
            <div className="ai-auto-progress"><i style={{ width: `${(run?.visible || 0) / stages.length * 100}%` }} /></div>
            {run && <StepRail run={run} scenario={scenario} railRef={railRef} />}
            {run?.outcome === 'pending' && <div className="ai-auto-result">
              <div className="ai-auto-result-title"><ShieldCheck size={21} /><div><span className="ai-panel-label">NEXT STEP PREPARED</span><h4>Handed to a person for review.</h4></div></div>
              <p><strong>Suggested task:</strong> {scenario.proposed}</p>
              <p><strong>Reply draft:</strong> {scenario.draft}</p>
              <small>No customer message, order or internal task is actually sent or created in this preview.</small>
              <button className="ai-button ai-button-dark" type="button" onClick={replay}><RotateCcw size={15} /> Replay this example</button>
            </div>}
          </>}
        </div>
      </div>
      <div className="ai-workspace-foot"><ShieldCheck size={17} /><span>The agent prepares a response and proposed task automatically. A real workflow would wait for staff review before changing records or contacting a customer.</span></div>
    </div>
  </section>;
}
function Blueprint() { const layers = [
  { icon: MessageSquareText, number: '01', title: 'Trigger', text: 'A form, inbox message, uploaded file or internal event starts one defined workflow.' },
  { icon: Bot, number: '02', title: 'Existing model', text: 'An OpenAI or Claude model interprets the request and prepares structured output through a server-side adapter.' },
  { icon: Database, number: '03', title: 'Your knowledge & tools', text: 'The workflow reads approved documents and calls specific business tools, such as stock, course or CRM lookups.' },
  { icon: ShieldCheck, number: '04', title: 'Rules & review', text: 'Validation catches missing facts and exceptions. Human approval controls sensitive or customer-facing actions.' },
  { icon: ClipboardCheck, number: '05', title: 'Action & record', text: 'Approved work can create a task, update a record or prepare a reply, with a trace of what happened.' },
]; return <section id="ai-blueprint" className="ai-section ai-blueprint"><div className="ai-wrap"><div className="ai-section-head"><div><span className="ai-kicker">THE BUILDING BLOCKS</span><h2>One model is a part<br /><em>of the system.</em></h2></div><p>The value comes from connecting that model to reliable business information and a process with clear limits.</p></div><div className="ai-blueprint-flow">{layers.map((item, index) => <React.Fragment key={item.number}><article><div><item.icon size={23} /></div><span>{item.number} / 05</span><h3>{item.title}</h3><p>{item.text}</p></article>{index < layers.length - 1 && <ArrowRight className="ai-blueprint-arrow" size={19} />}</React.Fragment>)}</div><div className="ai-blueprint-note"><LockKeyhole size={22} /><div><strong>Real integration comes after the demo.</strong><p>A production version needs the chosen provider’s API access, permissioned business data, testing with real cases, logging, and a clear owner for review. This preview contains none of those connections.</p></div></div></div></section>; }

function Scope() { const rows = [
  ['Discover', 'Choose one high-volume task, its input, success criteria, exceptions and owner.'],
  ['Prototype', 'Create prompts, tool contracts and sample cases using existing model APIs.'],
  ['Connect', 'Integrate approved data sources and systems with limited permissions.'],
  ['Control', 'Add validation, review gates, logs and safe failure paths.'],
  ['Improve', 'Review real outputs, fix recurring mistakes and expand only when the process earns trust.'],
]; return <section className="ai-section ai-scope"><div className="ai-wrap ai-scope-grid"><div><span className="ai-kicker">HOW A PROJECT CAN START</span><h2>Start with one job<br />worth making easier.</h2><p>A small, well-defined workflow is easier to test, explain and use. We can connect more steps after the first process proves useful.</p><a className="ai-button ai-button-coral" href={mail}>Discuss your workflow <ArrowUpRight size={16} /></a></div><div className="ai-scope-rows">{rows.map(([name, text], index) => <div key={name}><span>0{index + 1}</span><strong>{name}</strong><p>{text}</p></div>)}</div></div></section>; }

function FAQ() { const items = [
  ['Do you train a new AI model for each business?', 'Usually no. This concept uses existing OpenAI or Claude models, then adds business data, tools, rules and a useful interface around them. A real project would select the provider and model for the task.'],
  ['Can the agent act on its own?', 'The permissions are defined per workflow. Reading approved data, drafting a reply and changing a customer record are different actions. This demo stops with a proposed task and reply ready for staff review.'],
  ['Is the interactive result generated by a live AI model?', 'No. The three scenarios have scripted results, and the provider selector is illustrative. There are no API keys, network model requests or connected business systems in this preview.'],
  ['Where would business data and API keys live?', 'In a real build, keys and model calls belong on a server. Business data access should be limited to the records and operations that the workflow needs. The exact design depends on the systems being connected.'],
]; return <section className="ai-section ai-faq"><div className="ai-wrap ai-faq-grid"><div><span className="ai-kicker">CLEAR ANSWERS</span><h2>What this means<br />in practice.</h2></div><div>{items.map(([q, a]) => <details key={q}><summary>{q}<CircleHelp size={19} /></summary><p>{a}</p></details>)}</div></div></section>; }

export default function AIJourney() { return <div className="ai"><Header /><main><Hero /><Possibilities /><AgentWorkspace /><Blueprint /><Scope /><FAQ /></main><footer className="ai-footer"><div className="ai-wrap"><div><strong>KRIYATO<span>✳</span></strong><p>Practical digital work, built around the next step.</p></div><span>AI Lab is a fictional, scripted concept preview. No model is connected.</span><a href="./">Back to Kriyato <ArrowUpRight size={15} /></a></div></footer></div>; }
