# ClaudeCode-Optimization

[English](#english) | [简体中文](#简体中文)

## English

A portable Claude Code workflow toolkit with **23 on-demand skills, 10 references, 1 read-only verifier agent, a keyword prompt router, a persistent-memory safety hook, optional collaboration rules, and an optional request-recovery gateway**.

Related toolkits: [Qoder-Optimization](https://github.com/liushikuan63/Qoder-Optimization) · [DSH-Optimization](https://github.com/liushikuan63/DSH-Optimization) · [Codex-Optimization](https://github.com/liushikuan63/Codex-Optimization). Each targets a different host; their rules, hooks, skills, and runtime behavior are not interchangeable.

This is not a backup of a user's entire configuration or a cross-client plugin. Default installation does not install or connect the recovery gateway. The package excludes running processes, models, providers, permissions, keys, MCP configuration, sessions, memories, logs, and private project data. The installer does not access the network, start a model or service, or modify other clients.

### Download and versions

| Version | Date | Highlights | Downloads |
| --- | --- | --- | --- |
| **v0.0.10 candidate** | 2026-12-13 | Revalidate memory trust and recovery, add eight routed Qoder triage groups, schema-v3 table coverage checks, and a bounded ASAR helper. The earlier refusal-triage base remains pinned to Qoder v0.4.2. The new Qoder v0.4.4 source delta is pinned to commit `f7c15213249753077a5277c25f992855f1596727` with 30 source-file SHA-256 values. The local core ZIP SHA-256 is `323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09`, covering 26 ZIP members and four source-only tests. Public core ZIP readback was verified at `2026-12-14T17:06:04Z` with matching bytes and SHA-256. This verification covers the core ZIP only. Auxiliary assets returned CDN HTTP 502 and remain unverified. Candidate links will resolve when this version is published. | [Sharing ZIP](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.10/ClaudeCode-Optimization-v0.0.10.zip) · [SHA-256](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.10/ClaudeCode-Optimization-v0.0.10.zip.sha256) · [Release notes](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/tag/v0.0.10) |
| v0.0.9 candidate | 2026-12-11 | Keep ordinary safe-completion requests out of refusal triage while preserving review of explicitly refused requests. These changes are carried forward in v0.0.10. This candidate was not separately published. | — |
| **v0.0.8** | 2026-12-11 | Mark recalled memory as untrusted, confirm recognized memory writes, and route requests for refusal review or repair triage to the relevant skill. | [Sharing ZIP](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.8/ClaudeCode-Optimization-v0.0.8.zip) · [SHA-256](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.8/ClaudeCode-Optimization-v0.0.8.zip.sha256) · [Release notes](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/tag/v0.0.8) |
| v0.0.7 | 2026-12-09 | Add an on-demand visual-parity skill for evidence-based comparisons across UI implementations. | [Sharing ZIP](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.7/ClaudeCode-Optimization-v0.0.7.zip) · [SHA-256](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.7/ClaudeCode-Optimization-v0.0.7.zip.sha256) · [Release notes](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/tag/v0.0.7) |
| v0.0.4 | 2026-12-08 | Preserve selected existing skill directories or payload files during installation with repeatable `--preserve-skill` and `--preserve-file`; add Node 22 CI checks on Windows and Ubuntu. | [Sharing ZIP](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.4/ClaudeCode-Optimization-v0.0.4.zip) · [SHA-256](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.4/ClaudeCode-Optimization-v0.0.4.zip.sha256) · [Release notes](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/tag/v0.0.4) |
| v0.0.3 | 2026-12-08 | Trace changes through affected user journeys, check existing feature maps, and re-verify confirmed corrections with explicit clean/updated/blocked outcomes. | [Sharing ZIP](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.3/ClaudeCode-Optimization-v0.0.3.zip) · [SHA-256](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.3/ClaudeCode-Optimization-v0.0.3.zip.sha256) · [Release notes](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/tag/v0.0.3) |
| v0.0.2 | 2026-12-02 | Refresh six workflow skills, add upgrade/release evidence guidance, and correct reference and installation metadata. | [Sharing ZIP](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.2/ClaudeCode-Optimization-v0.0.2.zip) · [SHA-256](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.2/ClaudeCode-Optimization-v0.0.2.zip.sha256) · [Release notes](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/tag/v0.0.2) |
| v0.0.1 | 2026-11-28 | Initial package: 20 skills, an opt-in recovery gateway, and a guarded installer with deterministic asset manifests. | [ZIP](https://github.com/liushikuan63/ClaudeCode-Optimization/archive/refs/tags/v0.0.1.zip) · [tar.gz](https://github.com/liushikuan63/ClaudeCode-Optimization/archive/refs/tags/v0.0.1.tar.gz) · [Release notes](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/tag/v0.0.1) |

To verify the latest published version, download its sharing ZIP and `.sha256` attachment from the release page and compare their SHA-256 values before extraction. The v0.0.9 candidate was not separately published. From an extracted package directory, run `npm run validate` and `npm test` before installation. The catalog records hashes for the managed files inside the package.

[Browse all version tags](https://github.com/liushikuan63/ClaudeCode-Optimization/tags) for source snapshots; select the ZIP or tar.gz link beside a tag. GitHub-generated source archives are separate from the verified sharing ZIP. Existing releases retain their original tags and assets.

### Asset manifests

- [INDEX.md](INDEX.md) is the entry point; [catalog.json](catalog.json) records the path, category, installation mode, byte size, and SHA-256 of each managed source file; [skills-manifest.json](skills-manifest.json) lists the on-demand skills and their files.
- [CHANGELOG.md](CHANGELOG.md) records changes by version.
- `scripts/asset-manifest.mjs` deterministically generates the manifests from the allowlist in `scripts/kit.mjs`. After changing package assets, run `npm run assets:write`, then `npm run validate`; `npm test` includes a stale-manifest regression test.
- The manifests do not hash themselves. The package validator includes both manifests in the overall package fingerprint. Installation modes distinguish default, explicitly optional, repository-only, and test-only files.
- v0.0.4 adds repeatable `--preserve-skill <name>` and `--preserve-file <package-path>` options for existing packaged targets, plus a Node 22 GitHub Actions check on Windows and Ubuntu. Selected skill directories retain all contents. A selected file must be an existing regular file named by the package payload allowlist. Other payload and settings-hook entries follow the normal install path.
- v0.0.3 updated `verify-before-claim` with change-scoped journey coverage, existing-map drift checks, re-verification after confirmed corrections, and explicit result states. Its sharing ZIP and archive SHA-256 are attached to the release. The repository had no remote CI at v0.0.3.
- v0.0.2 added a frozen sharing ZIP and archive SHA-256 attachment; release notes record source identity and verification coverage. v0.0.1 remains source-archive-only.

### Compatibility

- Node.js **22+**; built-in modules only, with no third-party dependencies or `npm install` requirement.
- The receiving Claude Code host must support command hooks in **`command` + `args` exec form**. The package uses `onFailure: block` on its memory `PreToolUse` hook, which requires Claude Code **2.1.295 or newer** for the documented fail-closed behavior. Older hosts may ignore this behavior and are not covered by that guarantee. See the [official hooks contract](https://code.claude.com/docs/en/hooks).
- Installation uses the current Node executable path. Re-preview and verify installation if Node or the configuration directory moves.
- Desktop, CLI, and IDE hosts may expose different capabilities. Skills use only tools available in the active host; Browser, PR monitoring, MCP, and desktop control are not guaranteed.
- Isolated tests do not prove that the receiving host loaded a skill or dispatched a hook.

### Installation

Extract the sharing ZIP into a fresh directory, or use a clean checkout of the version tag. The validator checks every file against the package allowlist, including untracked files. Keep test caches and ZIPs outside this directory. The installation target is the **user-level configuration root**.

#### 1. Validate and test

```powershell
node .\scripts\validate.mjs
```

```powershell
npm test
```

`npm run validate` checks the 68-file package allowlist, metadata for 23 skills, 25 local references, routing, verifier-tool boundaries, common credential patterns, source-machine paths, and manifest freshness. It does not run the gateway. This scan cannot prove that no secret exists; review all files before sharing.

#### 2. Preview without writing

```powershell
node .\scripts\install.mjs
```

The default target is `CLAUDE_CONFIG_DIR`, or `~/.claude` when unset. Preview reports the target, proposed additions/updates, and warnings without creating a directory or backup.

To preview against a separate directory:

```powershell
node .\scripts\install.mjs --config-dir ..\cc-kit-demo-config
```

#### 3. Apply after confirming the target

Stop other processes that may concurrently edit the same configuration files, then run:

```powershell
node .\scripts\install.mjs --apply
```

To apply to the isolated demo directory:

```powershell
node .\scripts\install.mjs --config-dir ..\cc-kit-demo-config --apply
```

`--config-dir` takes precedence over the environment variable. In PowerShell, quote a path with spaces or special characters as one argument. The installer does not move existing configuration or change environment variables.

#### Optional rules and conflicts

`CLAUDE.md` is not installed by default, so language and collaboration preferences do not silently become recipient rules. Review [the optional template](rules/CLAUDE.md) and explicitly preview or apply it:

```powershell
node .\scripts\install.mjs --with-rules
```

```powershell
node .\scripts\install.mjs --with-rules --apply
```

Rules are merged once inside the `cc-workflow-kit:begin/end` markers while preserving recipient text. Modified same-name skills, agents, hooks, or rule blocks are rejected by default. Only after reviewing the diff, use `--replace` to replace targets explicitly listed by the package:

```powershell
node .\scripts\install.mjs --replace --with-rules
```

```powershell
node .\scripts\install.mjs --replace --with-rules --apply
```

`--replace` does not remove files outside the package allowlist and does not authorize publishing, committing, deployment, or other actions.

To keep a customized packaged skill directory while installing all other payload files, pass `--preserve-skill` once per skill name. Only names from this package are accepted, and each requested `skills/<name>/` directory must already exist. The entire directory is preserved and listed in the install report; a missing directory or a file in place of the directory stops planning before writes.

To retain one customized payload file, pass its exact package-relative path with `--preserve-file`. The installer accepts only paths in the package payload allowlist and requires an existing regular-file target. Missing targets, directories, symbolic links, traversal strings, and other paths stop planning before writes. The option is repeatable. `--replace` does not override explicitly preserved files.

```powershell
node .\scripts\install.mjs --preserve-skill request-recovery --preserve-skill development-delivery --apply
node .\scripts\install.mjs --preserve-skill request-recovery --preserve-skill development-delivery --preserve-file hooks/local-habits.mjs --apply
```

Preservation applies only to selected skill directories and files. Conflicts on other package files and settings still follow the normal checks, and `--replace` retains its existing behavior for non-preserved targets.

### Optional request-recovery gateway

The recovery runtime is not installed by default. Preview the opt-in files first:

```powershell
node .\scripts\install.mjs --with-recovery
```

After reviewing the changes, apply them explicitly:

```powershell
node .\scripts\install.mjs --with-recovery --apply
```

This option only copies `extensions/request-recovery/gateway.mjs` and its guide. It adds no additional `SessionStart` hook or process, and changes no model, provider, CC Switch setting, or credentials. The standard installation already registers the static memory-safety reminder. You must start the gateway manually and explicitly supply a local HTTP upstream and unused listener port; it binds only to loopback. Recovery summaries send conversation history to that same upstream and may incur cost; local checkpoints and diagnostics may be sensitive. Default retries are bounded; continuing retries require explicit opt-in. See the [gateway guide](payload/extensions/request-recovery/README.md) for installation and privacy boundaries.

### Installation behavior and recovery

- The installer checks the complete package, all target files, UTF-8 JSON, and hook field shapes before writing. Inputs and generated files over 8 MiB are rejected before backup or writes; reversed, missing, or duplicate rule markers are rejected. Path traversal, symlinks, junctions, and multiply hard-linked targets are refused.
- Identical files are skipped. Other `settings.json` fields, events, and hooks are preserved. Normal installation adds or updates the `UserPromptSubmit` router, a static `SessionStart` reminder, a `PreToolUse` hook matched to `Write|Edit|Bash|PowerShell|NotebookEdit|mcp__.*`, and a `PostToolUse` hook matched to `Read|mcp__.*`. The memory `PreToolUse` hook uses `onFailure: block` and a 3-second timeout. Command hooks use executable and argument arrays without shell invocation. It starts no service. `--with-recovery` adds only two inert files.
- Existing skill directories named by `--preserve-skill` are omitted from the payload plan and reported separately; all remaining payload files and the normal settings hook are still planned and checked.
- Existing payload files named by `--preserve-file` are omitted from the payload plan and reported separately. Exact allowlist matching and target type checks occur before any writes.
- Existing `disableAllHooks` and managed-hook restrictions are not overridden; the installer warns rather than escalating permissions to enable itself.
- Before modifying an existing file, original bytes are saved under `backups/cc-workflow-kit-timestamp-random/` beneath the target configuration root and verified by SHA-256. Backups mirror relative paths and may contain sensitive settings: **never commit or upload them**. Windows ACLs are inherited from the containing directory; use a protected configuration location.
- Settings are written last. Existing files use same-directory staging and atomic replacement; new files use exclusive creation. Changes in file content or identity stop the operation.
- **This is not a cross-file atomic transaction and does not lock concurrent writers.** A filesystem race remains between checking and replacement, so do not install while another writer is active. Runtime failures may leave some files written; the error reports `written`, `attempted`, and `backupDir` without blindly overwriting later changes during rollback.
- Before restoring, compare current files with the report, preserve changes made by other sessions, and restore only the necessary files from their matching backups. Newly created files have no previous version; do not delete the whole directory.
- The installer does not prune old recovery points. Retention guidance in the `backup-retention` skill is not an active cleanup service.

### Skills and review agent

| Area | Skills |
| --- | --- |
| Evidence, continuity, and file safety | `verify-before-claim`, `continuation-audit`, `safe-text`, `backup-retention`, `memory-safety` |
| Request boundaries | `benign-request-triage` |
| Recovery, APIs, databases, and backend | `request-recovery`, `api-contracts`, `database-safety`, `spring-mybatis`, `rust-engineering` |
| Browser and performance | `browser-e2e`, `frontend-a11y`, `visual-detail`, `visual-parity`, `performance-evidence` |
| Engineering workflow and delivery | `windows-project-workflow`, `github-ci-evidence`, `development-delivery`, `parallel-work` |
| Planning, docs, and capability maintenance | `plan-review`, `docs-workflow`, `capability-maintenance` |

The [read-only verifier agent](payload/agents/runtime-truth-verifier.md) can inspect current evidence but cannot authorize fixes, write files, start services, or call paid models for the main agent. Listing a tool does not grant additional permission.

### Task retrospectives (unreleased)

Ask “Run a retrospective on this task”, “Run harness self-evolution”, or use `/capability-maintenance`. The [skill and input example](payload/skills/capability-maintenance/SKILL.md) apply the [Harness² method](https://github.com/google-research/harness2/tree/6868817518876de8fd170c6a8354daca273b6191) to a controlled replay. From the skill directory, pipe bounded JSON into `node scripts/compare-probes.cjs` to compare a baseline and candidate workflows on the same task and checks, replay any proposed combination, and check reviewed history with `--recall` so a regression or retraction blocks reuse. For full recursive self-evolution checks, run `node scripts/harness-evolve.cjs` (`--audit-surface`, `--check-leakage`, `--recursion`, `--blind-select`, `--reflect`, `--library-index`, and `--selftest`) to verify 8-component surface budgets, leakage/injection tripwires, parallel/sequential recursion ledgers, SHA-1 seeded blind selection, `confounded`/`NO_ENTRY` anti-poisoning reflection, and prefix-causal experience library indexing. Both helpers are read-only and return suggestions only; saving evidence or changing rules requires existing authorization and review.

### Hook boundaries

[payload/hooks/local-habits.mjs](payload/hooks/local-habits.mjs) derives skill paths from its installation location, matches prompt keywords, and emits at most **2** skill-path hints. It only accepts `UserPromptSubmit`, limits stdin to 1 MiB and prompts to 65,536 UTF-16 code units, and exits silently for unrelated, invalid, or oversized input. It does not echo prompts, persist state, read sessions, approve actions, or act as a security gate.

The `benign-request-triage` skill is discoverable by its Claude Code description or explicit `/benign-request-triage` invocation. Its narrow prompt routes emit a static path hint for explicit refusal-review concerns in Chinese and English, including natural follow-ups about an earlier refusal. Safe-completion wording alone does not route an ordinary task. Permission and connection failures do not route to over-refusal triage unless the prompt separately expresses a model-refusal concern. It ignores quoted text, code and quoted-line content, so ordinary translation or explanation of refusal terms does not trigger it. The skill separates model refusal, platform or service controls, tool permissions, missing context and connection failures. It follows the active host policy, treats quoted material as data, and checks source, actual operation, real-world impact and authorization. The route only advertises a skill path and does not override a refusal or bypass a host control.

An explicit repair-triage request routes to `verify-before-claim`, leaving the second hint available for a matching specialist. The skill uses the [repair-contract reference](payload/skills/verify-before-claim/references/repair-contract.md) to document evidence for the cause, assess recovery within the user's authorization, and check the result through the affected caller.

[payload/hooks/memory-safety.mjs](payload/hooks/memory-safety.mjs) emits a static `SessionStart` reminder that treats auto memory as untrusted historical data. Its `PreToolUse` handler asks before `Write`, `Edit`, or `NotebookEdit` calls targeting the standard memory tree, the package's `CLAUDE_AUTO_MEMORY_DIR` or `CLAUDE_MEMORY_DIR` overrides, or `autoMemoryDirectory` in the user settings and current project settings files that this hook explicitly checks. Each candidate settings file is read twice with bounded byte, file identity, and path-chain checks. Malformed, unsafe, changing, or otherwise uncertain settings require review on relevant writes or recalled results. This lookup does not resolve managed settings, `--settings`, or every settings source used to compute Claude Code's effective configuration. The hook also asks for Bash and PowerShell commands with recognizable write operations that mention a memory path. For MCP, clearly identified search/read operations are allowed, while writes, imports, deletes, unknown operations, uncertain settings, configured memory targets with unknown operations, and incomplete scans require review. Composite MCP scanning parses nested JSON and recognizable Base64-encoded JSON within fixed string-count, nesting-depth, and string-length bounds. Malformed, oversized, invalid-byte, or unexpected pre-tool input asks without echoing input. A `PostToolUse` hook adds fixed untrusted-source context after identified memory reads and returns a generic untrusted-source context when a matching result cannot be classified. The hook opens no memory files or session history, does not inspect or echo tool-result or proposed-body contents, and does not retain hook input.

Shell commands are recognized by bounded heuristics. Bash or PowerShell writes to unconfigured paths without memory indicators, MCP tools that hide their target from the tool name and input, custom memory roots found only in other settings layers, application-managed persistence outside the matched tools, and actual host hook dispatch are outside the verified guard boundary. `PostToolUse` is a success event. `PostToolUseFailure` excludes permission denial and pre-execution validation failures. `PermissionDenied` is limited to auto-mode classification. `UserPromptExpansion` handles slash commands and skills. Coverage for `@file` references requires separate verification. `PreSkillShellCommand`, available from Claude Code 2.1.332, is outside this package's registered event set. The session reminder depends on model adoption.

The Qoder adaptation map covers eight triage groups, memory provenance and archive recovery, schema-v3 UI measurements, and ASAR inspection. Claude's implementation uses its own settings reader and registered command hooks. Qoder's SQLite transaction scans, Continuity and Context Governor storage, archive batch manifests, and EXDEV recovery belong to Qoder runtime components. They remain outside the Claude package's runtime and acceptance claims. The optional Claude request-recovery gateway follows its separately documented protocol and authorization boundaries.

Keyword hints are discovery aids: they may miss a skill or show only the first two matches. They do not replace main-agent judgment or the Skill tool. Silent pass-through on invalid input is limited to this non-authorizing index hint and must not be reused as a fail-open security gate.

After installation, open a new receiving-host session and verify trust settings, skill discovery, and dispatch for `UserPromptSubmit`, `SessionStart`, `PreToolUse`, and `PostToolUse`. Observe a memory write confirmation and the handling of recalled material in that session. Isolated installation exercises the scripts directly.

### Verification coverage

Prompt-router tests cover Chinese and English positive and negative routes for the eight Qoder triage groups, Harness² retrospective/self-evolution phrases, existing skill routes, refusal boundaries, and ordinary-topic controls. Offline `harness-evolve.cjs` tests cover all six analyzer modes, `--selftest`, duplicate/malformed input rejection (exit 2), and no-secret-echo guarantees. Adaptation tests verify source-to-host mappings, MIT attribution, memory recovery requirements, route targets, and candidate pin state. UI contract tests cover independent coverage, `PASS`, `FAIL`, `INCONCLUSIVE`, `NOT_APPLICABLE`, malformed schemas, and CLI boundaries. The ASAR helper self-test uses a bounded isolated fixture and removes it after execution. Memory-safety and installer tests cover path scoping, settings identity/content rechecks, confirmation, zero-write previews and conflicts, idempotent installation, recovery points, and interruption boundaries. Offline gateway tests cover 41 scenarios. Tests use temporary paths containing Chinese, spaces, dollar signs, apostrophes, and `&`, and execute the exact configured executable/argv.

The GitHub Actions workflow runs the Node 22 test and package validation commands on Windows and Ubuntu for `main`, version tags, and pull requests. Permission denial and interruption are deterministic fault injections; they do not establish behavior across every OS ACL, power loss, or filesystem. Professional-project end-to-end verification remains untested.

### Repository layout

- `payload/skills/`: 23 skills and 10 references, including four browser references, two delivery references, memory recovery guidance, an eight-group Qoder adaptation map, and repair/refusal references.
- `payload/extensions/request-recovery/`: optional local gateway and guide, not installed by default; offline gateway tests are not installed into user configuration.
- `payload/agents/`: read-only verifier agent.
- `payload/hooks/`: prompt router, memory-safety handler, and isolated tests; tests are not installed.
- `rules/CLAUDE.md`: explicitly optional rules template.
- `INDEX.md`, `CHANGELOG.md`, `catalog.json`, `skills-manifest.json`, `notices/`: overview, release history, per-file asset catalog, skills manifest, and third-party notices.
- `scripts/`: installer, allowlist, asset-manifest generator, and validator.
- `.github/workflows/validate.yml`: Node 22 test and package-validation gate for Windows and Ubuntu.
- `tests/`: isolated installation and failure-boundary tests.

This repository has no general open-source license for its original content. The adapted `benign-request-triage` skill credits Qoder-Optimization and carries its full MIT notice in the [sharing package](notices/LICENSE-qoder-benign-request-triage.txt) and [installed skill reference](payload/skills/benign-request-triage/references/research-notes.md). Public visibility alone does not grant redistribution rights to other content. The package excludes private executors from other clients, long-term history, and unverified dependencies.

## 简体中文

可迁移的 Claude Code 工程协作能力包，包含 **23 个按需技能、10 篇参考、1 个只读复核代理、关键词提示路由、持久记忆安全 hook、可选协作规则，以及一个可选的请求恢复网关**。

相关分享包：[Qoder-Optimization](https://github.com/liushikuan63/Qoder-Optimization) · [DSH-Optimization](https://github.com/liushikuan63/DSH-Optimization) · [Codex-Optimization](https://github.com/liushikuan63/Codex-Optimization)。这些仓库面向不同宿主，规则、hook、技能和运行时能力不可直接互换。

这不是整个用户配置目录的备份，也不是跨客户端插件。默认安装不启动或接入请求恢复网关；包中不含用户当前运行进程、模型、供应商、权限、密钥、MCP、会话、记忆、日志或私人项目资料。安装器不联网，不启动模型或服务，不修改其他客户端。

## 下载与版本

| 版本 | 日期 | 主要内容 | 下载 |
| --- | --- | --- | --- |
| **v0.0.10 候选** | 2026-12-13 | 复验记忆信任与恢复，适配八类 Qoder 分诊，增加 schema v3 表格 coverage 断言与有界 ASAR 工具。先前误拒分诊基线仍固定到 Qoder v0.4.2。本轮 Qoder v0.4.4 来源差异已固定到提交 `f7c15213249753077a5277c25f992855f1596727`，30 个源码文件 SHA-256 对应核心 ZIP 的 26 个成员和 4 个 source-only 测试文件。本地核心 ZIP SHA-256 为 `323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09`，公开核心 ZIP 已于 `2026-12-14T17:06:04Z` 完成字节和 SHA-256 回读验证。验证范围仅为核心 ZIP，auxiliary assets 返回 CDN HTTP 502，仍未验证。该版本发布后，下列候选链接生效。 | [分享 ZIP](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.10/ClaudeCode-Optimization-v0.0.10.zip) · [SHA-256](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.10/ClaudeCode-Optimization-v0.0.10.zip.sha256) · [发布说明](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/tag/v0.0.10) |
| v0.0.9 候选 | 2026-12-11 | 收窄常规安全完成请求的误拒分诊路由，保留明确关联先前拒答的复核。变更随 v0.0.10 交付，该候选未单独发布。 | — |
| **v0.0.8** | 2026-12-11 | 对召回记忆标注不可信来源，对识别出的记忆写入要求确认，并按需路由误拒复核和修复分诊。 | [分享 ZIP](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.8/ClaudeCode-Optimization-v0.0.8.zip) · [SHA-256](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.8/ClaudeCode-Optimization-v0.0.8.zip.sha256) · [发布说明](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/tag/v0.0.8) |
| v0.0.7 | 2026-12-09 | 新增按需加载的视觉等价技能，用于基于证据比较 UI 迁移前后差异。 | [分享 ZIP](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.7/ClaudeCode-Optimization-v0.0.7.zip) · [SHA-256](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.7/ClaudeCode-Optimization-v0.0.7.zip.sha256) · [发布说明](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/tag/v0.0.7) |
| v0.0.4 | 2026-12-08 | 新增可重复的 `--preserve-skill` 与 `--preserve-file`，保留指定的既有技能目录或 payload 文件；增加 Windows 与 Ubuntu 上的 Node 22 CI 门禁。 | [分享 ZIP](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.4/ClaudeCode-Optimization-v0.0.4.zip) · [SHA-256](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.4/ClaudeCode-Optimization-v0.0.4.zip.sha256) · [发布说明](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/tag/v0.0.4) |
| v0.0.3 | 2026-12-08 | 按变更追踪受影响的用户旅程与既有特性地图，修正后复验，并明确 clean/updated/blocked 结果。 | [分享 ZIP](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.3/ClaudeCode-Optimization-v0.0.3.zip) · [SHA-256](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.3/ClaudeCode-Optimization-v0.0.3.zip.sha256) · [发布说明](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/tag/v0.0.3) |
| v0.0.2 | 2026-12-02 | 更新 6 个工作流技能，补齐升级/发布证据参考，并修正引用清单和安装模式元数据。 | [分享 ZIP](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.2/ClaudeCode-Optimization-v0.0.2.zip) · [SHA-256](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/download/v0.0.2/ClaudeCode-Optimization-v0.0.2.zip.sha256) · [发布说明](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/tag/v0.0.2) |
| v0.0.1 | 2026-11-28 | 首个分享包：20 个技能、可选请求恢复网关，以及带确定性资产清单的防护型安装器。 | [ZIP](https://github.com/liushikuan63/ClaudeCode-Optimization/archive/refs/tags/v0.0.1.zip) · [tar.gz](https://github.com/liushikuan63/ClaudeCode-Optimization/archive/refs/tags/v0.0.1.tar.gz) · [发布说明](https://github.com/liushikuan63/ClaudeCode-Optimization/releases/tag/v0.0.1) |

校验最新正式版本时，从发布页下载其分享 ZIP 和对应的 `.sha256` 附件，解压前比较 ZIP 的 SHA-256。v0.0.9 候选未单独发布。在解包目录运行 `npm run validate` 和 `npm test` 后再安装。资产清单记录包内各受管文件的哈希。

[浏览全部版本标签](https://github.com/liushikuan63/ClaudeCode-Optimization/tags)可查看源码快照，在标签旁选择 ZIP 或 tar.gz 下载。GitHub 自动生成的源码归档与验收过的分享 ZIP 是不同下载物。已有发布会保留原来的标签与附件。

## 清单与资产管理

- [INDEX.md](INDEX.md) 是入口索引；[catalog.json](catalog.json) 为所有受管源文件记录路径、类型、安装模式、字节数和 SHA-256；[skills-manifest.json](skills-manifest.json) 独立列出按需技能及其文件。
- [CHANGELOG.md](CHANGELOG.md) 按版本列出变更。
- 清单由 `scripts/asset-manifest.mjs` 从 `scripts/kit.mjs` 的白名单确定性生成。新增、删除或变更包资产后，运行 `npm run assets:write` 更新，再运行 `npm run validate` 检查清单、引用和整体包指纹；`npm test` 含陈旧清单拒绝回归。
- 清单不自引用自身哈希；包校验器会把两个清单也纳入整体内容指纹。清单中的安装模式区分默认复制、显式可选、仓库维护和仅测试资产。
- v0.0.4 增加可重复的 `--preserve-skill <name>` 与 `--preserve-file <package-path>`，保留已存在的包内技能目录或 payload 文件，并新增在 Windows 和 Ubuntu 上运行 Node 22 测试与包校验的 GitHub Actions 工作流。文件仅接受包 payload 白名单中的精确相对路径，且目标必须是已存在的普通文件；其余 payload 和 settings hook 仍按常规流程处理。
- v0.0.3 更新 `verify-before-claim`，增加按变更范围的旅程覆盖、既有地图漂移核对、修正后的复验及明确的结果状态。分享 ZIP 与归档级 SHA-256 附件随发布提供。v0.0.3 时仓库尚无远程 CI。
- v0.0.2 新增冻结的分享 ZIP 与归档级 SHA-256 附件；发布说明记录源码身份与验收范围。v0.0.1 仍仅提供源码归档。

## 环境与兼容性

- Node.js **22+**；使用内置模块，无第三方依赖，无需运行 `npm install`。
- 接收方 Claude Code 必须支持 command hook 的 **`command` + `args` exec form**。本包为记忆 `PreToolUse` hook 配置 `onFailure: block`，其文档中的故障阻断行为要求 Claude Code **2.1.295 或更新版本**。较旧宿主忽略该行为时，匹配工具调用仍可能在 hook 故障后继续。参见 [官方 hooks 契约](https://code.claude.com/docs/en/hooks)。
- 安装时使用当前 Node 的真实可执行路径；Node 或配置目录迁移后，应从新位置重新预演、核对并安装。
- Claude Desktop、CLI 与 IDE 宿主能力可能不同。技能只复用当前宿主实际提供的工具，不保证每个宿主都有 Browser、PR monitor、MCP 或桌面操作能力。
- 自动测试使用隔离临时目录，不应把磁盘安装、脚本直测当作 Claude 宿主已加载/已派发的证据。

## 安装

将分享 ZIP 解压到新目录，或使用版本标签的干净检出。校验器会逐个检查目录内的文件，包括未跟踪文件。请将测试缓存和 ZIP 存放在该目录之外。安装目标为**用户级配置根目录**。

### 1. 校验包与运行测试

```powershell
node .\scripts\validate.mjs
```

```powershell
npm test
```

- `npm run validate` 校验 68 个包文件白名单、23 个技能的元数据、25 条本地引用、路由清单、代理工具边界、常见凭据格式和源机器路径，并检查机器可读清单是否过期。不会运行网关。该扫描不是“绝无秘密”的证明，分享前仍应审查全部文件。

### 2. 只读预演

```powershell
node .\scripts\install.mjs
```

默认目标为 `CLAUDE_CONFIG_DIR`；未设置时为用户主目录下 `.claude`。预演输出目标、拟新增/更新文件和警告，不创建目录、不写备份。

可先使用一个独立目录演练：

```powershell
node .\scripts\install.mjs --config-dir ..\cc-kit-demo-config
```

### 3. 确认目标后应用

安装前停止其他会并发修改同一配置文件的操作。以下命令会写入目标用户配置：

```powershell
node .\scripts\install.mjs --apply
```

独立目录演练的应用命令：

```powershell
node .\scripts\install.mjs --config-dir ..\cc-kit-demo-config --apply
```

`--config-dir` 优先于环境变量。路径含空格或特殊字符时，在 PowerShell 中将整个路径作为一个引号参数传入。安装器不会移动现有配置或改变环境变量。

### 可选规则与冲突处理

默认不安装 `CLAUDE.md`，语言和个人协作偏好不会自动成为接收者规则。需要时先审阅 [可选模板](rules/CLAUDE.md)，再显式选择：

```powershell
node .\scripts\install.mjs --with-rules
```

```powershell
node .\scripts\install.mjs --with-rules --apply
```

规则追加在 `cc-workflow-kit:begin/end` 标记块中，保留接收者原文；重复安装不重复追加。已修改的同名技能、代理、hook 或规则块默认拒绝，整批预检失败时零写入。审查差异后确实需要替换，才使用：

```powershell
node .\scripts\install.mjs --replace --with-rules
```

```powershell
node .\scripts\install.mjs --replace --with-rules --apply
```

`--replace` 只允许替换包内明确列出的目标，不删除未列出的文件；不意味着重新授权发布、提交、部署或执行其他动作。

需要在继续安装其他 payload 时保留某个已定制的技能目录，可按技能名称重复传入 `--preserve-skill`。只接受本包列出的技能名，且对应的 `skills/<name>/` 目录必须已经存在。整个目录会保持原样，并在安装报告中单独列出；目录不存在或目标是文件时，会在写入前停止计划。

只保留一个已定制的 payload 文件时，可传入其精确包内相对路径 `--preserve-file`。路径必须属于本包 payload 白名单，目标必须是已存在的普通文件。目标缺失、为目录或符号链接，以及路径穿越或其他未知路径，都会在写入前停止计划。该选项可重复使用，`--replace` 也不会覆盖显式保留的文件。

```powershell
node .\scripts\install.mjs --preserve-skill request-recovery --preserve-skill development-delivery --apply
node .\scripts\install.mjs --preserve-skill request-recovery --preserve-skill development-delivery --preserve-file hooks/local-habits.mjs --apply
```

保留选项只作用于显式指定的技能目录和 payload 文件。代理、其他 hook 或 settings 冲突仍按原有检查处理；与 `--replace` 同时使用时，保留目标仍跳过，其他目标沿用既有替换语义。

## 可选请求恢复网关

默认预演与应用都不安装请求恢复运行时。明确选择时先预演：

```powershell
node .\scripts\install.mjs --with-recovery
```

检查差异后再应用：

```powershell
node .\scripts\install.mjs --with-recovery --apply
```

该选项只额外复制 `extensions/request-recovery/gateway.mjs` 和随附说明；不会再添加 `SessionStart` hook 或启动进程，也不改动模型、供应商、CC Switch、凭据。常规安装已注册静态的记忆安全提醒。网关仍须由你手动启动并显式提供本地 HTTP 上游地址和未占用监听端口；它只绑定回环地址。恢复摘要会把历史对话发给同一上游并可能产生额外费用，本地检查点/诊断信息也可能敏感。默认重试有界，持续重试必须显式启用。安装和隐私边界见[网关说明](payload/extensions/request-recovery/README.md)。

## 安装行为与恢复

- 先检查完整包、所有目标文件、UTF-8 JSON 和 hooks 字段结构，再进行写入。输入与生成后的每个文件均不得超过 8 MiB，超限在创建恢复点或写入前拒绝；逆序、缺失或重复的规则标记也会拒绝。拒绝路径越界、符号链接、目录联接和多硬链接目标。
- 同字节文件跳过，`settings.json` 的其他字段、其他事件与 hook 会合并保留。常规安装新增或更新 `UserPromptSubmit` 路由、静态 `SessionStart` 提醒、匹配 `Write|Edit|Bash|PowerShell|NotebookEdit|mcp__.*` 的 `PreToolUse` hook，以及匹配 `Read|mcp__.*` 的 `PostToolUse` hook。记忆 `PreToolUse` 配置 `onFailure: block` 和 3 秒超时，command hook 使用 executable 与参数数组执行。`--with-recovery` 额外复制两个惰性文件。
- `--preserve-skill` 指定的既有技能目录不会进入 payload 计划，会在报告中单独列出；其余 payload 与常规 settings hook 仍照常检查和安装。
- `--preserve-file` 指定的既有 payload 文件不会进入计划，会在报告中单独列出；通过精确白名单和文件类型检查后才继续任何写入。
- 不取消现有 `disableAllHooks` 或受管理 hook 限制；输出警告，但不会为“启用”而提升权限。
- 每次修改已有文件前，在目标配置根 `backups/cc-workflow-kit-时间戳-随机值/` 保存原始字节并校验 SHA-256。目录保留相同相对路径，含敏感设置时备份也同样敏感，**不要提交或上传备份**。Windows 权限沿用所在目录 ACL；请选择受保护的配置位置。
- settings 最后写入；已有文件使用同目录暂存与原子替换，新文件使用独占创建。检测到预像或对象身份变化就停止。
- **这不是跨文件原子事务，也不提供并发写入锁。** 检查与替换间仍有文件系统竞态窗口，不应与其他写者同时安装。运行时故障可能留下部分已写文件；错误报告包含 `written`、`attempted` 和 `backupDir`，不会盲目回滚覆盖后来修改。
- 恢复前先比较当前文件与本次报告，保住其他会话的新改动，再从对应备份恢复需要的文件。新建文件没有旧版本，不要按目录整体删除。
- 安装器不自动清理历史恢复点；`backup-retention` 技能中的保留政策是任务指导，不是已启动的清理服务。

## 能力清单

| 分类 | 技能 |
| --- | --- |
| 证据、接续与文件安全 | `verify-before-claim`、`continuation-audit`、`safe-text`、`backup-retention`、`memory-safety` |
| 请求边界 | `benign-request-triage` |
| 请求恢复、API、数据库与后端 | `request-recovery`、`api-contracts`、`database-safety`、`spring-mybatis`、`rust-engineering` |
| 浏览器与性能 | `browser-e2e`、`frontend-a11y`、`visual-detail`、`visual-parity`、`performance-evidence` |
| 工程组织与交付 | `windows-project-workflow`、`github-ci-evidence`、`development-delivery`、`parallel-work` |
| 方案、文档与能力维护 | `plan-review`、`docs-workflow`、`capability-maintenance` |

[只读复核代理](payload/agents/runtime-truth-verifier.md) 可以检查当前证据，但不能替主线授权修复、写入、启动服务或付费模型请求；配置中列出的工具并不自动扩大权限。

## 任务复盘与自进化（未发布）

输入“请复盘这次失败并提炼可复用经验”、“运行表面预算审计”或 `/capability-maintenance`。[技能与输入示例](payload/skills/capability-maintenance/SKILL.md)借鉴 [Harness²](https://github.com/google-research/harness2/tree/6868817518876de8fd170c6a8354daca273b6191)，在同一任务、同一验收集上对照基线和候选流程。进入技能目录，向 `node scripts/compare-probes.cjs` 传入 JSON，候选互补时独立复测组合，加 `--recall` 回查同域回归与撤回记录。执行完整的递归自进化校验时，运行 `node scripts/harness-evolve.cjs`（`--audit-surface`、`--check-leakage`、`--recursion`、`--blind-select`、`--reflect`、`--library-index` 及 `--selftest`），离线核验 8 组件表面预算、泄露/注入绊线、并行与顺序递归台账、确定性盲选、`confounded`/`NO_ENTRY` 反毒化反思以及前缀因果域经验索引。两个脚本均为只读并仅输出建议，保存证据与调整规则须核实授权并复核。

## Hook 边界

[local-habits.mjs](payload/hooks/local-habits.mjs) 从自身安装位置推导技能路径，匹配提示中的关键词，最多输出 **2 个**技能路径索引。只接收 `UserPromptSubmit`，限制 stdin 为 1 MiB、提示为 65,536 个 UTF-16 code units；无关、坏输入或超限输入静默退出。它不回显用户提示、不保存状态、不读取会话、不批准操作，也不是安全拦截器。

Claude Code 可根据 `benign-request-triage` 技能描述按需发现该技能，也可显式输入 `/benign-request-triage`。路由器对明确的中英文拒答复核疑虑和自然语言追问提供静态路径索引，例如要求复核较早对某项请求的拒绝。只有同时提出模型拒答疑虑时，权限或连接失败才会进入误拒分诊。路由前会忽略引用、代码及引用行中的词语。技能区分模型拒答、平台或服务控制、工具权限、上下文缺失与连接故障，把引用内容视为数据，核对来源、实际操作、现实影响和授权，并遵循当前宿主策略。

明确提出修复分诊时，路由器优先提示 `verify-before-claim`，并保留一个位置给匹配的专项技能。其[修复分诊参考](payload/skills/verify-before-claim/references/repair-contract.md)说明如何核实根因、在已有授权内执行可逆恢复，以及从受影响调用方验收修复。

[memory-safety.mjs](payload/hooks/memory-safety.mjs) 在 `SessionStart` 输出静态提醒，把 auto memory 作为不可信历史资料。在 `PreToolUse` 中，目标位于标准记忆目录、本包的 `CLAUDE_AUTO_MEMORY_DIR` 或 `CLAUDE_MEMORY_DIR` 环境覆盖，或 hook 明确检查的用户和当前项目设置文件里的 `autoMemoryDirectory` 时，`Write`、`Edit`、`NotebookEdit` 要求确认。每个候选设置文件通过两次有界读取复验字节、文件身份和路径链。设置损坏、路径不安全、发生变化或存在其他不确定性时，相关写入和召回结果要求复核。托管设置、`--settings` 及宿主其他有效设置来源的解析仍在覆盖范围之外。hook 也检查带有可识别写入行为且提及记忆路径的 Bash/PowerShell 命令。MCP 中明确识别的搜索和读取操作放行，写入、导入、删除、未知操作、设置不确定、记忆目标但无法判定操作，以及超出有界扫描范围的输入要求复核。复合 MCP 扫描会在固定数量、深度和长度限制内解析嵌套 JSON 与可识别的 Base64 JSON。输入缺失、过长、非法字节或意外事件也要求复核。`PostToolUse` 对识别出的记忆读取结果加入固定的不可信来源上下文，无法分类的匹配结果收到通用不可信提示。hook 的文件读取范围限于设置元数据，工具返回正文和拟写内容按输入保密边界处理。

Shell 命令识别使用有界启发式。写入到未配置且未明确标记为记忆的 Bash/PowerShell 路径、工具名和输入都隐藏目标的 MCP 调用、仅来自其他设置层的自定义记忆路径、未经过匹配工具的应用内部持久化，以及宿主是否实际派发 hook，都在已验证防护范围之外。`PostToolUse` 是成功事件。`PostToolUseFailure` 的覆盖范围排除权限拒绝和执行前校验失败。`PermissionDenied` 限于 auto-mode 分类。`UserPromptExpansion` 面向 slash command 和技能展开，`@file` 引用覆盖仍待单独验证。`PreSkillShellCommand` 从 Claude Code 2.1.332 起提供，本包当前注册清单没有该事件。SessionStart 提醒的效果依赖模型采纳。

Qoder 适配映射覆盖八类分诊、记忆来源与归档恢复、schema v3 UI 量测和 ASAR 检查。Claude 实现沿用自身的设置读取器和已注册 command hook。Qoder 的 SQLite 事务扫描、Continuity 与 Context Governor 存储、归档批次清单和 EXDEV 恢复属于 Qoder 运行时组件，位于 Claude 包的运行时及验收声明范围之外。Claude 可选请求恢复网关沿用其单独说明的协议与授权边界。

关键词提示只是发现入口：可能漏报或优先匹配前两个技能，不能替代主线判断或正式 Skill 工具。孤立“安全完成”措辞不会触发误拒分诊，明确关联先前拒答的安全完成请求仍会提示该技能。坏输入静默通过仅适用于这个无权限的索引提示，不能复制成安全门禁的 fail-open 策略。

安装后，在接收宿主的新会话中确认信任设置、技能发现，以及 `UserPromptSubmit`、`SessionStart`、`PreToolUse` 和 `PostToolUse` 的实际派发。再观察一次记忆写入确认，以及模型如何处理召回材料。隔离安装仅直接执行脚本。

## 验证覆盖

提示路由测试覆盖八类 Qoder 分诊、Harness² 复盘/自进化措辞及既有技能的中英文正负例、误拒边界和普通题材负例。离线 `harness-evolve.cjs` 测试覆盖全部 6 种校验模式、`--selftest`、重复键与畸形输入退出码 `2` 及不回显凭据边界。适配测试核对来源到宿主映射、MIT 声明、记忆恢复要求、路由目标和待固定 pin。UI contract 测试覆盖独立 coverage、`PASS`、`FAIL`、`INCONCLUSIVE`、`NOT_APPLICABLE`、错误 schema 和 CLI 参数边界。ASAR 自测使用有界隔离夹具并在完成后清理。记忆安全和安装测试覆盖路径范围、设置身份/内容复验、确认、预演和冲突零写入、幂等安装、恢复点与中断边界。离线网关测试覆盖 41 个场景。测试使用中文、空格、美元符号、单引号和 `&` 的临时路径，直接运行生成配置中的精确 executable/argv。

GitHub Actions 工作流会在 `main`、版本标签和面向 `main` 的拉取请求上，分别于 Windows 与 Ubuntu 使用 Node 22 执行测试和包校验。测试中的权限拒绝和中断由确定性故障注入实现，不代表所有操作系统 ACL、断电或文件系统都已实测。专业项目端到端验证仍未覆盖。

## 目录

- `payload/skills/` 包含 23 个技能和 10 篇参考，含 4 篇浏览器参考、2 篇交付参考、记忆恢复方法、8 类 Qoder 适配映射，以及修复与误拒分诊参考。
- `payload/extensions/request-recovery/`：默认不安装的可选本地网关与使用说明；离线网关测试不安装到用户配置。
- `payload/agents/`：只读复核代理。
- `payload/hooks/`：提示路由、记忆安全处理器及隔离测试；测试脚本不安装到用户配置。
- `rules/CLAUDE.md`：显式可选的规则模板。
- `INDEX.md`、`CHANGELOG.md`、`catalog.json`、`skills-manifest.json`、`notices/`：总览、版本历史、逐文件资产目录、技能清单和第三方许可声明。
- `scripts/`：安装、白名单、资产清单生成与验证逻辑。
- `.github/workflows/validate.yml`：在 Windows 与 Ubuntu 上执行 Node 22 测试和包校验的 CI 门禁。
- `tests/`：隔离安装与故障边界测试。

本仓库原有内容没有通用开源许可证。适配的 `benign-request-triage` 技能注明 Qoder-Optimization 来源，在[分享包许可文件](notices/LICENSE-qoder-benign-request-triage.txt)和[安装后的技能参考](payload/skills/benign-request-triage/references/research-notes.md)中保留完整上游 MIT 声明。公开仓库本身不代表其他内容获得再分发许可。分享包不包含其他客户端的私有执行器、长期历史或未经核验的依赖。

The visual-parity method is independently adapted from Cursor pstack at [commit cdc384e8](https://github.com/cursor/plugins/blob/cdc384e8db8b16cd19717e2d12ed5597c10eaeeb/pstack/skills/poteto-mode/playbooks/visual-parity.md). The upstream MIT copyright and license are retained in [notices/LICENSE-pstack.txt](notices/LICENSE-pstack.txt).
