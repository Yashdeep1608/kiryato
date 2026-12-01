export const subjects = ['Mathematics', 'Science', 'English'];
export const students = [
  { id: 'aarav', name: 'Aarav Sharma', group: 'Class 10 Foundation' },
  { id: 'meera', name: 'Meera Saini', group: 'Class 10 Foundation' },
];

const id = () => typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
const later = (days) => { const d = new Date(); d.setDate(d.getDate() + days); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

export function seedEducation() {
  return {
    courses: [
      { id: 'foundation', title: 'Class 10 Foundation', subject: 'Maths + Science', starts: later(14), duration: '12 weeks', mode: 'After-school batch', price: 0, description: 'Clear concepts, guided practice and regular tests.' },
      { id: 'revision', title: 'Board Revision Sprint', subject: 'All core subjects', starts: later(35), duration: '6 weeks', mode: 'Weekend batch', price: 2400, description: 'Focused revision with timed papers and feedback.' },
    ],
    playlists: [],
    materials: [
      { id: 'm1', title: 'Algebra practice sheet', subject: 'Mathematics', access: 'Free', format: 'Practice set', url: '', preview: 'Try these sample questions: solve 2x + 7 = 19; factor x² + 5x + 6; plot y = 2x + 1 for x = 0, 1 and 2.' },
      { id: 'm2', title: 'Light & reflection summary', subject: 'Science', access: 'Free', format: 'Study notes', url: '', preview: 'Quick recap: a plane mirror forms an upright, laterally inverted image. The angle of incidence equals the angle of reflection. Practise drawing a ray diagram.' },
      { id: 'm3', title: 'Board revision pack', subject: 'Mathematics', access: 'Paid', format: 'Revision pack', price: 199, url: '', preview: 'Preview topics: algebra, coordinate geometry and timed practice. The full pack and purchase flow are not part of this demo.' },
    ],
    papers: [
      { id: 'p0', title: 'Algebra practice test', subject: 'Mathematics', date: later(-2), time: '10:00', maxMarks: 50, venue: 'Centre classroom' },
      { id: 'p1', title: 'Algebra unit test', subject: 'Mathematics', date: later(4), time: '10:00', maxMarks: 50, venue: 'Centre classroom' },
      { id: 'p2', title: 'Science practice paper', subject: 'Science', date: later(11), time: '11:00', maxMarks: 80, venue: 'Centre classroom' },
    ],
    marks: [
      { id: 'r1', studentId: 'aarav', paper: 'Mathematics diagnostic', subject: 'Mathematics', date: later(-14), score: 36, maxMarks: 50 },
      { id: 'r2', studentId: 'aarav', paper: 'Science chapter quiz', subject: 'Science', date: later(-8), score: 31, maxMarks: 40 },
      { id: 'r3', studentId: 'aarav', paperId: 'p0', paper: 'Algebra practice test', subject: 'Mathematics', date: later(-2), score: 42, maxMarks: 50 },
      { id: 'r4', studentId: 'meera', paper: 'Mathematics diagnostic', subject: 'Mathematics', date: later(-14), score: 39, maxMarks: 50 },
      { id: 'r5', studentId: 'meera', paper: 'Science chapter quiz', subject: 'Science', date: later(-8), score: 34, maxMarks: 40 },
      { id: 'r6', studentId: 'meera', paperId: 'p0', paper: 'Algebra practice test', subject: 'Mathematics', date: later(-2), score: 45, maxMarks: 50 },
    ],
  };
}

export function addPlaylist(state, input) {
  const title = input.title?.trim();
  const subject = input.subject;
  const url = input.url?.trim();
  let parsed;
  try { parsed = new URL(url); } catch { throw new Error('Enter a valid YouTube playlist URL.'); }
  const host = parsed.hostname.toLowerCase();
  if (!title || !subjects.includes(subject) || !['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(host) || !parsed.searchParams.get('list')) throw new Error('Add a title, subject and valid YouTube playlist URL.');
  return { ...state, playlists: [{ id: id(), title, subject, url: parsed.toString() }, ...state.playlists] };
}

export function addCourse(state, input) {
  const title = input.title?.trim();
  if (!title || !input.starts || !input.subject?.trim()) throw new Error('Enter a course title, subject and start date.');
  const price = Number(input.price || 0);
  if (!Number.isFinite(price) || price < 0) throw new Error('Course fee must be zero or more.');
  return { ...state, courses: [{ id: id(), title, subject: input.subject.trim(), starts: input.starts, duration: input.duration?.trim() || 'To be announced', mode: input.mode?.trim() || 'New batch', description: input.description?.trim() || 'Details coming soon.', price }, ...state.courses] };
}

export function addMaterial(state, input) {
  const title = input.title?.trim();
  if (!title || !subjects.includes(input.subject) || !['Free', 'Paid'].includes(input.access)) throw new Error('Enter a title, subject and access type.');
  const price = input.access === 'Paid' ? Number(input.price) : 0;
  if (!Number.isFinite(price) || price < 0 || (input.access === 'Paid' && price === 0)) throw new Error('Enter a positive price for paid material.');
  const url = input.url?.trim() || '';
  if (url && !/^https:\/\//i.test(url)) throw new Error('Material links must start with https://.');
  return { ...state, materials: [{ id: id(), title, subject: input.subject, access: input.access, format: input.format?.trim() || 'Study material', price, url }, ...state.materials] };
}

export function addPaper(state, input) {
  const title = input.title?.trim();
  const maxMarks = Number(input.maxMarks);
  if (!title || !subjects.includes(input.subject) || !input.date || !Number.isFinite(maxMarks) || maxMarks <= 0) throw new Error('Enter the paper, subject, date and positive maximum marks.');
  return { ...state, papers: [{ id: id(), title, subject: input.subject, date: input.date, time: input.time || '10:00', venue: input.venue?.trim() || 'Centre classroom', maxMarks }, ...state.papers] };
}

export function recordMarks(state, input) {
  const score = Number(input.score);
  const paper = state.papers.find((item) => item.id === input.paperId);
  if (!students.some((student) => student.id === input.studentId) || !paper || !Number.isFinite(score) || score < 0 || score > paper.maxMarks) throw new Error('Choose a student and paper, then enter marks within the paper maximum.');
  if (paper.date > later(0)) throw new Error('Marks can be recorded after the paper date.');
  const marks = state.marks.filter((entry) => !(entry.studentId === input.studentId && entry.paperId === paper.id));
  return { ...state, marks: [{ id: id(), studentId: input.studentId, paperId: paper.id, paper: paper.title, subject: paper.subject, date: paper.date, score, maxMarks: paper.maxMarks }, ...marks] };
}

export function studentPerformance(state, studentId) {
  const results = state.marks.filter((entry) => entry.studentId === studentId).sort((a, b) => a.date.localeCompare(b.date));
  const average = results.length ? Math.round(results.reduce((sum, entry) => sum + entry.score / entry.maxMarks * 100, 0) / results.length) : 0;
  const bySubject = subjects.map((subject) => { const scores = results.filter((entry) => entry.subject === subject); return { subject, count: scores.length, average: scores.length ? Math.round(scores.reduce((sum, entry) => sum + entry.score / entry.maxMarks * 100, 0) / scores.length) : 0 }; });
  return { results, average, bySubject, latest: results.at(-1) || null };
}
