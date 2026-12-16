import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import {
  CLOUD_CONTENTS,
  CLOUD_SECTIONS,
  cloudSection,
} from '../../resources/js/pages/cloud/sections.ts';

const dir = new URL('../../resources/js/pages/cloud/', import.meta.url);
const source = (name) => readFileSync(new URL(name, dir), 'utf8');

const sectionFiles = {
  frameworks: 'FrameworksSection.tsx',
  deploy: 'DeploySection.tsx',
  run: 'RunSection.tsx',
  scale: 'ScaleSection.tsx',
  'private-cloud': 'PrivateCloudSection.tsx',
  pricing: 'PricingSection.tsx',
  customers: 'CustomersSection.tsx',
  faq: 'FaqSection.tsx',
  'get-started': 'GetStartedSection.tsx',
};

test('registry has unique sequential order and matching anchor hrefs', () => {
  assert.deepEqual(
    CLOUD_SECTIONS.map((section) => section.order),
    CLOUD_SECTIONS.map((_, index) => index + 1),
  );
  assert.equal(new Set(CLOUD_SECTIONS.map((section) => section.id)).size, 9);
  for (const section of CLOUD_SECTIONS) {
    assert.equal(section.href, `#${section.id}`);
    assert.equal(cloudSection(section.id), section);
  }
  assert.deepEqual(
    CLOUD_CONTENTS.map((section) => section.id),
    ['frameworks', 'deploy', 'run', 'scale'],
  );
});

test('landing, contents, header, and section modules consume the registry', () => {
  const landing = source('CloudLanding.tsx');
  assert.match(landing, /CLOUD_CONTENTS\.map/);
  assert.match(landing, /CLOUD_SECTIONS\.filter/);

  const contents = source('OnThisPage.tsx');
  assert.match(contents, /CLOUD_CONTENTS\.map/);
  assert.doesNotMatch(contents, /href="#/);

  const header = source('Header.tsx');
  for (const id of ['deploy', 'run', 'scale']) {
    assert.match(header, new RegExp(`cloudSection\\('${id}'\\)\\.title`));
  }

  for (const [id, file] of Object.entries(sectionFiles)) {
    const section = source(file);
    assert.match(section, new RegExp(`cloudSection\\('${id}'\\)`));
    assert.match(section, /id=\{section\.id\}/);
    assert.match(section, /aria-labelledby=\{`\$\{section\.id\}-title`\}/);
  }
});
