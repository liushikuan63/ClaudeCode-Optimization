import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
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

  const checklist = read('payload/skills/browser-e2e/references/table-layout-checklist.md');
  assert.match(checklist, /element\.querySelector\('\.el-table__body-wrapper \.el-scrollbar__wrap'\)\s*\|\|\s*element\.querySelector\('\.el-table__body-wrapper'\)/);
  assert.match(checklist, /range <= 0/);
  assert.match(checklist, /range !== scrollRange\(\)/);
  assert.match(checklist, /Math\.min\(2, range \/ 3\)/);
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
  assert.ok(map.includes('source version and commit: v0.4.4 / f7c15213249753077a5277c25f992855f1596727'));
  assert.match(map, /^source commit: https:\/\/github\.com\/liushikuan63\/Qoder-Optimization\/tree\/f7c15213249753077a5277c25f992855f1596727$/m);
  assert.ok(map.includes('locally built core artifact SHA-256: 323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09'));
  assert.ok(map.includes('locally built core artifact bytes: 7247385'));
  assert.ok(map.includes('public download URL: https://github.com/liushikuan63/Qoder-Optimization/releases/download/v0.4.4/Qoder-Optimization-0.4.4.zip'));
  assert.ok(map.includes('public release page: https://github.com/liushikuan63/Qoder-Optimization/releases/tag/v0.4.4'));
  assert.ok(map.includes('public asset readback verification: VERIFIED'));
  assert.ok(map.includes('public asset verifiedAt: 2026-12-14T17:06:04Z'));
  assert.ok(map.includes('public asset verified SHA-256: 323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09'));
  assert.ok(map.includes('public asset verification scope: core ZIP only'));
  assert.ok(map.includes('auxiliary assets verification: UNVERIFIED (CDN returned HTTP 502)'));
  assert.match(map, /### releaseVerification\n\n```json[\s\S]*"status": "verified"[\s\S]*"verifiedAt": "2026-12-14T17:06:04Z"[\s\S]*"scope": "core ZIP only"/);
  assert.ok(map.includes('LICENSE SHA-256: b22c4b160b3009d41a626c558dcee2e824bddc255752eb33df63c58c591c8149'));
  const hashTable = map.split('### Qoder source SHA-256\n')[1].split('\n## 分诊覆盖映射')[0];
  const hashRows = hashTable.split('\n').filter(line => /^\| `/.test(line));
  assert.equal(hashRows.length, 30);
  assert.ok(hashRows.every(line => /^\| `[^`]+` \| `[a-f0-9]{64}` \| (?:`[a-f0-9]{64}`|source only) \|$/.test(line)));
  assert.equal(hashRows.filter(line => line.endsWith('| source only |')).length, 4);
  assert.equal(hashRows.filter(line => /\| `[a-f0-9]{64}` \|$/.test(line)).length, 26);
  // Bind every path to both digests, including the three PowerShell files whose ZIP bytes differ.
  const pinnedRows = createHash('sha256').update(hashRows.join('\n')).digest('hex');
  assert.equal(pinnedRows, '5ecd52aa3b8a2eb3ee50c842eff452bed36f6530c91f333b904809c952fc2334');
});
