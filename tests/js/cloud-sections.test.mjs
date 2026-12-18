import assert from 'node:assert/strict';
import test from 'node:test';

import {
  CLOUD_CONTENTS,
  CLOUD_SECTIONS,
  cloudSection,
} from '../../resources/js/pages/cloud/sections.ts';

test('registry has unique sequential order and matching anchor hrefs', () => {
  assert.deepEqual(
    CLOUD_SECTIONS.map((section) => section.order),
    CLOUD_SECTIONS.map((_, index) => index + 1),
  );
  assert.equal(new Set(CLOUD_SECTIONS.map((section) => section.id)).size, 9);
  assert.equal(new Set(CLOUD_SECTIONS.map((section) => section.href)).size, 9);
  for (const section of CLOUD_SECTIONS) {
    assert.equal(section.href, `#${section.id}`);
    assert.equal(cloudSection(section.id), section);
  }
});

test('table of contents only lists sections marked as contents', () => {
  assert.deepEqual(
    CLOUD_CONTENTS.map((section) => section.id),
    ['frameworks', 'deploy', 'run', 'scale'],
  );
  assert.equal(CLOUD_CONTENTS.length, 4);
});

test('unknown section ids throw', () => {
  assert.throws(() => cloudSection('missing'), /Unknown cloud section/);
});
