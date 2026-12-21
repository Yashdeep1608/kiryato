import React, { useEffect, useState } from 'react';
import { Activity, ArrowLeft, ArrowRight, AudioLines, Check, ChevronRight, FileScan, MessageCircle, Search, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import { aiModes } from './aiPlaygroundData.js';
import { gmailCompose } from './contactLinks.js';
import './ai-playground.css';

const icons = { sparkles: Sparkles, messages: MessageCircle, file: FileScan, audio: AudioLines, chart: Activity, workflow: Workflow };
const mail = gmailCompose('AI workflow enquiry for Kriyato');

function ModeResult({ mode, prompt, visible }) {
  const result = prompt.result;
  if (mode.id === 'create') return <div className="play-result play-create">
    {visible >= 1 && <div className="play-brief-mark"><Sparkles size={17}/><span>Brief understood</span></div>}
    {visible >= 2 && <article><small>INSTAGRAM DRAFT</small><p>{result.primary}</p></article>}
    {visible >= 3 && <article><small>REPLY DRAFT</small><p>{result.secondary}</p></article>}
  </div>;
  if (mode.id === 'answer') return <div className="play-result play-answer">
    {visible >= 1 && <div className="play-message-question"><MessageCircle size={16}/><span>{prompt.input}</span></div>}
    {visible >= 2 && <div className="play-knowledge"><small><Search size={14}/> APPROVED FACTS FOUND</small>{result.facts.map((fact) => <span key={fact}><Check size={13}/>{fact}</span>)}</div>}
    {visible >= 3 && <div className="play-message-answer"><strong>Prepared answer</strong><p>{result.primary}</p></div>}
  </div>;
  if (mode.id === 'extract') return <div className="play-result play-extract">
    {visible >= 1 && <div className="play-document"><span>DOCUMENT / SAMPLE</span>{result.document.map((line, index) => <p key={line} className={visible >= 2 && index > 0 ? 'found' : ''}>{line}</p>)}</div>}
    {visible >= 2 && <div className="play-fields"><small>FIELDS READY TO REVIEW</small>{result.fields.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>}
  </div>;
  if (mode.id === 'listen') return <div className="play-result play-listen">
    {visible >= 1 && <div className="play-wave"><AudioLines size={21}/><div>{Array.from({ length: 22 }, (_, index) => <i key={index} style={{ height: `${12 + ((index * 17) % 33)}px` }} />)}</div><span>Sample voice message</span></div>}
    {visible >= 2 && <div className="play-transcript"><small>TRANSCRIPT</small><p>“{result.transcript}”</p><span>Intent: {result.intent}</span></div>}
    {visible >= 3 && <div className="play-voice-task"><Check size={17}/><div><small>FOLLOW-UP PREPARED</small><strong>{result.task}</strong></div></div>}
  </div>;
  if (mode.id === 'predict') return <div className="play-result play-predict">
    {visible >= 1 && <div className="play-chart"><div className="play-chart-head"><span>RECENT ACTIVITY</span><span>SAMPLE DATA</span></div><div className="play-bars">{result.bars.map((height, index) => <div key={index}><i style={{ height: `${height * 1.8}px` }}/><span>{['M','T','W','T','F','S','S'][index]}</span></div>)}</div></div>}
    {visible >= 2 && <div className="play-forecast-line"><Activity size={17}/><span>Pattern detected from recent activity</span></div>}
    {visible >= 3 && <div className="play-forecast"><span>{result.label}</span><strong>{result.forecast}</strong></div>}
  </div>;
  return <div className="play-result play-act">
    {visible >= 1 && <div className="play-act-step"><span>01</span><div><small>REQUEST UNDERSTOOD</small><strong>{prompt.input}</strong></div></div>}
    {visible >= 2 && <div className="play-act-step"><span>02</span><div><small>BUSINESS RECORDS CHECKED</small><strong>{result.check}</strong></div></div>}
    {visible >= 3 && <div className="play-act-step ready"><span><ShieldCheck size={17}/></span><div><small>READY FOR STAFF REVIEW</small><strong>{result.primary}</strong><p>{result.task}</p></div></div>}
  </div>;
}

export default function AIPlayground() {
  const initialMode = window.location.hash === '#ai-gen' ? 'create' : 'act';
  const [modeId, setModeId] = useState(initialMode);
  const [promptId, setPromptId] = useState(null);
  const [visible, setVisible] = useState(0);
  const [running, setRunning] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const mode = aiModes.find((item) => item.id === modeId);
  const prompt = mode.prompts.find((item) => item.id === promptId);
  const ActiveIcon = icons[mode.icon];

  useEffect(() => {
    if (!running) return undefined;
    if (visible >= mode.steps.length) { setRunning(false); return undefined; }
    const timer = window.setTimeout(() => setVisible((current) => current + 1), visible === 0 ? 500 : 900);
    return () => window.clearTimeout(timer);
  }, [running, visible, mode, runKey]);

  const chooseMode = (id) => { setModeId(id); setPromptId(null); setVisible(0); setRunning(false); };
  const start = (id = promptId) => { setPromptId(id); setVisible(0); setRunKey((current) => current + 1); setRunning(true); };

  return <div className={`playground play-mode-${mode.id}`}>
    <header className="play-header"><div className="play-wrap"><a href="./" className="play-brand" aria-label="Back to Kriyato"><span>✳</span> KRIYATO</a><span className="play-header-name">AI PLAYGROUND</span><a href="./" className="play-back"><ArrowLeft size={16}/> Back to Kriyato</a></div></header>
    <main id="ai-workspace" className="play-main play-wrap">
      <div className="play-shell">
        <aside className="play-sidebar">
          <div className="play-intro"><span className="play-eyebrow">AI PLAYGROUND</span><h1>Pick a task.<br/><em>See it work.</em></h1><p>Choose a capability, then a sample.</p></div>
          <nav className="play-modes" aria-label="AI capabilities">{aiModes.map((item) => { const Icon = icons[item.icon]; return <button type="button" key={item.id} className={item.id === modeId ? 'active' : ''} aria-current={item.id === modeId ? 'true' : undefined} onClick={() => chooseMode(item.id)}><Icon size={20}/><strong>{item.name}</strong></button>; })}</nav>
          <div className="play-prompt-panel"><span className="play-eyebrow">PICK A SAMPLE</span><div className="play-prompts" role="group" aria-label={`Sample ${mode.name.toLowerCase()} prompts`}>{mode.prompts.map((item) => <button type="button" key={item.id} className={item.id === promptId ? 'active' : ''} aria-pressed={item.id === promptId} onClick={() => start(item.id)} data-track-action={`ai_prompt_${item.id}`}><span>{item.sector}</span><strong>{item.title}</strong><ChevronRight size={17}/></button>)}</div></div>
        </aside>
        <section id="ai-gen" className="play-workbench" aria-label={`${mode.name} demonstration`}>
          <div className="play-workbench-top"><div><span className="play-eyebrow">{mode.kind}</span><h2>{mode.name} with AI.</h2></div><span className="play-sample-tag">INTERACTIVE SAMPLE</span></div>
        {!prompt && <div className="play-empty"><div className="play-empty-icon"><ActiveIcon size={40}/></div><strong>Choose a sample to begin.</strong><span>The demonstration will play here.</span></div>}
        {prompt && <div className="play-selection" key={prompt.id}>
          <div className="play-input"><span className="play-eyebrow">SAMPLE INPUT</span><p>“{prompt.input}”</p></div>
        </div>}
        {prompt && <div className="play-stage" key={`${prompt.id}-${runKey}`}>
          <div className="play-stage-head"><div><span className="play-eyebrow">{mode.name.toUpperCase()} / DEMONSTRATION</span><h3>{prompt.title}</h3></div><span className="play-stage-model">AI model · sample flow</span></div>
          <div className="play-step-track">{mode.steps.map((step, index) => <span key={step} className={visible > index ? 'done' : ''}><i/>{step}</span>)}</div>
          {visible === 0 && <div className="play-working" role="status"><span/> Working through the sample...</div>}
          <ModeResult mode={mode} prompt={prompt} visible={visible}/>
          {visible === mode.steps.length && <div className="play-outcome"><ShieldCheck size={17}/><span>{prompt.result.caution}</span><button type="button" onClick={() => start()} aria-label="Replay this example">Replay <ArrowRight size={14}/></button></div>}
        </div>}
        </section>
      </div>
      {prompt && visible === mode.steps.length && <div className="play-end"><p>Have a repetitive task you want to improve?</p><a href={mail} target="_blank" rel="noreferrer">Show us the task <ArrowRight size={16}/></a><small>All examples use fictional data and scripted outcomes. No model is called, and no customer action is taken.</small></div>}
    </main>
  </div>;
}
