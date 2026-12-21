export const aiModes = [
  {
    id: 'create', name: 'Create', kind: 'Generative AI', icon: 'sparkles',
    steps: ['Read the brief', 'Check known facts', 'Prepare drafts'],
    prompts: [
      { id: 'create-coaching', title: 'Promote a revision batch', sector: 'Coaching', input: 'Draft an Instagram post and a parent reply for a Class 10 weekend revision batch. Maths help is available, but the fee and start date are unconfirmed.', result: { primary: 'Weekend revision for Class 10 is taking shape. Tell us where your child needs more practice, including maths, and we’ll share confirmed batch details when they are ready.', secondary: 'Thanks for asking. We can discuss maths support. The fee and start date still need confirmation. Which subjects would your child like help with?', caution: 'Fee and start date kept open for staff confirmation.' } },
      { id: 'create-food', title: 'Introduce festive gift boxes', sector: 'Food', input: 'Draft a festive gift-box post and first customer reply. Bulk enquiries are welcome; prices and delivery options have not been supplied.', result: { primary: 'Something sweet for the people you want to celebrate. Ask us about gift boxes for your family, team or event.', secondary: 'How many boxes would you need, and for which date? We’ll confirm the available sweets, packaging and price before taking the order.', caution: 'No price or delivery promise added.' } },
    ],
  },
  {
    id: 'answer', name: 'Answer', kind: 'Knowledge AI', icon: 'messages',
    steps: ['Read the question', 'Find approved facts', 'Answer with limits'],
    prompts: [
      { id: 'answer-course', title: 'Ask about a weekend batch', sector: 'Coaching', input: 'Is there a weekend revision batch for Class 10? What does it cost and when does it start? My child also needs maths help.', result: { facts: ['Sample weekend revision batch: ₹2,400 for six weeks', 'Maths practice is included', 'Next start date and seats require staff confirmation'], primary: 'The sample weekend revision batch is listed at ₹2,400 for six weeks and includes maths practice. I can ask the teaching team to confirm the next start date and available seats before you decide.', caution: 'No start date or seat was invented.' } },
      { id: 'answer-hotel', title: 'Ask about a family stay', sector: 'Hotel', input: 'Do you have a family room for this weekend? Is breakfast included?', result: { facts: ['Family room is an available room type', 'Breakfast is included in the sample family rate', 'Live dates and room inventory are not connected'], primary: 'A family room is available as a room type, and the sample family rate includes breakfast. Please share your check-in and check-out dates so the team can confirm availability and the current rate.', caution: 'Availability was left for the team to verify.' } },
    ],
  },
  {
    id: 'extract', name: 'Extract', kind: 'Document AI', icon: 'file',
    steps: ['Read the document', 'Locate fields', 'Prepare review rows'],
    prompts: [
      { id: 'extract-invoice', title: 'Read a supplier invoice', sector: 'Retail', input: 'Extract the supplier, date, item, quantity and amount from a sample stock invoice.', result: { document: ['SUPPLIER INVOICE', 'Mohan Foods', '12 Nov 2026', 'Kaju Katli · 8 kg', 'Amount · ₹5,600'], fields: [['Supplier', 'Mohan Foods'], ['Date', '12 Nov 2026'], ['Item', 'Kaju Katli'], ['Quantity', '8 kg'], ['Amount', '₹5,600']], caution: 'Fields wait for staff review before stock changes.' } },
      { id: 'extract-marks', title: 'Read a marks sheet', sector: 'Coaching', input: 'Pull a student name, subject and marks from a sample paper record.', result: { document: ['PRACTICE PAPER', 'Student: Riya S.', 'Subject: Mathematics', 'Score: 68 / 80', 'Paper: Unit 04'], fields: [['Student', 'Riya S.'], ['Subject', 'Mathematics'], ['Score', '68 / 80'], ['Paper', 'Unit 04']], caution: 'Teacher confirms the extracted marks before saving.' } },
    ],
  },
  {
    id: 'listen', name: 'Listen', kind: 'Speech AI', icon: 'audio',
    steps: ['Hear the recording', 'Transcribe the request', 'Prepare a task'],
    prompts: [
      { id: 'listen-clinic', title: 'Handle a clinic voicemail', sector: 'Clinic', input: 'A caller asks whether the clinic is open on Saturday and wants help booking a consultation.', result: { transcript: 'Is the clinic open on Saturday? I would like to book a consultation.', intent: 'Opening hours and appointment request', task: 'Reception to check Saturday hours and offer an available slot.', caution: 'No appointment is booked in this preview.' } },
      { id: 'listen-food', title: 'Handle a bulk-order call', sector: 'Food', input: 'A customer asks for 25 sweet boxes for a family event next Friday and wants a price.', result: { transcript: 'I need 25 sweet boxes for next Friday. Could someone tell me the price?', intent: 'Bulk order enquiry', task: 'Sales desk to confirm box options, stock, collection date and price.', caution: 'No price or order is confirmed.' } },
    ],
  },
  {
    id: 'predict', name: 'Predict', kind: 'Predictive AI', icon: 'chart',
    steps: ['Read past activity', 'Estimate demand', 'Show planning range'],
    prompts: [
      { id: 'predict-sweets', title: 'Plan tomorrow’s sweets', sector: 'Food', input: 'Estimate tomorrow’s kaju katli demand from a fictional week of daily sales.', result: { bars: [32, 45, 39, 54, 51, 63, 58], forecast: '55–70 kg', label: 'Suggested preparation range', caution: 'Illustrative forecast from sample data, not a measured accuracy claim.' } },
      { id: 'predict-rooms', title: 'Plan weekend room demand', sector: 'Hotel', input: 'Estimate weekend room demand from a fictional week of booking enquiries.', result: { bars: [24, 31, 28, 37, 45, 53, 49], forecast: '48–62 enquiries', label: 'Expected enquiry range', caution: 'A real forecast needs reliable booking history and evaluation.' } },
    ],
  },
  {
    id: 'act', name: 'Act', kind: 'Agentic AI', icon: 'workflow',
    steps: ['Understand the request', 'Check business records', 'Prepare a handoff'],
    prompts: [
      { id: 'act-course', title: 'Move a course enquiry forward', sector: 'Coaching', input: 'Is there a weekend revision batch for Class 10? What does it cost and when does it start? My child also needs help with maths.', result: { check: 'Weekend batch and ₹2,400 sample fee found. Start date and available seats need confirmation.', primary: 'A reply draft is ready with the confirmed sample details and the missing facts clearly marked.', task: 'Ask the teaching team to confirm start date, seats and maths support.', caution: 'Nothing sent or booked. Staff approval is required.' } },
      { id: 'act-stock', title: 'Move a sweet order forward', sector: 'Food', input: 'Can I collect 3 kg of kaju katli this Friday morning? Please confirm the total.', result: { check: 'Sample stock shows 2.5 kg available. Requested quantity exceeds it by 0.5 kg.', primary: 'A customer reply is drafted without confirming stock, time or total.', task: 'Ask the counter team whether the extra 0.5 kg can be prepared.', caution: 'No order was placed. Staff approval is required.' } },
    ],
  },
];
