import assert from 'node:assert/strict';
import test from 'node:test';

import { createAgentSession } from '../../resources/js/lib/agent-session.ts';

const models = [
  { id: 'auto', name: 'Auto' },
  { id: 'gpt-5', name: 'GPT-5' },
];
const apps = [
  { id: 'gmail', name: 'Gmail', Logo: () => null },
  { id: 'slack', name: 'Slack', Logo: () => null },
];

function session(overrides = {}) {
  const calls = {
    send: [],
    model: [],
    attach: [],
    approval: [],
    folder: [],
    apps: [],
  };
  const value = createAgentSession({
    models,
    folders: ['Hiring'],
    apps,
    connectedApps: ['gmail'],
    dictation: 'hello there world',
    onSend: (message, details) => calls.send.push({ message, details }),
    onModelChange: (model) => calls.model.push(model.id),
    onAttach: (id) => calls.attach.push(id),
    onApprovalChange: (mode) => calls.approval.push(mode),
    onFolderChange: (folder) => calls.folder.push(folder),
    onAppsChange: (connected) => calls.apps.push(connected),
    ...overrides,
  });
  return { value, calls };
}

test('send trims, reports model, clears message, and ignores blank input', () => {
  const { value, calls } = session();
  assert.equal(value.send(), false);
  value.setMessage('  hello  ');
  assert.equal(value.send(), true);
  assert.deepEqual(calls.send, [
    { message: 'hello', details: { model: 'auto' } },
  ]);
  assert.equal(value.getSnapshot().message, '');
  assert.equal(value.canSend(), false);
});

test('send can submit an empty message when attachments are present', () => {
  const { value, calls } = session();
  assert.equal(value.canSend(), false);
  assert.equal(value.canSend(true), true);
  assert.equal(value.send(true), true);
  assert.deepEqual(calls.send, [{ message: '', details: { model: 'auto' } }]);
  assert.equal(value.getSnapshot().announcement, 'Message sent.');
});

test('folder, approval, model, app, and plan transitions update state and callbacks', () => {
  const { value, calls } = session();
  value.selectFolder('Hiring');
  assert.equal(value.getSnapshot().selectedFolder, 'Hiring');
  value.selectFolder('Hiring');
  assert.equal(value.getSnapshot().selectedFolder, null);
  assert.deepEqual(calls.folder, ['Hiring', null]);

  value.selectApproval('full');
  assert.equal(value.getSnapshot().approvalMode, 'full');
  assert.equal(value.getSnapshot().approvalChanged, true);
  value.selectModel(models[1]);
  assert.equal(value.getSnapshot().model.id, 'gpt-5');
  assert.equal(value.getSnapshot().modelChanged, true);
  assert.deepEqual(calls.approval, ['full']);
  assert.deepEqual(calls.model, ['gpt-5']);

  value.toggleApp('slack');
  value.toggleApp('gmail');
  assert.deepEqual(value.getSnapshot().connectedApps, ['slack']);
  assert.deepEqual(calls.apps, [['gmail', 'slack'], ['slack']]);

  value.pickAdd('plan');
  assert.equal(value.getSnapshot().planMode, true);
  value.pickAdd('plan');
  assert.equal(value.getSnapshot().planMode, false);
  assert.deepEqual(calls.attach, ['plan', 'plan']);
});

test('recording reveals dictation words and either appends or discards', () => {
  const { value } = session();
  value.startRecording();
  value.revealRecording(2);
  assert.equal(value.getSnapshot().heard, 'hello there');
  value.revealRecording(99);
  value.finishRecording(true);
  assert.equal(value.getSnapshot().recording, false);
  assert.equal(value.getSnapshot().message, 'hello there world');
  assert.equal(value.getSnapshot().heard, '');

  value.setMessage('keep');
  value.startRecording();
  value.finishRecording(false);
  assert.equal(value.getSnapshot().message, 'keep');
  assert.equal(value.getSnapshot().recording, false);
});

test('new session starts from its configured initial state', () => {
  const first = session();
  first.value.setMessage('draft');
  first.value.selectApproval('full');
  const second = session();
  assert.equal(second.value.getSnapshot().message, '');
  assert.equal(second.value.getSnapshot().approvalMode, 'ask');
  assert.equal(second.value.getSnapshot().selectedFolder, null);
  assert.deepEqual(second.value.getSnapshot().connectedApps, ['gmail']);
});
