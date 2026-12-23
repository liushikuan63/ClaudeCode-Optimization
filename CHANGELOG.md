# Changelog

## Unreleased / 未发布

- Route explicit task retrospectives and Harness² self-evolution requests (surface budget audit, blind selection, anti-poisoning reflection, and same-task comparison) to `capability-maintenance` while keeping opt-outs, discussions, and quoted text silent.
- Add the offline read-only `payload/skills/capability-maintenance/scripts/harness-evolve.cjs` checker (`--audit-surface`, `--check-leakage`, `--recursion`, `--blind-select`, `--reflect`, `--library-index`, and `--selftest`) alongside `compare-probes.cjs`, plus full regression tests in `tests/harness-evolve.test.mjs`.
- 明确的任务复盘与 Harness² 自进化请求（表面预算审计、盲选候选、经验库反毒化、同题对照复盘）进入 `capability-maintenance`，同时保持显式排除、概念讨论与引用文本静默。
- 在保留 `compare-probes.cjs` 的基础上新增离线只读校验脚本 `payload/skills/capability-maintenance/scripts/harness-evolve.cjs`（支持 `--audit-surface`、`--check-leakage`、`--recursion`、`--blind-select`、`--reflect`、`--library-index` 与 `--selftest`），并在 `tests/harness-evolve.test.mjs` 补齐 6 模式及边界回归测试。

## v0.0.10 candidate (2026-12-13)

### English

- Pin the adapted refusal-triage guidance to Qoder-Optimization v0.4.2 at commit `e01e633f481d37d1da8fe5011017ec417172ebf9`, preserve the upstream MIT notice, and distinguish model refusal from platform or service controls, tool permissions, missing context, and connection failures.
- Adapt eight Qoder triage groups for desktop updates, Actions attempt evidence, WebView2, Electron/ASAR, HID, realtime delivery, SPA/static assets, and schema-v3 table measurement. Each maps to an existing Claude skill with positive and negative router coverage. Qoder source commit `f7c15213249753077a5277c25f992855f1596727`, all 30 Git-blob SHA-256 values, the locally built core ZIP SHA-256 `323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09`, 26 ZIP members, and four source-only tests are recorded in the adaptation map. Public core ZIP readback was verified at `2026-12-14T17:06:04Z` with matching bytes and SHA-256. The verification scope is core ZIP only. Auxiliary assets returned CDN HTTP 502 and remain unverified.
- Add a bounded read-only ASAR helper and isolated self-test, plus schema-v3 table assertions that require an independent coverage manifest and report missing coverage as `INCONCLUSIVE`.
- Measure fixed-column edges on a verifiably scrollable viewport, refresh the range after layout settles, and emit `inconclusive` evidence for missing or unstable ranges so the validator cannot pass them. Execute the documented collector helpers against nested, zero-range, growing, and unstable scroll fixtures.
- Extend memory guidance for current-source trust, archive batch isolation, SQLite transaction boundaries, logical quarantine, `historical-promoted-unverified`, and verified cross-device recovery. Claude package behavior remains scoped to its registered hooks and skills.
- Recheck settings-file bytes and path identity before using `autoMemoryDirectory`; malformed, unsafe, or changing settings remain uncertain and require review on relevant writes and recalled results.
- Verify each ancestor directory by identity, ownership and permissions so unrelated sibling writes can proceed while settings or ancestor replacements still trigger review.
- Keep assistant-authored notes and summaries unverified, and do not treat caller-reported hashes as proof of current source content.
- Register `PreToolUse` with `onFailure: block` so hook failures block matched tool calls on Claude Code 2.1.295 or newer. Document the actual event and automatic-memory coverage boundaries.

### 简体中文

- 将适配的误拒分诊规则固定到 Qoder-Optimization v0.4.2 源码提交 `e01e633f481d37d1da8fe5011017ec417172ebf9`，保留上游 MIT 声明，并区分模型拒答、平台或服务控制、工具权限、上下文缺失与连接故障。
- 适配 Qoder 八类分诊方法，覆盖桌面更新、Actions attempt 证据、WebView2、Electron/ASAR、HID、实时消息、SPA/静态资源和 schema v3 表格量测。每类映射到 Claude 既有技能并提供路由正负例。Qoder v0.4.4 来源固定到提交 `f7c15213249753077a5277c25f992855f1596727`，30 个源码文件 SHA-256、核心 ZIP 的 26 个成员与 4 个 source-only 测试文件记录于适配映射。本地核心 ZIP SHA-256 为 `323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09`，公开核心 ZIP 已于 `2026-12-14T17:06:04Z` 完成字节和 SHA-256 回读验证。验证范围仅为核心 ZIP，auxiliary assets 返回 CDN HTTP 502，仍未验证。
- 增加有界只读取证 ASAR 工具及隔离自测，并提供要求独立 coverage manifest 的 schema v3 表格断言。覆盖缺失时返回 `INCONCLUSIVE`。
- 固定列边界只在已验证的可滚动视口上量测，布局稳定后重新读取范围；缺失或持续变化的范围输出 `inconclusive` 且不能通过，并用嵌套、零范围、增长和不稳定夹具执行真实采集逻辑。
- 补充当前来源可信度、归档批次隔离、SQLite 事务边界、逻辑隔离、`historical-promoted-unverified` 和跨设备恢复校验方法。Claude 包行为仍限定在自身已注册 hook 与技能范围内。
- 使用 `autoMemoryDirectory` 前复验设置文件字节和路径身份。设置损坏、路径不安全或两次读取不一致时保留不确定状态，对相关写入和召回结果要求复核。
- 逐级核对祖先目录身份、所有权和权限，允许其他任务并发创建无关文件。替换祖先目录或设置文件时仍要求复核。
- 助手生成的笔记和摘要保持未验证状态，调用方报告的哈希不作为当前来源内容的证明。
- 为 `PreToolUse` 注册 `onFailure: block`，在 Claude Code 2.1.295 及更新版本上使匹配工具调用在 hook 故障时阻断，并记录真实事件与自动记忆覆盖边界。

## v0.0.9 candidate (2026-12-11; not separately released)

- Keep ordinary ETL and other safe-completion requests out of refusal triage unless the prompt ties them to an explicit prior refusal. Preserve routing for requests to review or safely complete a refused task.
- Pin the adapted triage skill and its MIT notice to Qoder-Optimization v0.4.1, and cite the XSTest NAACL 2024 paper.

## v0.0.8 (2026-12-11)

- Keep ordinary MCP file operations allowed when their absolute path belongs to another platform and does not lexically match a configured memory root.
- Add the on-demand `memory-safety` skill and a `SessionStart` reminder about the provenance of auto memory. `PostToolUse` adds a fixed untrusted-source reminder after recognized memory reads and searches, with a generic reminder for unclassifiable matching results.
- The `PreToolUse` guard covers `Write|Edit|Bash|PowerShell|NotebookEdit|mcp__.*`. It asks before recognized writes under standard or configured memory roots, including `autoMemoryDirectory` from user and project settings. The installer preserves unrelated hooks and settings.
- Explicit memory MCP reads and searches proceed. Memory mutations, unknown memory operations, and incomplete bounded scans ask for confirmation. Composite calls support nested JSON and recognizable Base64 JSON. Malformed or oversized pre-tool input also asks for confirmation.
- Route explicit over-refusal concerns in Chinese and English to `benign-request-triage`, including natural follow-ups about an earlier refusal. Quoted text, code and ordinary translations of refusal terminology do not trigger that route. The skill checks the requested output, quoted material, source, and authorization under the active host policy. Its [upstream MIT notice](notices/LICENSE-qoder-benign-request-triage.txt) ships in the ZIP and with the installed skill reference.
- Route explicit repair triage to `verify-before-claim`. The [repair-contract reference](payload/skills/verify-before-claim/references/repair-contract.md) covers evidence for the cause, uncertainty, authorized reversible recovery, materially different fixes, scope, and verification through the affected caller.

## v0.0.7 (2026-12-09)

- Add an on-demand visual-parity skill for evidence-based comparisons across UI implementations.

## v0.0.6 (2026-12-09)

- Route explicit pixel-identical migration requests to the scoped visual-parity workflow.

## v0.0.5 (2026-12-08)

- Add a scoped visual-parity workflow for user-requested UI migration comparisons.

## v0.0.4 (2026-12-08)

- Preserve selected existing skill directories or payload files during installation.
- Add Node 22 CI checks on Windows and Ubuntu.

## Earlier releases

- v0.0.3: trace changes through affected user journeys and verify confirmed corrections.
- v0.0.2: refresh workflow skills and add upgrade/release evidence guidance.
- v0.0.1: initial package with 20 skills, an opt-in recovery gateway, and a guarded installer.
