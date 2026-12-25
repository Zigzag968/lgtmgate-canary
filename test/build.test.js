'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const { scripts } = require('../package.json');

const VALID = "'use strict';\n";
const BROKEN = 'function (';

function buildStatus(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'build-'));
  try {
    for (const [relativePath, content] of Object.entries(files)) {
      const target = path.join(dir, relativePath);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, content);
    }
    return spawnSync(scripts.build, { cwd: dir, shell: true }).status;
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test('build passes when every file under src/ is valid', () => {
  assert.equal(buildStatus({ 'src/a.js': VALID, 'src/nested/b.js': VALID }), 0);
});

test('build fails on a syntax error in a file directly under src/', () => {
  assert.notEqual(buildStatus({ 'src/a.js': VALID, 'src/z.js': BROKEN }), 0);
});

test('build fails on a syntax error in a subdirectory of src/', () => {
  assert.notEqual(buildStatus({ 'src/a.js': VALID, 'src/nested/z.js': BROKEN }), 0);
});
