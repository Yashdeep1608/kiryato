import test from 'node:test';
import assert from 'node:assert/strict';
import { addPaper, addPlaylist, recordMarks, seedEducation, studentPerformance } from './educationModel.js';

test('a teacher paper and mark update student performance', () => {
  const start = seedEducation();
  const scheduled = addPaper(start, { title: 'Fractions paper', subject: 'Mathematics', date: '2020-01-12', maxMarks: 40 });
  const paper = scheduled.papers[0];
  const recorded = recordMarks(scheduled, { studentId: 'aarav', paperId: paper.id, score: 32 });
  const progress = studentPerformance(recorded, 'aarav');
  assert.equal(progress.results.find((result) => result.paper === 'Fractions paper').score, 32);
  assert.equal(progress.results.length, studentPerformance(start, 'aarav').results.length + 1);
  const corrected = recordMarks(recorded, { studentId: 'aarav', paperId: paper.id, score: 35 });
  assert.equal(studentPerformance(corrected, 'aarav').results.length, progress.results.length);
  assert.equal(studentPerformance(corrected, 'aarav').results.find((result) => result.paper === 'Fractions paper').score, 35);
});

test('playlist accepts a YouTube list and rejects an unrelated URL', () => {
  const start = seedEducation();
  const added = addPlaylist(start, { title: 'Algebra', subject: 'Mathematics', url: 'https://www.youtube.com/playlist?list=PLdemo123' });
  assert.equal(added.playlists.length, 1);
  assert.throws(() => addPlaylist(start, { title: 'Bad', subject: 'Mathematics', url: 'https://example.com/?list=PLdemo123' }), /YouTube/);
  assert.throws(() => recordMarks(start, { studentId: 'aarav', paperId: start.papers[0].id, score: 500 }), /maximum/);
  assert.throws(() => recordMarks(start, { studentId: 'aarav', paperId: 'p1', score: 40 }), /after the paper date/);
});
