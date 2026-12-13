'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const repo = path.resolve(__dirname, '..');
const script = path.join(repo, 'payload/skills/development-delivery/scripts/asar-peek.cjs');

function gitForWindowsUtilityPath() {
  if (process.platform !== 'win32') return process.env.PATH;

  const pathEntries = (process.env.PATH || '').split(path.delimiter).filter(Boolean);
  for (const entry of pathEntries) {
    if (path.basename(entry).toLowerCase() !== 'cmd' || !fs.existsSync(path.join(entry, 'git.exe'))) continue;
    const root = path.resolve(entry, '..');
    const bashDirectory = path.join(root, 'bin');
    const grepDirectory = path.join(root, 'usr', 'bin');
    if (fs.existsSync(path.join(bashDirectory, 'bash.exe')) && fs.existsSync(path.join(grepDirectory, 'grep.exe'))) {
      return [bashDirectory, grepDirectory, process.env.PATH].filter(Boolean).join(path.delimiter);
    }
  }
  return process.env.PATH;
}

test('asar-peek selftest bounds high-frequency results and removes its temporary fixture', () => {
  const result = spawnSync(process.execPath, [script, '--selftest'], {
    encoding: 'utf8',
    timeout: 60000,
    env: { ...process.env, PATH: gitForWindowsUtilityPath() },
  });

  assert.equal(result.error, undefined, result.error && result.error.message);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /PASS  high-frequency literal counts all hits while --max 1 retains one context/);
  const counts = result.stdout.match(/SELFTEST pass=(\d+) fail=0 no-run=(\d+)/);
  assert.ok(counts, result.stdout);
  assert.equal(Number(counts[1]) + Number(counts[2]), 22);
  assert.equal(Number(counts[2]), 0, result.stdout);

  const scratch = result.stdout.match(/^scratch=(.+) removed=true$/m);
  assert.ok(scratch, result.stdout);
  assert.equal(fs.existsSync(scratch[1]), false, 'selftest scratch directory should be gone');
});
