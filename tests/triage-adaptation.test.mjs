import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { routeHook } from '../payload/hooks/local-habits.mjs';

const root = path.resolve(import.meta.dirname, '..');

function route(prompt) {
  const result = routeHook({ hook_event_name: 'UserPromptSubmit', prompt });
  return result?.hookSpecificOutput.additionalContext ?? '';
}

function read(relative) {
  return fs.readFileSync(path.join(root, relative), 'utf8');
}

test('Qoder candidate triage scenarios reach their Claude procedures', () => {
  const cases = [
    ['automatic desktop update failed before download', 'development-delivery'],
    ['GitHub Actions quota restriction, inspect run attempt annotations', 'github-ci-evidence'],
    ['WebView2 login window is blank; check the host process', 'windows-project-workflow'],
    ['Electron app stuck on spinner after device sync', 'windows-project-workflow'],
    ['HID probe returned err=995, verify cancellation and worker exit', 'windows-project-workflow'],
    ['inspect the app.asar error function with the forensic helper', 'development-delivery'],
    ['MQ delivery failure before WebSocket business push', 'api-contracts'],
    ['SPA chunk load failure and a static image returning 200 HTML', 'browser-e2e'],
    ['table header wrapping and fixed-column overlap measurement with schema v3', 'browser-e2e'],
  ];

  for (const [prompt, skill] of cases) {
    assert.match(route(prompt), new RegExp(`${skill}/SKILL\\.md`), prompt);
  }
});

test('adapted skill content carries the source methods and their capability boundaries', () => {
  const github = read('payload/skills/github-ci-evidence/SKILL.md');
  assert.match(github, /run_attempt/);
  assert.match(github, /attempts\/<attempt-number>\/jobs\?per_page=100/);
  assert.match(github, /check_run_url/);
  assert.match(github, /--paginate/);
  assert.match(github, /不能隐含.*rerun|Do not dispatch, cancel, or rerun/);

  const delivery = read('payload/skills/development-delivery/SKILL.md');
  assert.match(delivery, /opaque/);
  assert.match(delivery, /ASAR/);
  assert.match(delivery, /固定列量测|schema v3/);
  assert.match(read('payload/skills/development-delivery/references/electron-asar-code-forensics.md'), /exec.*外部副作用|副作用/);

  const windows = read('payload/skills/windows-project-workflow/SKILL.md');
  assert.match(windows, /parent PID/);
  assert.match(windows, /995/);
  assert.match(windows, /不包含 Qoder 的私有 HID 探针/);

  const api = read('payload/skills/api-contracts/SKILL.md');
  assert.match(api, /隔离 broker、测试主题和合成记录/);
  assert.match(api, /协议明确规定的 echo/);

  const browser = read('payload/skills/browser-e2e/SKILL.md');
  assert.match(browser, /INCONCLUSIVE/);
  assert.match(browser, /coverage manifest/);
  assert.match(browser, /200.*HTML fallback/);
});

test('memory archive and recovery rules preserve source binding and isolation', () => {
  const memory = read('payload/skills/memory-safety/SKILL.md');
  assert.match(memory, /historical-promoted-unverified/);
  assert.match(memory, /inside one supported write transaction/);
  assert.match(memory, /cross-device recovery/i);
  assert.match(memory, /`EXDEV`/);
  assert.match(memory, /logical quarantine from secure erasure|logical quarantine/);
  assert.match(route('review memory archive import and Continuity quarantine recovery'), /memory-safety\/SKILL\.md/);
});

test('cross-host methods pin every Qoder source blob and disclose public archive verification', () => {
  const map = read('payload/skills/benign-request-triage/references/qoder-043-adaptation-map.md');
  const sourceSkills = [
    'desktop-update-push-triage',
    'diagnose-github-actions-quota',
    'diagnose-windows-webview2-blank-window',
    'electron-app-stuck-spinner-triage',
    'hid-device-protocol-probe',
    'realtime-channel-delivery-triage',
    'spa-loading-hang-triage',
    'static-asset-breakage-triage',
    'verify-ui-in-browser',
  ];
  for (const sourceSkill of sourceSkills) assert.ok(map.includes(`skills/${sourceSkill}/`), sourceSkill);
  const mappingTable = map.split('## 分诊覆盖映射\n')[1];
  assert.equal(mappingTable.split('\n').filter(line => /^\| `skills\//.test(line)).length, 8);
  assert.ok(map.includes('source version and commit: v0.4.4 / a1bc05225c4fa9f4cae557965ef7b03214330fa5'));
  assert.match(map, /^source commit: https:\/\/github\.com\/.+\/Qoder-Optimization\/tree\/a1bc05225c4fa9f4cae557965ef7b03214330fa5$/m);
  assert.ok(map.includes('locally built core artifact SHA-256: f536b527823a7ceffbe9679c476a76fdc0257f2a803fbb6e1434a21350e8f058'));
  assert.ok(map.includes('locally built core artifact bytes: 7232686'));
  assert.ok(map.includes('public asset readback verification: PENDING'));
  assert.ok(map.includes('LICENSE SHA-256: b22c4b160b3009d41a626c558dcee2e824bddc255752eb33df63c58c591c8149'));
  const hashTable = map.split('### Qoder source SHA-256\n')[1].split('\n## 分诊覆盖映射')[0];
  const hashRows = hashTable.split('\n').filter(line => /^\| `/.test(line));
  assert.equal(hashRows.length, 30);
  assert.ok(hashRows.every(line => /^\| `[^`]+` \| `[a-f0-9]{64}` \| (yes|source only) \|$/.test(line)));
  assert.equal(hashRows.filter(line => line.endsWith('| source only |')).length, 4);
  assert.equal(hashRows.filter(line => line.endsWith('| yes |')).length, 26);
  assert.ok(hashRows.some(line => line.includes('`scripts/continuity.cjs`') && line.includes('`e6a7385b0adff551ef4f0b37d40a3f7022a487548806d111dc46fdb04d4ed70c`')));
});
