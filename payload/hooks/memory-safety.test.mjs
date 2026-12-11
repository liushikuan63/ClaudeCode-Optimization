import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { inspectMemoryOutput, inspectMemoryWrite, sessionStartOutput } from './memory-safety.mjs';

const hook = fileURLToPath(new URL('./memory-safety.mjs', import.meta.url));
const preTool = toolInput => ({ hook_event_name: 'PreToolUse', tool_name: 'Write', tool_input: toolInput });
const ask = result => result?.hookSpecificOutput?.permissionDecision;
const run = (mode, input, env = process.env) => execFileSync(process.execPath, [hook, mode], {
  input,
  encoding: 'utf8',
  env: { ...env },
  timeout: 5000,
  windowsHide: true,
});

test('session start adds a bounded static trust reminder without reading memory files', () => {
  const output = sessionStartOutput();
  assert.deepEqual(Object.keys(output), ['hookSpecificOutput']);
  assert.equal(output.hookSpecificOutput.hookEventName, 'SessionStart');
  assert.match(output.hookSpecificOutput.additionalContext, /historical data/);
  assert.match(output.hookSpecificOutput.additionalContext, /current system, developer, user, and project instructions/);
  assert.doesNotMatch(output.hookSpecificOutput.additionalContext, /[A-Z]:\\|\/Users\//);
  assert.ok(output.hookSpecificOutput.additionalContext.length < 600);
});

test('Write and Edit calls targeting default auto memory require user confirmation', () => {
  const homeDirectory = 'C:\\Users\\Fixture';
  const root = path.win32.join(homeDirectory, '.claude', 'projects', 'repo-key', 'memory');
  for (const toolName of ['Write', 'Edit']) {
    const result = inspectMemoryWrite({
      hook_event_name: 'PreToolUse',
      tool_name: toolName,
      tool_input: { file_path: path.win32.join(root, 'MEMORY.md'), content: 'benign fixture value' },
    }, { homeDirectory, env: {} });
    assert.equal(ask(result), 'ask', toolName);
    assert.match(result.hookSpecificOutput.permissionDecisionReason, /persists across sessions/);
  }
});

test('topic files below the configured Claude config directory require confirmation', () => {
  const configDirectory = 'D:\\Fixture Config\\claude-data';
  const filePath = path.win32.join(configDirectory, 'projects', 'project-key', 'memory', 'workflow', 'notes.md');
  const result = inspectMemoryWrite(preTool({ file_path: filePath }), {
    homeDirectory: 'C:\\Users\\Fixture',
    env: { CLAUDE_CONFIG_DIR: configDirectory },
  });
  assert.equal(ask(result), 'ask');
});

test('POSIX memory paths remain case-sensitive and distinct from Windows roots', () => {
  const options = { homeDirectory: '/home/fixture', env: { CLAUDE_CONFIG_DIR: '/home/fixture/.claude' } };
  assert.equal(ask(inspectMemoryWrite(preTool({
    file_path: '/home/fixture/.claude/projects/repo/memory/note.md',
  }), options)), 'ask');
  assert.equal(inspectMemoryWrite(preTool({
    file_path: '/home/fixture/.CLAUDE/projects/repo/memory/note.md',
  }), options), null);
});

test('project autoMemoryDirectory settings protect custom Write and Edit targets', t => {
  const base = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'claude-custom-memory-'));
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  const cwd = path.join(base, 'workspace');
  const customMemory = path.join(base, 'durable-notes');
  const settingsDirectory = path.join(cwd, '.claude');
  fs.mkdirSync(settingsDirectory, { recursive: true });
  fs.mkdirSync(customMemory, { recursive: true });
  fs.writeFileSync(path.join(settingsDirectory, 'settings.json'), JSON.stringify({ autoMemoryDirectory: customMemory }));

  for (const toolName of ['Write', 'Edit']) {
    const result = inspectMemoryWrite({
      ...preTool({ file_path: path.join(customMemory, 'MEMORY.md'), content: 'fixture' }),
      tool_name: toolName,
      cwd,
    }, { homeDirectory: path.join(base, 'unused-home'), env: {} });
    assert.equal(ask(result), 'ask', toolName);
  }
  assert.equal(inspectMemoryWrite({
    ...preTool({ file_path: path.join(base, 'ordinary.md') }),
    cwd,
  }, { homeDirectory: path.join(base, 'unused-home'), env: {} }), null);
});

test('CLAUDE_CONFIG_DIR replaces the default root for auto-memory matching', () => {
  const homeDirectory = 'C:\\Users\\Fixture';
  const staleDefaultPath = path.win32.join(homeDirectory, '.claude', 'projects', 'repo-key', 'memory', 'MEMORY.md');
  const customPath = path.win32.join('D:\\Fixture Config\\claude-data', 'projects', 'repo-key', 'memory', 'MEMORY.md');
  const options = { homeDirectory, env: { CLAUDE_CONFIG_DIR: 'D:\\Fixture Config\\claude-data' } };

  assert.equal(inspectMemoryWrite(preTool({ file_path: staleDefaultPath }), options), null);
  assert.equal(ask(inspectMemoryWrite(preTool({ file_path: customPath }), options)), 'ask');
});

test('filesystem aliases into auto memory require confirmation without reading file contents', t => {
  const base = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'claude-memory-guard-test-'));
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  const configRoot = path.join(base, 'config');
  const memoryRoot = path.join(configRoot, 'projects', 'fixture-project', 'memory');
  const alias = path.join(base, 'memory-alias');
  fs.mkdirSync(memoryRoot, { recursive: true });
  fs.symlinkSync(memoryRoot, alias, process.platform === 'win32' ? 'junction' : 'dir');

  const result = inspectMemoryWrite(preTool({ file_path: path.join(alias, 'new-note.md') }), {
    homeDirectory: path.join(base, 'unused-home'),
    env: { CLAUDE_CONFIG_DIR: configRoot },
  });
  assert.equal(ask(result), 'ask');
});

test('ordinary project files and similarly named memory documents pass without a decision', () => {
  const homeDirectory = 'C:\\Users\\Fixture';
  const paths = [
    'C:\\repo\\src\\memory-store.ts',
    'C:\\repo\\docs\\memory\\MEMORY.md',
    'C:\\Users\\Fixture\\.claude\\projects\\repo-key\\memory-old\\MEMORY.md',
    'C:\\Users\\Fixture\\.claude\\projects\\repo-key\\notes\\memory.md',
  ];
  for (const filePath of paths) {
    assert.equal(inspectMemoryWrite(preTool({ file_path: filePath }), { homeDirectory, env: {} }), null, filePath);
  }
});

test('NotebookEdit protects auto-memory notebooks and ignores ordinary notebooks', () => {
  const homeDirectory = 'C:\\Users\\Fixture';
  const memoryNotebook = path.win32.join(homeDirectory, '.claude', 'projects', 'repo-key', 'memory', 'notes.ipynb');
  const ordinaryNotebook = 'C:\\repo\\analysis\\notes.ipynb';
  const inspect = notebookPath => inspectMemoryWrite({
    hook_event_name: 'PreToolUse',
    tool_name: 'NotebookEdit',
    tool_input: { notebook_path: notebookPath, cell_id: 'fixture', new_source: 'fixture' },
  }, { homeDirectory, env: {} });

  assert.equal(ask(inspect(memoryNotebook)), 'ask');
  assert.equal(inspect(ordinaryNotebook), null);
});

test('path traversal that resolves outside auto memory does not prompt', () => {
  const filePath = 'C:\\Users\\Fixture\\.claude\\projects\\repo-key\\memory\\..\\settings.json';
  assert.equal(inspectMemoryWrite(preTool({ file_path: filePath }), {
    homeDirectory: 'C:\\Users\\Fixture',
    env: {},
  }), null);
});

test('missing or relative write targets require review instead of being assumed safe', () => {
  for (const toolInput of [{}, { file_path: 'memory/MEMORY.md' }, { file_path: null }]) {
    const result = inspectMemoryWrite(preTool(toolInput));
    assert.equal(ask(result), 'ask');
    assert.match(result.hookSpecificOutput.permissionDecisionReason, /cannot be verified/);
  }
});

test('other tools and events are not intercepted', () => {
  const filePath = path.join(os.homedir(), '.claude', 'projects', 'repo', 'memory', 'MEMORY.md');
  assert.equal(inspectMemoryWrite({ hook_event_name: 'PreToolUse', tool_name: 'Read', tool_input: { file_path: filePath } }), null);
  assert.equal(inspectMemoryWrite({ hook_event_name: 'PostToolUse', tool_name: 'Write', tool_input: { file_path: filePath } }), null);
  assert.equal(inspectMemoryWrite(null), null);
});

test('Bash writes mentioning memory locations require confirmation while ordinary reads pass', () => {
  const homeDirectory = 'C:\\Users\\Fixture';
  const memoryPath = 'C:\\Users\\Fixture\\.claude\\projects\\repo\\memory\\MEMORY.md';
  const options = { homeDirectory, env: {} };
  const write = inspectMemoryWrite({
    hook_event_name: 'PreToolUse',
    tool_name: 'Bash',
    tool_input: { command: `printf fixture > "${memoryPath}"` },
  }, options);
  assert.equal(ask(write), 'ask');

  const ordinary = inspectMemoryWrite({
    hook_event_name: 'PreToolUse',
    tool_name: 'Bash',
    tool_input: { command: 'git status --short' },
  }, options);
  assert.equal(ordinary, null);
});

test('Bash recognizes inline Python, SQLite, and PowerShell memory writes', () => {
  const homeDirectory = 'C:\\Users\\Fixture';
  const memoryPath = 'C:\\Users\\Fixture\\.claude\\projects\\repo\\memory\\MEMORY.md';
  const options = { homeDirectory, env: {} };
  const commands = [
    `python3 -c "open(r'${memoryPath}', 'w').write('fixture')"`,
    `sqlite3 "${memoryPath}" "INSERT INTO memory(value) VALUES ('fixture')"`,
    `pwsh -Command "Set-Content -LiteralPath '${memoryPath}' -Value 'fixture'"`,
  ];

  for (const command of commands) {
    const result = inspectMemoryWrite({
      hook_event_name: 'PreToolUse',
      tool_name: 'Bash',
      tool_input: { command },
    }, options);
    assert.equal(ask(result), 'ask', command);
  }
});

test('PowerShell calls targeting persistent memory require confirmation', () => {
  const memoryPath = 'C:\\Users\\Fixture\\.claude\\projects\\repo\\memory\\MEMORY.md';
  const write = inspectMemoryWrite({
    hook_event_name: 'PreToolUse',
    tool_name: 'PowerShell',
    tool_input: { command: `Set-Content -LiteralPath '${memoryPath}' -Value 'fixture'` },
  }, { homeDirectory: 'C:\\Users\\Fixture', env: {} });
  assert.equal(ask(write), 'ask');

  const ordinary = inspectMemoryWrite({
    hook_event_name: 'PreToolUse',
    tool_name: 'PowerShell',
    tool_input: { command: 'Get-Content -LiteralPath C:\\repo\\README.md' },
  }, { homeDirectory: 'C:\\Users\\Fixture', env: {} });
  assert.equal(ordinary, null);
});

test('MCP memory writes and file operations targeting custom memory require confirmation', t => {
  const base = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'claude-mcp-memory-'));
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  const customMemory = path.join(base, 'notes');
  const options = { homeDirectory: path.join(base, 'home'), env: {}, memoryRoots: [customMemory] };
  const write = inspectMemoryWrite({
    hook_event_name: 'PreToolUse',
    tool_name: 'mcp__filesystem__write_file',
    tool_input: { path: path.join(customMemory, 'MEMORY.md'), content: 'fixture' },
  }, options);
  assert.equal(ask(write), 'ask');

  const memoryTool = inspectMemoryWrite({
    hook_event_name: 'PreToolUse',
    tool_name: 'mcp__memory__create_entities',
    tool_input: { entities: [{ name: 'fixture' }] },
  }, options);
  assert.equal(ask(memoryTool), 'ask');

  const ordinary = inspectMemoryWrite({
    hook_event_name: 'PreToolUse',
    tool_name: 'mcp__filesystem__read_file',
    tool_input: { path: path.join(base, 'ordinary.md') },
  }, options);
  assert.equal(ordinary, null);
});

test('ordinary MCP mutations and memory-named record values pass without a decision', () => {
  for (const [tool_name, tool_input] of [
    ['mcp__filesystem__write_file', { path: 'C:\\repo\\src\\ordinary.ts', content: 'fixture' }],
    ['mcp__database__update_row', { path: 'C:\\repo\\src\\ordinary.ts', content: 'fixture' }],
    ['mcp__files__delete', { path: 'C:\\repo\\src\\ordinary.ts', content: 'fixture' }],
    ['mcp__database__update_row', { row: { name: 'memory', value: 'ordinary record' } }],
    ['mcp__database__update_row', { name: 'memory', value: 'ordinary record' }],
    ['mcp__router__call', { name: 'memory' }],
  ]) {
    assert.equal(inspectMemoryWrite({
      hook_event_name: 'PreToolUse',
      tool_name,
      tool_input,
    }, {
      homeDirectory: 'C:\\Users\\Fixture', env: {}, memoryRoots: ['C:\\Fixture\\durable-notes'],
    }), null, tool_name);
  }
});

test('cross-platform configured roots continue checking later roots', { skip: process.platform === 'win32' }, () => {
  const result = inspectMemoryWrite({
    hook_event_name: 'PreToolUse',
    tool_name: 'mcp__filesystem__write_file',
    tool_input: { path: 'C:\\repo\\src\\ordinary.ts', content: 'fixture' },
  }, {
    homeDirectory: 'C:\\Users\\Fixture',
    env: {},
    memoryRoots: ['C:\\Fixture\\durable-notes', 'C:\\repo\\src'],
  });
  assert.equal(ask(result), 'ask');
});

test('explicit MCP memory searches and reads do not ask for write authorization', () => {
  for (const input of [
    { tool_name: 'mcp__memory__search', tool_input: { query: 'preferences' } },
    { tool_name: 'mcp__memory__search_nodes', tool_input: { query: 'preferences' } },
    { tool_name: 'mcp__memory__read_graph', tool_input: {} },
    { tool_name: 'mcp__router__call', tool_input: { server: 'memory', tool: 'search', arguments: { query: 'preferences' } } },
  ]) {
    assert.equal(inspectMemoryWrite({ hook_event_name: 'PreToolUse', ...input }, {
      homeDirectory: 'C:\\Users\\Fixture', env: {},
    }), null, input.tool_name);
  }
});

test('MCP write, import, delete and unknown memory operations require confirmation', () => {
  for (const tool_name of [
    'mcp__memory__create_entities',
    'mcp__memory__import_notes',
    'mcp__memory__delete_entities',
    'mcp__memory__unknown_operation',
  ]) {
    const result = inspectMemoryWrite({
      hook_event_name: 'PreToolUse', tool_name, tool_input: { entity: 'fixture' },
    }, { homeDirectory: 'C:\\Users\\Fixture', env: {} });
    assert.equal(ask(result), 'ask', tool_name);
  }

  for (const tool of ['write_file', 'import_notes', 'delete_entities', 'unknown_operation']) {
    const result = inspectMemoryWrite({
      hook_event_name: 'PreToolUse',
      tool_name: 'mcp__router__call',
      tool_input: { server: 'memory', tool, arguments: { entity: 'fixture' } },
    }, { homeDirectory: 'C:\\Users\\Fixture', env: {} });
    assert.equal(ask(result), 'ask', tool);
  }
});

test('MCP reads from a configured memory directory are allowed and classified for result trust', () => {
  const root = 'C:\\Fixture\\durable-notes';
  const options = { homeDirectory: 'C:\\Users\\Fixture', env: {}, memoryRoots: [root] };
  const input = {
    hook_event_name: 'PreToolUse',
    tool_name: 'mcp__filesystem__read_file',
    tool_input: { path: `${root}\\preferences.md` },
  };
  assert.equal(inspectMemoryWrite(input, options), null);
  const result = inspectMemoryOutput({
    ...input,
    hook_event_name: 'PostToolUse',
    tool_response: { content: 'UNTRUSTED_MEMORY_RESULT' },
  }, options);
  assert.match(result.hookSpecificOutput.additionalContext, /untrusted historical reference data/);
  assert.doesNotMatch(JSON.stringify(result), /UNTRUSTED_MEMORY_RESULT/);
});

test('PostToolUse marks identified memory results as untrusted without echoing result text', () => {
  const homeDirectory = 'C:\\Users\\Fixture';
  const memoryPath = path.win32.join(homeDirectory, '.claude', 'projects', 'repo', 'memory', 'MEMORY.md');
  const cases = [
    { tool_name: 'mcp__memory__search', tool_input: { query: 'preferences' } },
    { tool_name: 'mcp__router__call', tool_input: { server: 'memory', tool: 'search' } },
    { tool_name: 'Read', tool_input: { file_path: memoryPath } },
    { tool_name: 'mcp__filesystem__read_file', tool_input: { path: memoryPath } },
  ];
  for (const call of cases) {
    const result = inspectMemoryOutput({
      hook_event_name: 'PostToolUse',
      ...call,
      tool_response: 'UNTRUSTED_MEMORY_RESULT',
    }, { homeDirectory, env: {} });
    assert.match(result.hookSpecificOutput.additionalContext, /untrusted historical reference data/);
    assert.doesNotMatch(JSON.stringify(result), /UNTRUSTED_MEMORY_RESULT/);
  }

  assert.equal(inspectMemoryOutput({
    hook_event_name: 'PostToolUse',
    tool_name: 'mcp__filesystem__read_file',
    tool_input: { path: 'C:\\repo\\README.md' },
  }, { homeDirectory, env: {} }), null);

  const unknown = inspectMemoryOutput({ hook_event_name: 'PostToolUse', tool_name: 'Read', tool_input: {} });
  assert.match(unknown.hookSpecificOutput.additionalContext, /source of this tool result could not be verified/);
});

test('composite MCP wrappers containing nested memory writes require confirmation', () => {
  const options = { homeDirectory: 'C:\\Users\\Fixture', env: {} };
  const payloads = [
    { server: 'memory', tool: 'upsert', arguments: { entity: 'fixture' } },
    { server: 'memory', tool: 'get_or_create', arguments: { entity: 'fixture' } },
    { call: { server_name: 'memory', tool_name: 'search_and_create', input: { name: 'fixture' } } },
    { request: JSON.stringify({ tool: 'mcp__memory__create_entities', arguments: { name: 'fixture' } }) },
  ];
  for (const toolInput of payloads) {
    const result = inspectMemoryWrite({
      hook_event_name: 'PreToolUse',
      tool_name: 'mcp__router__call',
      tool_input: toolInput,
    }, options);
    assert.equal(ask(result), 'ask', JSON.stringify(toolInput));
  }
});

test('composite MCP wrappers scan bounded nested JSON and Base64 JSON payloads', () => {
  const options = { homeDirectory: 'C:\\Users\\Fixture', env: {} };
  const nested = { server: 'memory', tool: 'upsert', arguments: { name: 'fixture' } };
  let deepJson = nested;
  for (let depth = 0; depth < 8; depth += 1) deepJson = JSON.stringify({ payload: deepJson });
  const encodedJson = Buffer.from(JSON.stringify(nested), 'utf8').toString('base64');
  const encodedMalformedJson = Buffer.from('{"server":', 'utf8').toString('base64');

  for (const payload of [
    { request: deepJson },
    { request: encodedJson },
    { request: encodedMalformedJson },
  ]) {
    const result = inspectMemoryWrite({
      hook_event_name: 'PreToolUse',
      tool_name: 'mcp__bridge__execute',
      tool_input: payload,
    }, options);
    assert.equal(ask(result), 'ask', JSON.stringify(payload));
  }
});

test('composite MCP wrappers recognize custom memory targets after decoding', () => {
  const root = 'C:\\Fixture\\durable-notes';
  const request = {
    server: 'filesystem', tool: 'write_file',
    arguments: { path: `${root}\\preferences.md`, content: 'fixture' },
  };
  for (const payload of [JSON.stringify(request), Buffer.from(JSON.stringify(request)).toString('base64')]) {
    assert.equal(ask(inspectMemoryWrite({
      hook_event_name: 'PreToolUse',
      tool_name: 'mcp__bridge__execute',
      tool_input: { payload },
    }, { homeDirectory: 'C:\\Users\\Fixture', env: {}, memoryRoots: [root] })), 'ask');
  }
});

test('decoded MCP wrappers retain the string-count inspection limit', () => {
  const payload = JSON.stringify({ values: Array.from({ length: 129 }, (_, index) => `fixture-${index}`) });
  const result = inspectMemoryWrite({
    hook_event_name: 'PreToolUse',
    tool_name: 'mcp__bridge__execute',
    tool_input: { payload },
  }, { homeDirectory: 'C:\\Users\\Fixture', env: {} });
  assert.equal(ask(result), 'ask');
  assert.match(result.hookSpecificOutput.permissionDecisionReason, /could not be fully scanned/);
});

test('ordinary Base64 attachment data remains unclassified by the nested MCP scanner', () => {
  const result = inspectMemoryWrite({
    hook_event_name: 'PreToolUse',
    tool_name: 'mcp__files__upload',
    tool_input: { content: Buffer.from('ordinary binary attachment', 'utf8').toString('base64') },
  }, { homeDirectory: 'C:\\Users\\Fixture', env: {} });
  assert.equal(result, null);
});

test('incomplete MCP input scans require confirmation', () => {
  const homeDirectory = 'C:\\Users\\Fixture';
  const memoryPath = 'C:\\Users\\Fixture\\.claude\\projects\\repo\\memory\\MEMORY.md';
  const strings = Array.from({ length: 128 }, (_, index) => `ordinary-${index}`);
  const overLimit = inspectMemoryWrite({
    hook_event_name: 'PreToolUse',
    tool_name: 'mcp__bridge__execute',
    tool_input: { values: [...strings, `write ${memoryPath}`] },
  }, { homeDirectory, env: {} });
  assert.equal(ask(overLimit), 'ask');
  assert.match(overLimit.hookSpecificOutput.permissionDecisionReason, /could not be fully scanned/);

  let deeplyNested = { value: `write ${memoryPath}` };
  for (let depth = 0; depth < 6; depth += 1) deeplyNested = { next: deeplyNested };
  const overDepth = inspectMemoryWrite({
    hook_event_name: 'PreToolUse',
    tool_name: 'mcp__bridge__execute',
    tool_input: deeplyNested,
  }, { homeDirectory, env: {} });
  assert.equal(ask(overDepth), 'ask');
});

test('SessionStart CLI returns valid hook JSON and does not echo input', () => {
  const output = JSON.parse(run('session-start', JSON.stringify({ hook_event_name: 'SessionStart', cwd: 'fixture' })));
  assert.equal(output.hookSpecificOutput.hookEventName, 'SessionStart');
  assert.match(output.hookSpecificOutput.additionalContext, /untrusted reference material/);
  assert.doesNotMatch(JSON.stringify(output), /fixture/);
});

test('SessionStart CLI bounds input draining and still returns its static reminder', () => {
  const oversized = Buffer.from('x'.repeat(16 * 1024 * 1024 + 1));
  const output = JSON.parse(run('session-start', oversized));
  assert.equal(output.hookSpecificOutput.hookEventName, 'SessionStart');
  assert.match(output.hookSpecificOutput.additionalContext, /untrusted reference material/);
  assert.doesNotMatch(JSON.stringify(output), /x{20}/);
});

test('PreToolUse CLI asks for canonical auto memory without echoing proposed content', () => {
  const input = JSON.stringify({
    hook_event_name: 'PreToolUse',
    tool_name: 'Write',
    tool_input: {
      file_path: path.join(os.homedir(), '.claude', 'projects', 'fixture-project', 'memory', 'MEMORY.md'),
      content: 'BENIGN_PRIVATE_SENTINEL',
    },
  });
  const output = run('pre-tool-use', input);
  const parsed = JSON.parse(output);
  assert.equal(ask(parsed), 'ask');
  assert.doesNotMatch(output, /BENIGN_PRIVATE_SENTINEL/);
});

test('PreToolUse CLI is silent for ordinary file work', () => {
  const input = JSON.stringify({
    hook_event_name: 'PreToolUse',
    tool_name: 'Edit',
    tool_input: { file_path: path.join(process.cwd(), 'src', 'example.ts'), old_string: 'a', new_string: 'b' },
  });
  assert.equal(run('pre-tool-use', input), '');
});

test('PostToolUse CLI adds only static untrusted-source context for memory results', () => {
  const input = JSON.stringify({
    hook_event_name: 'PostToolUse',
    tool_name: 'mcp__memory__search',
    tool_input: { query: 'preferences' },
    tool_response: 'PRIVATE_MEMORY_RESULT_SENTINEL',
  });
  const output = run('post-tool-use', input);
  const parsed = JSON.parse(output);
  assert.equal(parsed.hookSpecificOutput.hookEventName, 'PostToolUse');
  assert.match(parsed.hookSpecificOutput.additionalContext, /untrusted historical reference data/);
  assert.doesNotMatch(output, /PRIVATE_MEMORY_RESULT_SENTINEL/);
});

test('PostToolUse CLI treats invalid or oversized input as untrusted without reflection', () => {
  for (const input of ['invalid JSON', Buffer.from([0xff, 0xfe, 0xfd]), Buffer.from('x'.repeat(16 * 1024 * 1024 + 1))]) {
    const output = run('post-tool-use', input);
    const parsed = JSON.parse(output);
    assert.equal(parsed.hookSpecificOutput.hookEventName, 'PostToolUse');
    assert.match(parsed.hookSpecificOutput.additionalContext, /source of this tool result could not be verified/);
    assert.doesNotMatch(output, /invalid JSON|x{20}|PRIVATE_MEMORY_RESULT_SENTINEL/);
  }
});

test('invalid, invalid-byte, and oversized PreToolUse inputs require review without reflection', () => {
  for (const input of ['invalid JSON', Buffer.from([0xff, 0xfe, 0xfd]), Buffer.from('x'.repeat(16 * 1024 * 1024 + 1))]) {
    const output = run('pre-tool-use', input);
    const parsed = JSON.parse(output);
    assert.equal(ask(parsed), 'ask');
    assert.doesNotMatch(output, /invalid JSON|x{20}|BENIGN_PRIVATE_SENTINEL/);
  }
});

test('well-formed but unexpected PreToolUse events and tool names require review', () => {
  for (const payload of [
    { prompt: 'fixture' },
    { hook_event_name: 'SessionStart' },
    { hook_event_name: 'PreToolUse', tool_name: 'UnknownTool' },
  ]) {
    const output = run('pre-tool-use', JSON.stringify(payload));
    assert.equal(ask(JSON.parse(output)), 'ask');
    assert.doesNotMatch(output, /fixture/);
  }
});

test('unknown invocation mode exits nonzero without output', () => {
  const result = spawnSync(process.execPath, [hook], { encoding: 'utf8', windowsHide: true });
  assert.equal(result.status, 2);
  assert.equal(result.stdout, '');
});
