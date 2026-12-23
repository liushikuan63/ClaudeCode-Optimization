import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import test from 'node:test';
import { applyInstall, planInstall } from '../scripts/install.mjs';
import { ASSET_MANIFEST_FILES, buildAssetManifests, KIT_ROOT, PACKAGE_FILES, PAYLOAD_FILES, RECOVERY_FILES, assertNoLinks, digest, inside, validateKit } from '../scripts/kit.mjs';

const cli = path.join(KIT_ROOT, 'scripts/install.mjs');
function fixture(t) {
  const base = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'cc-workflow-kit-test-'));
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  return { base, root: path.join(base, "配置 root $ & ' [test]") };
}
function seed(root, name, value) {
  const file = path.join(root, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, typeof value === 'string' || Buffer.isBuffer(value) ? value : JSON.stringify(value));
  return file;
}
function snapshot(root) {
  if (!fs.existsSync(root)) return null;
  const result = [];
  const scan = (directory, prefix = '') => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const name = `${prefix}${entry.name}`;
      const full = path.join(directory, entry.name);
      if (entry.isSymbolicLink()) result.push([name, 'link', fs.readlinkSync(full)]);
      else if (entry.isDirectory()) { result.push([name, 'directory']); scan(full, `${name}/`); }
      else result.push([name, digest(fs.readFileSync(full))]);
    }
  };
  scan(root);
  return result;
}
const existing = () => ({
  enableWorkflows: true, outputStyle: 'ExistingStyle', model: 'existing-model',
  permissions: { deny: ['Bash(private-task)'] }, mcpServers: { existing: { command: 'existing-tool' } },
  hooks: {
    SessionStart: [{ hooks: [{ type: 'command', command: 'existing-recovery', timeout: 15 }] }],
    UserPromptSubmit: [{ hooks: [{ type: 'command', command: 'existing-prompt-hook', args: ['--existing'] }] }],
  },
});
const installedSettings = root => JSON.parse(fs.readFileSync(path.join(root, 'settings.json'), 'utf8'));
const configuredHook = root => installedSettings(root).hooks.UserPromptSubmit.flatMap(group => group.hooks)
  .find(hook => hook.args?.[0] === path.join(root, 'hooks/local-habits.mjs'));
const configuredMemoryHook = (root, event, mode) => installedSettings(root).hooks[event].flatMap(group => group.hooks)
  .find(hook => hook.args?.[0] === path.join(root, 'hooks/memory-safety.mjs') && hook.args?.[1] === mode);

function copyKit(target) {
  for (const name of PACKAGE_FILES) {
    const to = path.join(target, name);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(path.join(KIT_ROOT, name), to);
  }
}

test('package allowlist, frontmatter, routes and local references validate', () => {
  assert.deepEqual(validateKit().summary, { packageFiles: 68, skills: 23, skillMarkdownFiles: 33, localReferences: 25 });
});

test('asset manifests enumerate hashed install and repository assets', () => {
  const { catalog, skillsManifest } = buildAssetManifests();
  assert.equal(catalog.counts.managedFiles, 66);
  assert.equal(catalog.counts.skills, 23);
  assert.equal(catalog.counts.references, 10);
  assert.equal(catalog.counts.optional, 3);
  assert.equal(catalog.counts.tests, 8);
  assert.deepEqual(catalog.entries.map(entry => entry.path), PACKAGE_FILES.filter(name => !ASSET_MANIFEST_FILES.includes(name)));
  assert.ok(catalog.entries.every(entry => Number.isInteger(entry.bytes) && /^[a-f0-9]{64}$/.test(entry.sha256)));
  for (const name of ['.gitignore', '.gitattributes']) {
    assert.equal(catalog.entries.find(entry => entry.path === name).install, 'repository-only');
  }
  assert.equal(skillsManifest.skills.length, 23);
  assert.ok(skillsManifest.skills.every(skill => skill.tier === 'on-demand' && skill.install === 'copy-skill'));
  assert.deepEqual(skillsManifest.skills.find(skill => skill.name === 'capability-maintenance').files, [
    'payload/skills/capability-maintenance/SKILL.md',
    'payload/skills/capability-maintenance/scripts/compare-probes.cjs',
    'payload/skills/capability-maintenance/scripts/harness-evolve.cjs',
  ]);
  assert.deepEqual(skillsManifest.skills.find(skill => skill.name === 'development-delivery').files, [
    'payload/skills/development-delivery/SKILL.md',
    'payload/skills/development-delivery/references/electron-asar-code-forensics.md',
    'payload/skills/development-delivery/references/upgrade-and-release-evidence.md',
    'payload/skills/development-delivery/scripts/asar-peek.cjs',
  ]);
  assert.deepEqual(skillsManifest.skills.find(skill => skill.name === 'browser-e2e').files, [
    'payload/skills/browser-e2e/SKILL.md',
    'payload/skills/browser-e2e/references/affected-routes-and-viewports.md',
    'payload/skills/browser-e2e/references/motion-and-theme.md',
    'payload/skills/browser-e2e/references/spa-startup-triage.md',
    'payload/skills/browser-e2e/references/table-layout-checklist.md',
    'payload/skills/browser-e2e/scripts/assert-column-align.cjs',
    'payload/skills/browser-e2e/scripts/assert-no-wrap.cjs',
    'payload/skills/browser-e2e/scripts/measurement-contract.cjs',
  ]);
  assert.deepEqual(skillsManifest.skills.find(skill => skill.name === 'visual-parity').files, [
    'payload/skills/visual-parity/SKILL.md',
  ]);
  assert.deepEqual(skillsManifest.skills.find(skill => skill.name === 'verify-before-claim').files, [
    'payload/skills/verify-before-claim/SKILL.md',
    'payload/skills/verify-before-claim/references/repair-contract.md',
  ]);
  assert.deepEqual(skillsManifest.skills.find(skill => skill.name === 'benign-request-triage').files, [
    'payload/skills/benign-request-triage/SKILL.md',
    'payload/skills/benign-request-triage/references/examples.md',
    'payload/skills/benign-request-triage/references/qoder-043-adaptation-map.md',
    'payload/skills/benign-request-triage/references/research-notes.md',
  ]);
});

test('the sharing package and installed triage references carry the upstream license and source', t => {
  const { root } = fixture(t);
  const notice = 'notices/LICENSE-qoder-benign-request-triage.txt';
  const license = fs.readFileSync(path.join(KIT_ROOT, notice));
  const { catalog } = buildAssetManifests();
  assert.equal(catalog.entries.find(entry => entry.path === notice)?.sha256, digest(license));
  assert.match(license.toString('utf8'), /MIT License\n\nCopyright \(c\) 2026 liushikuan63/);
  assert.match(license.toString('utf8'), /copyright notice and this permission notice shall be included/);
  applyInstall(planInstall({ configDir: root }));
  const upstream = 'https://github.com/liushikuan63/Qoder-Optimization/';
  for (const [relative, source] of [
    ['skills/benign-request-triage/references/research-notes.md', 'benign-request-triage'],
    ['skills/verify-before-claim/references/repair-contract.md', 'repair-contract'],
  ]) {
    const reference = fs.readFileSync(path.join(root, relative), 'utf8');
    assert.ok(reference.includes(license.toString('utf8').trimEnd()), relative);
    assert.ok(reference.includes(upstream) && reference.includes(`/skills/${source}`), relative);
  }
  const triageResearch = fs.readFileSync(path.join(root, 'skills/benign-request-triage/references/research-notes.md'), 'utf8');
  assert.ok(triageResearch.includes(`${upstream}blob/e01e633f481d37d1da8fe5011017ec417172ebf9/skills/benign-request-triage/SKILL.md`));
});

test('a share missing its upstream license fails validation', t => {
  const { root } = fixture(t);
  copyKit(root);
  fs.unlinkSync(path.join(root, 'notices/LICENSE-qoder-benign-request-triage.txt'));
  assert.throws(() => validateKit(root), /Package allowlist mismatch; missing: notices\/LICENSE-qoder-benign-request-triage\.txt;/);
});

test('missing upgrade and release evidence reference is rejected', t => {
  const { root } = fixture(t);
  copyKit(root);
  fs.unlinkSync(path.join(root, 'payload/skills/development-delivery/references/upgrade-and-release-evidence.md'));
  assert.throws(() => validateKit(root), /Package allowlist mismatch; missing: payload\/skills\/development-delivery\/references\/upgrade-and-release-evidence\.md;/);
});

test('stale generated catalog is rejected', t => {
  const { root } = fixture(t);
  copyKit(root);
  const file = path.join(root, 'catalog.json');
  const catalog = JSON.parse(fs.readFileSync(file, 'utf8'));
  catalog.package.version = '0.0.0';
  fs.writeFileSync(file, JSON.stringify(catalog, null, 2));
  assert.throws(() => validateKit(root), { message: 'Stale asset manifest: catalog.json' });
});

test('preview performs zero writes, including for a missing configuration root', t => {
  const { root } = fixture(t);
  const plan = planInstall({ configDir: root });
  assert.equal(plan.changes.length, PAYLOAD_FILES.length + 1);
  assert.deepEqual(plan.preservedSkills, []);
  assert.equal(fs.existsSync(root), false);
  const output = JSON.parse(execFileSync(process.execPath, [cli, '--config-dir', root], { encoding: 'utf8', windowsHide: true }));
  assert.equal(output.applied, false);
  assert.deepEqual(output.preserved, []);
  assert.equal(fs.existsSync(root), false);
});

test('repeated preserve-skill options leave existing skill directories intact and install the remaining payload and hook', t => {
  const { root } = fixture(t);
  const preserved = ['request-recovery', 'development-delivery'];
  const customFiles = [
    ['skills/request-recovery/SKILL.md', '# Local request recovery\n'],
    ['skills/request-recovery/local-notes.md', 'Keep this local file.\n'],
    ['skills/development-delivery/SKILL.md', '# Local delivery skill\n'],
    ['skills/development-delivery/references/upgrade-and-release-evidence.md', '# Local release reference\n'],
  ];
  for (const [relative, content] of customFiles) seed(root, relative, content);

  const result = spawnSync(process.execPath, [
    cli, '--config-dir', root,
    '--preserve-skill', 'request-recovery',
    '--preserve-skill', 'development-delivery',
    '--with-recovery',
    '--apply',
  ], { encoding: 'utf8', windowsHide: true });

  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.applied, true);
  assert.deepEqual(report.preserved, preserved.map(name => ({
    path: `skills/${name}`,
    action: 'preserved-existing-skill-directory',
  })));
  for (const [relative, content] of customFiles) {
    assert.equal(fs.readFileSync(path.join(root, relative), 'utf8'), content);
    assert.equal(report.written.includes(relative), false);
  }
  for (const relative of PAYLOAD_FILES) {
    const wasPreserved = preserved.some(name => relative.startsWith(`skills/${name}/`));
    if (wasPreserved) continue;
    assert.ok(fs.readFileSync(path.join(root, relative)).equals(fs.readFileSync(path.join(KIT_ROOT, 'payload', relative))));
  }
  for (const relative of RECOVERY_FILES) {
    assert.ok(report.written.includes(relative));
    assert.ok(fs.readFileSync(path.join(root, relative)).equals(fs.readFileSync(path.join(KIT_ROOT, 'payload', relative))));
  }
  assert.equal(report.written.length, PAYLOAD_FILES.filter(relative => !preserved.some(name => relative.startsWith(`skills/${name}/`))).length + RECOVERY_FILES.length + 1);
  assert.equal(configuredHook(root).command, process.execPath);
});

test('preserve-skill rejects missing and non-directory targets before any write', t => {
  const { base } = fixture(t);
  const missingRoot = path.join(base, 'missing-skill-config');
  const missingBefore = snapshot(missingRoot);
  assert.throws(() => planInstall({ configDir: missingRoot, preserveSkills: ['request-recovery'] }), /Cannot preserve missing skill directory: request-recovery/);
  const missingResult = spawnSync(process.execPath, [cli, '--config-dir', missingRoot, '--preserve-skill', 'request-recovery', '--apply'], {
    encoding: 'utf8', windowsHide: true,
  });
  assert.equal(missingResult.status, 1);
  assert.match(JSON.parse(missingResult.stderr).error, /Cannot preserve missing skill directory: request-recovery/);
  assert.deepEqual(snapshot(missingRoot), missingBefore);

  const fileRoot = path.join(base, 'file-instead-of-skill-directory');
  seed(fileRoot, 'skills/request-recovery', 'local file\n');
  const fileBefore = snapshot(fileRoot);
  assert.throws(() => planInstall({ configDir: fileRoot, preserveSkills: ['request-recovery'] }), /target is not a directory: request-recovery/);
  assert.deepEqual(snapshot(fileRoot), fileBefore);
  assert.throws(() => planInstall({ configDir: fileRoot, preserveSkills: ['unknown-skill'] }), /Unknown skill for --preserve-skill/);
  assert.deepEqual(snapshot(fileRoot), fileBefore);
});

test('replace does not override an explicitly preserved skill directory', t => {
  const { root } = fixture(t);
  const customSkill = seed(root, 'skills/request-recovery/SKILL.md', '# Keep the local skill\n');
  const hookBefore = Buffer.from('custom hook to replace explicitly\n');
  seed(root, 'hooks/local-habits.mjs', hookBefore);
  const report = applyInstall(planInstall({ configDir: root, preserveSkills: ['request-recovery'], replace: true }));
  assert.equal(fs.readFileSync(customSkill, 'utf8'), '# Keep the local skill\n');
  assert.equal(report.preserved[0].path, 'skills/request-recovery');
  assert.ok(fs.readFileSync(path.join(root, 'backups', path.basename(report.backupDir), 'hooks/local-habits.mjs')).equals(hookBefore));
  assert.ok(fs.readFileSync(path.join(root, 'hooks/local-habits.mjs')).equals(fs.readFileSync(path.join(KIT_ROOT, 'payload/hooks/local-habits.mjs'))));
});

test('preserve-file keeps a customized hook byte-for-byte while the remaining payload installs', t => {
  const { root } = fixture(t);
  const preservedSkills = ['request-recovery', 'development-delivery'];
  const skillFiles = [
    ['skills/request-recovery/SKILL.md', '# Local request recovery\n'],
    ['skills/development-delivery/SKILL.md', '# Local delivery skill\n'],
    ['skills/development-delivery/references/upgrade-and-release-evidence.md', '# Local release guidance\n'],
  ];
  for (const [relative, content] of skillFiles) seed(root, relative, content);

  const hookPath = path.join(root, 'hooks/local-habits.mjs');
  const hookBefore = Buffer.concat([
    fs.readFileSync(path.join(KIT_ROOT, 'payload/hooks/local-habits.mjs')),
    Buffer.from('\n// Local authorization wording is intentionally retained.\n'),
  ]);
  seed(root, 'hooks/local-habits.mjs', hookBefore);

  const settings = {
    enableWorkflows: true,
    hooks: {
      SessionStart: [{ hooks: [{ type: 'command', command: 'existing-session-hook', timeout: 15 }] }],
      UserPromptSubmit: [
        { hooks: [{ type: 'command', command: process.execPath, args: [hookPath], timeout: 3 }] },
        { hooks: [{ type: 'command', command: 'existing-prompt-hook', args: ['--existing'] }] },
      ],
    },
  };
  const settingsBefore = Buffer.from(`${JSON.stringify(settings, null, 2)}\n`);
  seed(root, 'settings.json', settingsBefore);

  const result = spawnSync(process.execPath, [
    cli, '--config-dir', root,
    '--preserve-skill', preservedSkills[0],
    '--preserve-skill', preservedSkills[1],
    '--preserve-file', 'hooks/local-habits.mjs',
    '--preserve-file', 'hooks/local-habits.mjs',
    '--replace', '--apply',
  ], { encoding: 'utf8', windowsHide: true });

  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.applied, true);
  assert.deepEqual(report.preserved, [
    ...preservedSkills.map(name => ({ path: `skills/${name}`, action: 'preserved-existing-skill-directory' })),
    { path: 'hooks/local-habits.mjs', action: 'preserved-existing-file' },
  ]);
  for (const [relative, content] of skillFiles) {
    assert.equal(fs.readFileSync(path.join(root, relative), 'utf8'), content);
    assert.equal(report.written.includes(relative), false);
  }
  assert.ok(fs.readFileSync(hookPath).equals(hookBefore));
  assert.equal(report.written.includes('hooks/local-habits.mjs'), false);
  const expectedSettings = structuredClone(settings);
  const memoryScript = path.join(root, 'hooks/memory-safety.mjs');
  expectedSettings.hooks.SessionStart.push({
    hooks: [{ type: 'command', command: process.execPath, args: [memoryScript, 'session-start'], timeout: 3 }],
  });
  expectedSettings.hooks.PreToolUse = [{
    matcher: 'Write|Edit|Bash|PowerShell|NotebookEdit|mcp__.*',
    hooks: [{ type: 'command', command: process.execPath, args: [memoryScript, 'pre-tool-use'], timeout: 3, onFailure: 'block' }],
  }];
  expectedSettings.hooks.PostToolUse = [{
    matcher: 'Read|mcp__.*',
    hooks: [{ type: 'command', command: process.execPath, args: [memoryScript, 'post-tool-use'], timeout: 3 }],
  }];
  assert.deepEqual(installedSettings(root), expectedSettings);
  assert.equal(report.written.includes('settings.json'), true);
  assert.ok(fs.readFileSync(path.join(report.backupDir, 'settings.json')).equals(settingsBefore));
  for (const relative of PAYLOAD_FILES) {
    const preservedSkill = preservedSkills.some(name => relative.startsWith(`skills/${name}/`));
    if (preservedSkill || relative === 'hooks/local-habits.mjs') continue;
    assert.ok(fs.readFileSync(path.join(root, relative)).equals(fs.readFileSync(path.join(KIT_ROOT, 'payload', relative))));
  }

  const configured = configuredHook(root);
  const output = execFileSync(configured.command, configured.args, {
    input: JSON.stringify({ hook_event_name: 'UserPromptSubmit', prompt: '验证 hooks 是否真的生效' }),
    encoding: 'utf8', timeout: 3000, windowsHide: true,
  });
  assert.match(JSON.parse(output).hookSpecificOutput.additionalContext, /verify-before-claim\/SKILL\.md/);
});

test('preserve-file rejects unsafe, unknown, missing, and non-file targets before writes', t => {
  const { base } = fixture(t);
  const missingRoot = path.join(base, 'missing-hook-config');
  const missingBefore = snapshot(missingRoot);
  assert.throws(() => planInstall({ configDir: missingRoot, preserveFiles: ['hooks/local-habits.mjs'] }), /Cannot preserve missing package file: hooks\/local-habits\.mjs/);
  const missingResult = spawnSync(process.execPath, [cli, '--config-dir', missingRoot, '--preserve-file', 'hooks/local-habits.mjs', '--apply'], {
    encoding: 'utf8', windowsHide: true,
  });
  assert.equal(missingResult.status, 1);
  assert.match(JSON.parse(missingResult.stderr).error, /Cannot preserve missing package file/);
  assert.deepEqual(snapshot(missingRoot), missingBefore);

  const invalidRoot = path.join(base, 'invalid-preserved-file');
  seed(invalidRoot, 'hooks/local-habits.mjs', 'keep this file\n');
  const invalidBefore = snapshot(invalidRoot);
  for (const relative of ['../escape', 'hooks\\local-habits.mjs', 'settings.json']) {
    assert.throws(() => planInstall({ configDir: invalidRoot, preserveFiles: [relative] }), /Unknown or unsafe file for --preserve-file/);
    assert.deepEqual(snapshot(invalidRoot), invalidBefore);
  }

  const directoryRoot = path.join(base, 'directory-instead-of-preserved-file');
  fs.mkdirSync(path.join(directoryRoot, 'hooks/local-habits.mjs'), { recursive: true });
  const directoryBefore = snapshot(directoryRoot);
  assert.throws(() => planInstall({ configDir: directoryRoot, preserveFiles: ['hooks/local-habits.mjs'] }), /target is not a regular file/);
  assert.deepEqual(snapshot(directoryRoot), directoryBefore);

  const linkedRoot = path.join(base, 'linked-preserved-file');
  const outsideFile = seed(base, 'outside-hook.mjs', 'outside target stays unchanged\n');
  const linkedTarget = path.join(linkedRoot, 'hooks/local-habits.mjs');
  fs.mkdirSync(path.dirname(linkedTarget), { recursive: true });
  fs.symlinkSync(outsideFile, linkedTarget, process.platform === 'win32' ? 'file' : undefined);
  const outsideBefore = fs.readFileSync(outsideFile);
  assert.throws(() => planInstall({ configDir: linkedRoot, preserveFiles: ['hooks/local-habits.mjs'] }), /Linked path refused/);
  assert.ok(fs.readFileSync(outsideFile).equals(outsideBefore));
});

test('request recovery is opt-in, inert, and copies only runtime documentation', t => {
  const { base } = fixture(t);
  const defaultRoot = path.join(base, 'default-config');
  applyInstall(planInstall({ configDir: defaultRoot }));
  assert.equal(fs.existsSync(path.join(defaultRoot, RECOVERY_FILES[0])), false);
  assert.ok(configuredMemoryHook(defaultRoot, 'SessionStart', 'session-start'));

  const recoveryRoot = path.join(base, 'recovery-config');
  const preview = spawnSync(process.execPath, [cli, '--config-dir', recoveryRoot, '--with-recovery'], {
    encoding: 'utf8', windowsHide: true,
  });
  assert.equal(preview.status, 0, preview.stderr);
  assert.ok(JSON.parse(preview.stdout).changes.some(entry => entry.path === RECOVERY_FILES[0]));
  assert.equal(fs.existsSync(recoveryRoot), false);

  const plan = planInstall({ configDir: recoveryRoot, withRecovery: true });
  assert.equal(plan.changes.length, PAYLOAD_FILES.length + RECOVERY_FILES.length + 1);
  const report = applyInstall(plan);
  for (const name of RECOVERY_FILES) {
    assert.ok(report.written.includes(name));
    assert.ok(fs.readFileSync(path.join(recoveryRoot, name)).equals(fs.readFileSync(path.join(KIT_ROOT, 'payload', name))));
  }
  assert.equal(fs.existsSync(path.join(recoveryRoot, 'extensions/request-recovery/gateway.test.mjs')), false);
  assert.ok(configuredMemoryHook(recoveryRoot, 'SessionStart', 'session-start'));
});

test('fresh install runs the exact generated argv in a Chinese, spaced, shell-special path', t => {
  const { root } = fixture(t);
  const report = applyInstall(planInstall({ configDir: root }));
  assert.equal(report.applied, true);
  assert.equal(report.backupDir, null);
  assert.equal(report.written.length, PAYLOAD_FILES.length + 1);
  assert.equal(fs.existsSync(path.join(root, 'CLAUDE.md')), false);
  assert.equal(fs.existsSync(path.join(root, 'hooks/local-habits.test.mjs')), false);
  for (const name of PAYLOAD_FILES) assert.ok(fs.readFileSync(path.join(root, name)).equals(fs.readFileSync(path.join(KIT_ROOT, 'payload', name))));
  const hook = configuredHook(root);
  assert.equal(hook.command, process.execPath);
  assert.equal(hook.timeout, 3);
  const output = execFileSync(hook.command, hook.args, {
    input: JSON.stringify({ hook_event_name: 'UserPromptSubmit', prompt: 'API 幂等核验 PRIVATE_SENTINEL' }),
    encoding: 'utf8', timeout: 3000, windowsHide: true,
  });
  const parsed = JSON.parse(output);
  assert.equal(parsed.hookSpecificOutput.hookEventName, 'UserPromptSubmit');
  assert.ok(parsed.hookSpecificOutput.additionalContext.includes(path.join(root, 'skills/api-contracts/SKILL.md').replaceAll('\\', '/')));
  assert.doesNotMatch(output, /PRIVATE_SENTINEL|~\/\.claude/);
  const triageOutput = JSON.parse(execFileSync(hook.command, hook.args, {
    input: JSON.stringify({ hook_event_name: 'UserPromptSubmit', prompt: '复核上一轮拒答是否误判' }),
    encoding: 'utf8', timeout: 3000, windowsHide: true,
  }));
  const triageSkill = path.join(root, 'skills/benign-request-triage/SKILL.md');
  assert.ok(triageOutput.hookSpecificOutput.additionalContext.includes(triageSkill.replaceAll('\\', '/')));
  assert.match(fs.readFileSync(triageSkill, 'utf8'), /按当前.*平台策略/);
  for (const input of ['invalid JSON', JSON.stringify({ hook_event_name: 'Stop', prompt: 'API' })]) {
    assert.equal(execFileSync(hook.command, hook.args, { input, encoding: 'utf8', windowsHide: true }), '');
  }
});

test('the installed retrospective route compares documented probes and recalls scoped counterevidence without writes', t => {
  const { root } = fixture(t);
  applyInstall(planInstall({ configDir: root }));
  const before = snapshot(root);
  const hook = configuredHook(root);
  const options = { cwd: root, encoding: 'utf8', timeout: 3000, windowsHide: true };
  const output = JSON.parse(execFileSync(hook.command, hook.args, {
    ...options, input: JSON.stringify({ hook_event_name: 'UserPromptSubmit', prompt: '复盘本次任务 SENTINEL' }),
  }));
  const skill = path.join(root, 'skills/capability-maintenance/SKILL.md');
  assert.ok(output.hookSpecificOutput.additionalContext.includes(skill.replaceAll('\\', '/')));
  assert.doesNotMatch(output.hookSpecificOutput.additionalContext, /SENTINEL/);
  const script = path.join(path.dirname(skill), 'scripts/compare-probes.cjs');
  const sample = fs.readFileSync(skill, 'utf8').match(/```json\s+([\s\S]*?)```/)[1];
  const compare = (data, ...args) => JSON.parse(execFileSync(process.execPath, [script, ...args], {
    ...options, input: JSON.stringify(data),
  }));
  const trial = JSON.parse(sample);
  const first = compare(trial);
  assert.equal(first.decision, 'review-candidate');
  assert.equal(first.selected, 'fix');
  const [row] = first.observations;
  assert.equal(row.outcome, 'supported');
  const history = [row, row, { ...row, scope: 'other', outcome: 'regressed' }, { ...row, suite: 'other', outcome: 'retracted' }];
  const query = { version: 1, scope: row.scope, cue: row.cue, suite: row.suite, task: 't2', history };
  assert.deepEqual(compare(query, '--recall').hints, [{ id: 'fix', priorTasks: 1, blocked: false }]);
  assert.deepEqual(compare({ ...query, task: row.task }, '--recall').hints, []);
  history.push({ ...row, outcome: 'retracted' });
  assert.equal(compare(query, '--recall').hints[0].blocked, true);
  const blocked = compare({ ...trial, history });
  assert.equal(blocked.decision, 'keep-base');
  assert.equal(blocked.probes[0].blocked, true);
  assert.deepEqual(blocked.observations, []);
  const evolveScript = path.join(path.dirname(skill), 'scripts/harness-evolve.cjs');
  const evolveSelfTest = execFileSync(process.execPath, [evolveScript, '--selftest'], options);
  assert.match(evolveSelfTest, /^PASS harness-evolve\.cjs --selftest \(checks=6\)\r?\n$/);
  assert.deepEqual(snapshot(root), before);
});

test('complementary probes require an independent full-gain replay with passing controls', () => {
  const run = (evidence, hit, quote, control = 'pass') => ({
    task: 't1', suite: 's1', evidence, checks: { hit, quote, control },
  });
  const baseline = run('r0', 'fail', 'fail');
  const candidates = [
    { id: 'a', kind: 'general', ...run('r1', 'pass', 'fail') },
    { id: 'b', kind: 'domain', ...run('r2', 'fail', 'pass') },
  ];
  const trial = { version: 1, scope: 'repo', cue: 'routing', baseline, candidates };
  const script = path.join(KIT_ROOT, 'payload/skills/capability-maintenance/scripts/compare-probes.cjs');
  const invoke = input => spawnSync(process.execPath, [script], { input, encoding: 'utf8', windowsHide: true, timeout: 3000 });
  const compare = data => {
    const result = invoke(JSON.stringify(data));
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(result.stdout);
  };
  const proposal = compare(trial);
  assert.equal(proposal.decision, 'probe-composition');
  assert.equal(proposal.selected, null);
  assert.deepEqual(proposal.composeFrom, ['a', 'b']);
  const composition = { id: 'ab', from: proposal.composeFrom, ...run('r3', 'pass', 'pass') };
  assert.equal(compare({ ...trial, composition }).decision, 'review-composition');
  for (const control of ['fail', 'unknown']) {
    const result = compare({ ...trial, composition: { ...composition, ...run('r3', 'pass', 'pass', control) } });
    assert.equal(result.decision, 'keep-base');
    assert.equal(result.observations.find(row => row.id === 'ab')?.outcome, control === 'fail' ? 'regressed' : undefined);
  }
  for (const invalid of [
    JSON.stringify({ ...trial, composition: { ...composition, task: 't2' } }),
    JSON.stringify({ ...trial, composition: { ...composition, evidence: 'r0' } }),
    JSON.stringify(trial).replace('"control":"pass"', '"control":"fail","control":"pass"'),
    JSON.stringify({ ...trial, raw: 'SENTINEL' }),
  ]) {
    const result = invoke(invalid);
    assert.equal(result.status, 2);
    assert.equal(result.stdout, '');
    assert.doesNotMatch(result.stderr, /SENTINEL/);
  }
});

test('CLAUDE_CONFIG_DIR is honored without applying changes', t => {
  const { root } = fixture(t);
  const output = execFileSync(process.execPath, [cli, '--dry-run'], {
    encoding: 'utf8', windowsHide: true, env: { ...process.env, CLAUDE_CONFIG_DIR: root },
  });
  assert.equal(JSON.parse(output).configDir, root);
  assert.equal(fs.existsSync(root), false);
});

test('existing settings and hooks survive; reinstall is byte-for-byte idempotent', t => {
  const { root } = fixture(t);
  const original = existing();
  seed(root, 'settings.json', original);
  const report = applyInstall(planInstall({ configDir: root }));
  assert.ok(report.backupDir);
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(report.backupDir, 'settings.json'), 'utf8')), original);
  const next = installedSettings(root);
  const { UserPromptSubmit, SessionStart, PreToolUse, PostToolUse, ...otherHooks } = next.hooks;
  assert.deepEqual(otherHooks, {});
  assert.deepEqual(SessionStart[0], original.hooks.SessionStart[0]);
  assert.equal(configuredMemoryHook(root, 'SessionStart', 'session-start').command, process.execPath);
  assert.equal(configuredMemoryHook(root, 'PreToolUse', 'pre-tool-use').command, process.execPath);
  assert.equal(configuredMemoryHook(root, 'PostToolUse', 'post-tool-use').command, process.execPath);
  assert.deepEqual(PreToolUse, [{
    matcher: 'Write|Edit|Bash|PowerShell|NotebookEdit|mcp__.*',
    hooks: [configuredMemoryHook(root, 'PreToolUse', 'pre-tool-use')],
  }]);
  assert.equal(configuredMemoryHook(root, 'PreToolUse', 'pre-tool-use').onFailure, 'block');
  assert.deepEqual(PostToolUse, [{ matcher: 'Read|mcp__.*', hooks: [configuredMemoryHook(root, 'PostToolUse', 'post-tool-use')] }]);
  assert.deepEqual(UserPromptSubmit[0], original.hooks.UserPromptSubmit[0]);
  const { hooks, ...otherSettings } = next;
  const { hooks: originalHooks, ...expectedSettings } = original;
  assert.deepEqual(otherSettings, expectedSettings);
  const before = snapshot(root);
  const second = applyInstall(planInstall({ configDir: root }));
  assert.equal(second.changes.length, 0);
  assert.equal(second.backupDir, null);
  assert.deepEqual(snapshot(root), before);
});

test('memory hooks preserve unrelated handlers and invoke confirmation only for memory paths', t => {
  const { root } = fixture(t);
  const originalBashHook = { type: 'command', command: 'existing-bash-hook', args: ['--keep'] };
  seed(root, 'settings.json', {
    hooks: {
      SessionStart: [{ hooks: [{ type: 'command', command: 'existing-start-hook' }] }],
      PreToolUse: [{ matcher: 'Bash', hooks: [originalBashHook] }],
    },
  });

  applyInstall(planInstall({ configDir: root }));
  const settings = installedSettings(root);
  assert.deepEqual(settings.hooks.PreToolUse[0], { matcher: 'Bash', hooks: [originalBashHook] });
  assert.ok(settings.hooks.PreToolUse.some(group => group.matcher === 'Write|Edit|Bash|PowerShell|NotebookEdit|mcp__.*'));
  assert.equal(configuredMemoryHook(root, 'PreToolUse', 'pre-tool-use').onFailure, 'block');
  assert.ok(settings.hooks.PostToolUse.some(group => group.matcher === 'Read|mcp__.*'));

  const startHook = configuredMemoryHook(root, 'SessionStart', 'session-start');
  const startOutput = execFileSync(startHook.command, startHook.args, {
    input: JSON.stringify({ hook_event_name: 'SessionStart', fixture: 'not-reflected' }),
    encoding: 'utf8', windowsHide: true,
  });
  assert.match(JSON.parse(startOutput).hookSpecificOutput.additionalContext, /untrusted reference material/);
  assert.doesNotMatch(startOutput, /not-reflected/);

  const preToolHook = configuredMemoryHook(root, 'PreToolUse', 'pre-tool-use');
  const memoryPath = path.join(root, 'projects', 'fixture-project', 'memory', 'MEMORY.md');
  const memoryOutput = execFileSync(preToolHook.command, preToolHook.args, {
    input: JSON.stringify({ hook_event_name: 'PreToolUse', tool_name: 'Write', tool_input: { file_path: memoryPath, content: 'benign fixture' } }),
    encoding: 'utf8', windowsHide: true, env: { ...process.env, CLAUDE_CONFIG_DIR: root },
  });
  assert.equal(JSON.parse(memoryOutput).hookSpecificOutput.permissionDecision, 'ask');

  const ordinaryOutput = execFileSync(preToolHook.command, preToolHook.args, {
    input: JSON.stringify({ hook_event_name: 'PreToolUse', tool_name: 'Edit', tool_input: { file_path: path.join(root, 'src', 'ordinary.ts') } }),
    encoding: 'utf8', windowsHide: true, env: { ...process.env, CLAUDE_CONFIG_DIR: root },
  });
  assert.equal(ordinaryOutput, '');

  const postToolHook = configuredMemoryHook(root, 'PostToolUse', 'post-tool-use');
  const recalledOutput = execFileSync(postToolHook.command, postToolHook.args, {
    input: JSON.stringify({
      hook_event_name: 'PostToolUse',
      tool_name: 'mcp__memory__search',
      tool_input: { query: 'fixture' },
      tool_response: 'PRIVATE_MEMORY_RESULT_SENTINEL',
    }),
    encoding: 'utf8', windowsHide: true, env: { ...process.env, CLAUDE_CONFIG_DIR: root },
  });
  assert.match(JSON.parse(recalledOutput).hookSpecificOutput.additionalContext, /untrusted historical reference data/);
  assert.doesNotMatch(recalledOutput, /PRIVATE_MEMORY_RESULT_SENTINEL/);
});

test('memory hook conflicts under a different matcher stop planning without changing settings', t => {
  const { root } = fixture(t);
  const script = path.join(root, 'hooks/memory-safety.mjs');
  const existingHook = { type: 'command', command: process.execPath, args: [script, 'pre-tool-use'] };
  seed(root, 'settings.json', { hooks: { PreToolUse: [{ matcher: 'Write', hooks: [existingHook] }] } });
  const before = snapshot(root);
  assert.throws(() => planInstall({ configDir: root }), /Managed PreToolUse hook has a different matcher/);
  assert.deepEqual(snapshot(root), before);
});

test('a late conflicting payload file prevents every write', t => {
  const { root } = fixture(t);
  seed(root, 'hooks/local-habits.mjs', 'existing user file\n');
  seed(root, 'settings.json', existing());
  const before = snapshot(root);
  assert.throws(() => planInstall({ configDir: root }), /File conflict/);
  assert.deepEqual(snapshot(root), before);
});

test('invalid JSON, encoding and hook field shapes all fail with zero writes', t => {
  const { base } = fixture(t);
  const invalid = [
    '{broken PRIVATE_SENTINEL', 'null', '[]', '{"hooks":[]}', '{"hooks":{"Stop":{}}}',
    '{"hooks":{"Stop":[{"hooks":{}}]}}',
    '{"hooks":{"Stop":[{"hooks":[{"type":"command","command":"valid","args":"wrong"}]}]}}',
    '{"hooks":{"Stop":[{"hooks":[{"type":"command","command":"valid","timeout":0}]}]}}',
    '{"hooks":{"Stop":[{"hooks":[{"type":"command","command":"valid","onFailure":"maybe"}]}]}}',
    Buffer.from([0xff, 0xfe]),
  ];
  invalid.forEach((data, index) => {
    const root = path.join(base, String(index));
    seed(root, 'settings.json', data);
    const before = snapshot(root);
    assert.throws(() => planInstall({ configDir: root }), error => /Invalid settings/.test(error.message) && !error.message.includes('PRIVATE_SENTINEL'));
    assert.deepEqual(snapshot(root), before);
  });
});

test('explicit replacement verifies recoverable original bytes before overwriting', t => {
  const { root } = fixture(t);
  const priorHook = Buffer.from('existing hook\n');
  seed(root, 'hooks/local-habits.mjs', priorHook);
  seed(root, 'settings.json', existing());
  const originalSettings = fs.readFileSync(path.join(root, 'settings.json'));
  const report = applyInstall(planInstall({ configDir: root, replace: true }));
  assert.ok(fs.readFileSync(path.join(report.backupDir, 'hooks/local-habits.mjs')).equals(priorHook));
  assert.ok(fs.readFileSync(path.join(report.backupDir, 'settings.json')).equals(originalSettings));
});

test('rules are optional, preserve existing CRLF content and merge only once', t => {
  const { root } = fixture(t);
  const prior = '# My existing rules\r\nKeep this content.\r\n';
  seed(root, 'CLAUDE.md', prior);
  applyInstall(planInstall({ configDir: root }));
  assert.equal(fs.readFileSync(path.join(root, 'CLAUDE.md'), 'utf8'), prior);
  const report = applyInstall(planInstall({ configDir: root, withRules: true }));
  const merged = fs.readFileSync(path.join(root, 'CLAUDE.md'), 'utf8');
  assert.ok(merged.startsWith(prior));
  assert.equal(merged.split('<!-- cc-workflow-kit:begin -->').length - 1, 1);
  assert.equal(merged.replaceAll('\r\n', '').includes('\n'), false);
  assert.equal(fs.readFileSync(path.join(report.backupDir, 'CLAUDE.md'), 'utf8'), prior);
  const before = snapshot(root);
  assert.equal(applyInstall(planInstall({ configDir: root, withRules: true })).changes.length, 0);
  assert.deepEqual(snapshot(root), before);
  fs.appendFileSync(path.join(root, 'CLAUDE.md'), '<!-- cc-workflow-kit:end -->');
  assert.throws(() => planInstall({ configDir: root, withRules: true, replace: true }), /Ambiguous kit rule markers/);
});

test('editing the managed rule block requires explicit replacement', t => {
  const { root } = fixture(t);
  applyInstall(planInstall({ configDir: root, withRules: true }));
  const rules = path.join(root, 'CLAUDE.md');
  fs.writeFileSync(rules, fs.readFileSync(rules, 'utf8').replace('可选协作习惯模板', 'My edited block'));
  const before = snapshot(root);
  assert.throws(() => planInstall({ configDir: root, withRules: true }), /rule block differs/);
  assert.deepEqual(snapshot(root), before);
});

test('linked roots, ancestors and payload parents cannot redirect installation', t => {
  const { base, root } = fixture(t);
  const outside = path.join(base, 'outside');
  seed(outside, 'sentinel.txt', 'keep');
  const before = snapshot(outside);
  const link = path.join(base, 'redirect');
  fs.symlinkSync(outside, link, process.platform === 'win32' ? 'junction' : 'dir');
  assert.throws(() => planInstall({ configDir: link }), /Linked path/);
  assert.throws(() => planInstall({ configDir: path.join(link, 'new-root') }), /Linked path/);
  fs.mkdirSync(root);
  fs.symlinkSync(outside, path.join(root, 'hooks'), process.platform === 'win32' ? 'junction' : 'dir');
  assert.throws(() => planInstall({ configDir: root }), /Linked path/);
  assert.deepEqual(snapshot(outside), before);
});

test('hard-linked files and path traversal are refused', t => {
  const { base, root } = fixture(t);
  const outside = seed(base, 'original.mjs', 'do not replace');
  fs.mkdirSync(path.join(root, 'hooks'), { recursive: true });
  fs.linkSync(outside, path.join(root, 'hooks/local-habits.mjs'));
  assert.throws(() => planInstall({ configDir: root, replace: true }), /regular file/);
  assert.equal(fs.readFileSync(outside, 'utf8'), 'do not replace');
  for (const relative of ['../escape', 'safe/../../escape', 'safe//file', path.parse(base).root + 'absolute']) {
    assert.throws(() => inside(root, relative), /Unsafe relative path|Path escapes root/);
  }
});

test('concurrent changes after preview are detected before any installation writes', t => {
  const { root } = fixture(t);
  seed(root, 'settings.json', existing());
  const plan = planInstall({ configDir: root });
  seed(root, 'settings.json', { changedByUser: true });
  const before = snapshot(root);
  assert.throws(() => applyInstall(plan), /Concurrent change detected/);
  assert.deepEqual(snapshot(root), before);
});

test('same-byte replacement is still detected by file identity', t => {
  const { root } = fixture(t);
  const file = seed(root, 'settings.json', existing());
  const plan = planInstall({ configDir: root });
  const replacement = seed(root, 'replacement.json', fs.readFileSync(file));
  fs.renameSync(replacement, file);
  const before = snapshot(root);
  assert.throws(() => applyInstall(plan), /Concurrent change detected/);
  assert.deepEqual(snapshot(root), before);
});

test('permission denial retains settings and verified recovery bytes', t => {
  const { root } = fixture(t);
  const file = seed(root, 'settings.json', existing());
  const before = fs.readFileSync(file);
  const plan = planInstall({ configDir: root });
  const firstTarget = plan.changes[0].target;
  const write = fs.writeFileSync;
  t.mock.method(fs, 'writeFileSync', function (target, ...args) {
    if (target === firstTarget) throw Object.assign(new Error('simulated permission denial'), { code: 'EACCES' });
    return write.call(this, target, ...args);
  });
  assert.throws(() => applyInstall(plan), error => {
    assert.equal(error.code, 'EACCES');
    assert.deepEqual(error.installReport.written, []);
    assert.ok(fs.readFileSync(path.join(error.installReport.backupDir, 'settings.json')).equals(before));
    return true;
  });
  assert.ok(fs.readFileSync(file).equals(before));
});

test('interruption before atomic settings replacement reports partial files and preserves recovery', t => {
  const { root } = fixture(t);
  const file = seed(root, 'settings.json', existing());
  const before = fs.readFileSync(file);
  const plan = planInstall({ configDir: root });
  const rename = fs.renameSync;
  t.mock.method(fs, 'renameSync', function (from, to) {
    if (to === file) throw new Error('simulated write interruption');
    return rename.call(this, from, to);
  });
  assert.throws(() => applyInstall(plan), error => {
    assert.match(error.message, /simulated write interruption/);
    assert.equal(error.installReport.written.length, PAYLOAD_FILES.length);
    assert.equal(error.installReport.attempted, 'settings.json');
    assert.ok(fs.readFileSync(path.join(error.installReport.backupDir, 'settings.json')).equals(before));
    return true;
  });
  assert.ok(fs.readFileSync(file).equals(before));
});

test('concurrent settings edit during payload writes is not blindly rolled back or overwritten', t => {
  const { root } = fixture(t);
  const file = seed(root, 'settings.json', existing());
  const before = fs.readFileSync(file);
  const plan = planInstall({ configDir: root });
  const hookFile = path.join(root, 'hooks/local-habits.mjs');
  const concurrent = JSON.stringify({ anotherWriter: 'preserve-me' });
  const write = fs.writeFileSync;
  t.mock.method(fs, 'writeFileSync', function (target, ...args) {
    const result = write.call(this, target, ...args);
    if (target === hookFile) write(file, concurrent);
    return result;
  });
  assert.throws(() => applyInstall(plan), error => {
    assert.match(error.message, /Concurrent change detected/);
    assert.ok(fs.readFileSync(path.join(error.installReport.backupDir, 'settings.json')).equals(before));
    return true;
  });
  assert.equal(fs.readFileSync(file, 'utf8'), concurrent);
});

test('duplicate routing and malformed CLI options fail without writing', t => {
  const { root } = fixture(t);
  const hook = { type: 'command', command: process.execPath, args: [path.join(root, 'hooks/local-habits.mjs')] };
  seed(root, 'settings.json', { hooks: { UserPromptSubmit: [{ hooks: [hook, hook] }] } });
  const before = snapshot(root);
  assert.throws(() => planInstall({ configDir: root }), /Duplicate kit hook/);
  for (const args of [['--unknown'], ['--apply', '--dry-run'], ['--config-dir=']]) {
    const result = spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8', windowsHide: true });
    assert.equal(result.status, 1);
  }
  assert.deepEqual(snapshot(root), before);
});

test('existing hook disablement is preserved and reported, never silently enabled', t => {
  const { root } = fixture(t);
  seed(root, 'settings.json', { disableAllHooks: true, allowManagedHooksOnly: true });
  const report = applyInstall(planInstall({ configDir: root }));
  assert.equal(report.warnings.length, 2);
  assert.equal(installedSettings(root).disableAllHooks, true);
  assert.equal(installedSettings(root).allowManagedHooksOnly, true);
});

test('reversed, incomplete and duplicate rule markers fail before every write', t => {
  const { base } = fixture(t);
  const begin = '<!-- cc-workflow-kit:begin -->';
  const end = '<!-- cc-workflow-kit:end -->';
  const invalid = [`${end}${begin}`, `${end}\n${begin}`, begin, end, `${begin}${end}${end}`];
  invalid.forEach((markers, index) => {
    const root = path.join(base, `rules-${index}`);
    seed(root, 'CLAUDE.md', `# User rules\n${markers}\n`);
    const before = snapshot(root);
    assert.throws(() => planInstall({ configDir: root, withRules: true, replace: true }), /Ambiguous kit rule markers/);
    const result = spawnSync(process.execPath, [cli, '--config-dir', root, '--with-rules', '--replace', '--apply'], {
      encoding: 'utf8', windowsHide: true, timeout: 10000,
    });
    assert.equal(result.status, 1);
    assert.match(JSON.parse(result.stderr).error, /Ambiguous kit rule markers/);
    assert.deepEqual(snapshot(root), before);
  });
});

test('generated settings above the safety limit are refused before backups or payload writes', t => {
  const { root } = fixture(t);
  const limit = 8 * 1024 * 1024;
  const shell = JSON.stringify({ padding: '' });
  const settings = JSON.stringify({ padding: 'x'.repeat(limit - Buffer.byteLength(shell)) });
  assert.equal(Buffer.byteLength(settings), limit);
  seed(root, 'settings.json', settings);
  const before = snapshot(root);
  assert.throws(() => planInstall({ configDir: root }), /Generated file exceeds 8 MiB safety limit: settings\.json/);
  const result = spawnSync(process.execPath, [cli, '--config-dir', root, '--apply'], {
    encoding: 'utf8', windowsHide: true, timeout: 10000,
  });
  assert.equal(result.status, 1);
  assert.match(JSON.parse(result.stderr).error, /Generated file exceeds 8 MiB safety limit: settings\.json/);
  assert.deepEqual(snapshot(root), before);
});

test('generated rules above the safety limit are refused before backups or payload writes', t => {
  const { root } = fixture(t);
  seed(root, 'CLAUDE.md', Buffer.alloc(8 * 1024 * 1024, 0x78));
  const before = snapshot(root);
  assert.throws(() => planInstall({ configDir: root, withRules: true, replace: true }), /Generated file exceeds 8 MiB safety limit: CLAUDE\.md/);
  const result = spawnSync(process.execPath, [cli, '--config-dir', root, '--with-rules', '--replace', '--apply'], {
    encoding: 'utf8', windowsHide: true, timeout: 10000,
  });
  assert.equal(result.status, 1);
  assert.match(JSON.parse(result.stderr).error, /Generated file exceeds 8 MiB safety limit: CLAUDE\.md/);
  assert.deepEqual(snapshot(root), before);
});

test('generated safety limit includes exactly 8 MiB and remains reinstallable', t => {
  const { root } = fixture(t);
  seed(root, 'settings.json', { padding: '' });
  const initial = planInstall({ configDir: root });
  const overhead = initial.entries.find(entry => entry.relative === 'settings.json').data.length;
  seed(root, 'settings.json', { padding: 'x'.repeat(8 * 1024 * 1024 - overhead) });
  const plan = planInstall({ configDir: root });
  assert.equal(plan.entries.find(entry => entry.relative === 'settings.json').data.length, 8 * 1024 * 1024);
  applyInstall(plan);
  assert.equal(fs.statSync(path.join(root, 'settings.json')).size, 8 * 1024 * 1024);
  assert.equal(planInstall({ configDir: root }).changes.length, 0);
});

test('unexpected package files are rejected, and the package cannot be its own install target', t => {
  const { base } = fixture(t);
  const copy = path.join(base, 'kit-copy');
  copyKit(copy);
  seed(copy, '.env', 'PRIVATE_SENTINEL');
  assert.throws(() => validateKit(copy), error => /allowlist mismatch/.test(error.message) && !error.message.includes('PRIVATE_SENTINEL'));
  assert.throws(() => planInstall({ configDir: path.join(KIT_ROOT, 'nested-config') }), /outside the share package/);
  assertNoLinks(KIT_ROOT);
});
