import test from 'node:test';
import assert from 'node:assert/strict';
import { completeRun, createRun, scenarios, stages, stageOutput, stepRun } from './aiWorkflowModel.js';

test('workflow requires all steps and explicit approval before a simulated action', () => {
  let run = createRun('stock', 'openai');
  assert.throws(() => completeRun(run, true), /Finish the workflow/);
  for (let i = 0; i < stages.length; i += 1) run = stepRun(run);
  assert.equal(run.outcome, 'pending');
  assert.equal(run.visible, stages.length);
  const reviewed = completeRun(run, true);
  assert.equal(reviewed.outcome, 'approved');
  assert.equal(stepRun(reviewed), reviewed);
});

test('stock scenario flags shortfall and never promises a confirmed order', () => {
  const scenario = scenarios.find((item) => item.id === 'stock');
  assert.match(stageOutput(scenario, 'lookup'), /2\.5 kg/);
  assert.match(stageOutput(scenario, 'guard'), /0\.5 kg/);
  assert.match(stageOutput(scenario, 'draft'), /before confirming/);
  assert.match(stageOutput(scenario, 'handoff'), /staff review/);
});
