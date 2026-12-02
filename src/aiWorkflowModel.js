export const providers = [
  { id: 'openai', name: 'OpenAI', note: 'Existing model via a server-side adapter' },
  { id: 'claude', name: 'Claude', note: 'Existing model via a server-side adapter' },
];

export const scenarios = [
  {
    id: 'lead', sector: 'Service business', title: 'Qualify a website enquiry', short: 'Turn an unstructured message into a clear next step.',
    from: 'Website contact form', sender: 'Sample prospect · Jaipur',
    input: 'We run a small interior studio in Jaipur. Our current site does not show our work well. We want a new portfolio and WhatsApp enquiries before next month. Can you give a price?',
    records: [
      { name: 'Service catalogue', value: 'Portfolio website and enquiry flow are available services.' },
      { name: 'Pricing policy', value: 'No fixed public price. Scope and content must be confirmed first.' },
      { name: 'Lead list', value: 'No matching sample lead found.' },
    ],
    decision: 'Qualified enquiry · discovery needed', review: 'The requested price cannot be quoted from the available information.',
    draft: 'Thanks for sharing your plans for the studio. A portfolio with a clear WhatsApp enquiry path sounds like a useful starting point. Could you share how many projects you want to showcase, whether you have photos and copy ready, and your target launch date? With that scope, we can suggest a plan and estimate.',
    proposed: 'Create a follow-up task: collect project count, content readiness and launch date.', action: 'Sample follow-up task created in this demo run.',
  },
  {
    id: 'stock', sector: 'Food retail', title: 'Review a bulk sweet order', short: 'Check an order request against available stock.',
    from: 'Order enquiry', sender: 'Sample customer · local pickup',
    input: 'Can I collect 3 kg of kaju katli this Friday morning? Please confirm the order and total.',
    records: [
      { name: 'Product catalogue', value: 'Kaju Katli: sample price ₹980/kg.' },
      { name: 'Finished stock', value: '2.5 kg available in the sample inventory.' },
      { name: 'Order policy', value: 'Do not confirm pickup until stock and timing are checked by staff.' },
    ],
    decision: 'Needs staff review · stock shortfall', review: 'Requested 3 kg exceeds the 2.5 kg sample stock by 0.5 kg. No order is confirmed.',
    draft: 'Thanks for your enquiry. We have your request for 3 kg of kaju katli for Friday morning. I am checking preparation and pickup availability with the team before confirming the order or total. We will get back to you with the next step.',
    proposed: 'Flag the 0.5 kg shortfall and create a staff review task.', action: 'Sample staff review task created in this demo run.',
  },
  {
    id: 'course', sector: 'Coaching', title: 'Answer a course enquiry', short: 'Use the approved course list to prepare a useful answer.',
    from: 'Student enquiry', sender: 'Sample parent · Rajasthan',
    input: 'Is there a weekend revision batch for Class 10? What does it cost and when does it start? My child also needs help with maths.',
    records: [
      { name: 'Course catalogue', value: 'Sample Board Revision Sprint: weekend batch, ₹2,400, six weeks.' },
      { name: 'Start date', value: 'Next sample start is shown on the Udaan demo site; staff should confirm current availability.' },
      { name: 'Enrolment policy', value: 'Do not promise a seat or collect student details in an automated reply.' },
    ],
    decision: 'Course match found · availability unconfirmed', review: 'A relevant sample course exists, but current seats and individual maths support need a teacher to confirm.',
    draft: 'The sample Board Revision Sprint is a six-week weekend batch listed at ₹2,400. It covers core revision, including mathematics practice. I can ask the teaching team to confirm the next start date, available seats and the right maths support for your child before you decide.',
    proposed: 'Create a teacher follow-up task for seat availability and maths support.', action: 'Sample teacher follow-up task created in this demo run.',
  },
];

export const stages = [
  { id: 'intake', title: 'Read the request', tool: 'Inbox connector', type: 'Input', description: 'Bring one customer message into the workflow.' },
  { id: 'classify', title: 'Identify the job', tool: 'Model reasoning', type: 'Reason', description: 'Find intent, key facts and missing information.' },
  { id: 'lookup', title: 'Check business facts', tool: 'Read-only business tools', type: 'Tool call', description: 'Look up approved catalogue, policy and operational data.' },
  { id: 'guard', title: 'Apply boundaries', tool: 'Business rules', type: 'Decision', description: 'Flag uncertainty, exceptions and required human review.' },
  { id: 'draft', title: 'Prepare a draft', tool: 'Model reasoning', type: 'Draft', description: 'Write a response grounded in checked facts.' },
  { id: 'handoff', title: 'Queue for staff review', tool: 'Human review queue', type: 'Handoff', description: 'Prepare the draft and proposed task for a person to review.' },
];

export function createRun(scenarioId, providerId) {
  if (!scenarios.some((item) => item.id === scenarioId)) throw new Error('Unknown scenario.');
  if (!providers.some((item) => item.id === providerId)) throw new Error('Unknown model provider.');
  return { scenarioId, providerId, visible: 0, outcome: 'idle', approved: false };
}

export function stepRun(run) {
  if (run.outcome !== 'idle') return run;
  const visible = Math.min(stages.length, run.visible + 1);
  return { ...run, visible, outcome: visible === stages.length ? 'pending' : 'idle' };
}

export function completeRun(run, approved) {
  if (run.outcome !== 'pending') throw new Error('Finish the workflow before reviewing its action.');
  return { ...run, approved: Boolean(approved), outcome: approved ? 'approved' : 'rejected' };
}

export function stageOutput(scenario, stageId) {
  switch (stageId) {
    case 'intake': return `${scenario.from}: ${scenario.input}`;
    case 'classify': return scenario.decision;
    case 'lookup': return scenario.records.map((record) => `${record.name}: ${record.value}`).join('\n');
    case 'guard': return scenario.review;
    case 'draft': return scenario.draft;
    case 'handoff': return scenario.proposed;
    default: throw new Error('Unknown workflow stage.');
  }
}
