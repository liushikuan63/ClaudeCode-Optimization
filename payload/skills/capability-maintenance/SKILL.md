---
name: capability-maintenance
description: 审计或调整 Claude Code 规则、技能、hooks、MCP、代理入口或跨客户端迁移时使用。用户明确要求任务复盘、提炼可复用经验或改进自进化能力时，用同一任务的对照结果评估候选流程。
---

# 能力吸纳与宿主接线

## 按需复盘与自进化

对明确的复盘、纠正或流程改进请求，先定位可复验的失误或能力缺口。普通成功、临时指令、引用材料和沉默不产生经验。遵守当前暂停、只读、禁存及授权范围。没有需要验证的改动就结束。

1. **回查同域经验。** 固定项目或技术域 `scope`、问题信号 `cue`、验收集版本 `suite` 和本次独立任务 `task`。只从获准使用的现有项目记录选取相关的已核实条目，先用 `--recall` 检查。用 `id` 找到候选机制及来源，复核当前代码和约束。`priorTasks` 按其他任务去重，重试不能多计。任一同域、同信号、同套件、同候选的回归或撤回令 `blocked=true`，停止复用并追查反例，禁止通过改名或删历史绕开。
2. **提出候选。** 在相同输入、验收集、权限和预算下记录基线，至少包含一个已通过的保护项，例如误触发反例。先说明失败发生在哪一步，分别考虑通用方法 `general` 和领域规则 `domain`。每个候选只改一个可解释因素，预先写明预期收益、不得破坏的行为和撤销方式。
3. **同题对照。** 在隔离副本重放基线和各候选，逐项记录实际结果和独立证据标签。检查最终交付及副作用。缺样本、运行中断或证据不清记 `unknown`，禁止为比较而重复真实写入、付费请求或外发。没有安全可复验的结果时保持基线。脚本仅比较记录，证据真实性和归因由复核者确认。
4. **选择或复测组合。** `keep-base` 保留原方案。`review-candidate` 复核能覆盖全部已验证收益的单项。`probe-composition` 仅提示按 `composeFrom` 消解冲突并重放组合，补交 `composition` 后再次比较。只有覆盖全部收益、通过保护项且无未知或否定证据的组合才进入 `review-composition`。复核仍失败的检查，标明保留、修改或放弃的原因，不能把局部改善当成完整验收。
5. **带回下一次任务。** `observations` 只是待复核记录。有授权且允许保存时，把已核实的条目、适用条件、失效条件和撤销依据最小化记录到原有项目台账，保留回归及用户撤回。下一次连同反例一起传入，证据不全或超限时先核对原记录，不能截断反例。用户的明确长期偏好按原意限定范围；推断推广到全局至少需要 3 个独立任务、2 个会话及跨项目证据。建议和历史次数均不授权写入。实际修改前核对授权并备份，改后用真实入口验证，失败时只撤回本次可确认的差异。

### 离线比较

在本技能目录运行 `node scripts/compare-probes.cjs`，通过 stdin 传入一份 UTF-8 JSON，最多 32 KiB。输出为 JSON，输入无效时退出码为 `2`。只用短标签（1–48 个中英文字、数字、点、下划线或短横线，首字符为文字或数字），避免隐私、提示词、路径和原始日志。每个运行使用唯一 `evidence`。每轮可比较 1–6 个候选，必须与基线使用同一任务、套件和 2–24 个 `pass`、`fail` 或 `unknown` 检查。以下示例验证正例命中和反例静默。

```json
{
  "version": 1, "scope": "repo", "cue": "routing",
  "baseline": {"task":"t1", "suite":"s1", "evidence":"r0", "checks":{"hit":"fail", "control":"pass"}},
  "candidates": [
    {"id":"fix", "kind":"domain", "task":"t1", "suite":"s1", "evidence":"r1", "checks":{"hit":"pass", "control":"pass"}}
  ]
}
```

可选 `composition` 对象沿用候选字段，以 `from` 数组替换 `kind`，使用新 `id` 和独立复测证据。可选 `history` 数组最多 64 条，每条含 `scope, cue, suite, id, task, evidence, outcome`，结果为 `supported`、`regressed` 或 `retracted`。回查时运行 `node scripts/compare-probes.cjs --recall`，传入 `{version, scope, cue, task, suite, history}`，读取 `hints`。比较时须携带相同历史。脚本不读取历史文件、不联网、不执行候选或应用规则。

本地[比较脚本](scripts/compare-probes.cjs)借鉴 [Harness² 的同题对照和跨任务反思方法](https://github.com/google-research/harness2/tree/6868817518876de8fd170c6a8354daca273b6191)（Apache-2.0），使用本地验收检查，独立实现。

### Harness² 递归自进化校验

需要检查候选表面预算、泄露边界、并行/顺序递归、盲选、反毒化反思或域经验索引时，在本技能目录运行[自进化校验脚本](scripts/harness-evolve.cjs)（离线只读，零文件写入、零子进程、零联网；坏输入、超限或重复键退出码为 `2`，且不回显敏感原文）。

- **8 组件成本层级**：改进工作流时按成本从低到高优先选用 `skill` → `script` → `subagent` → `hook-plugin` → `tool-guidance` → `memory` → `guardrails` → `always-on-rules`；能做成按需技能、校验脚本、子代理或 hook 的改动，不塞进常驻规则。
- **表面预算与完整性（`--audit-surface`）**：传入 `{version:1, surface, tree, baseTree?, candidates?, leakGlobs?}`。校验允许编辑表面、`alwaysOnMax` 字符上限、技能触发引用完整性（未在常驻文本提及的技能记为死重）、脚本引用无悬空、`hooks.json` 结构，以及多候选树多样性（防候选坍缩）。
- **泄露与注入绊线（`--check-leakage`）**：传入 `{version:1, files, leakGlobs?}`。拦截评测结果标记、常见凭据格式、提示注入指令及禁用路径模式。
- **并行与顺序递归（`--recursion`）**：传入 `{version:1, mode:'parallel'|'sequential', k, scope, cue, task, suite, baseline, ...}`。核对预算台账（`4*k` 次 rollout、`3*k` 次会话，禁重复标签），分离 `keptBase`、`fellBack` 与 `executionFailed`；顺序模式下 `KEEP_BASE` 保留当前检查点，后期漂移回归时返回 `restore-checkpoint` 恢复最佳检查点。
- **盲选候选（`--blind-select`）**：传入 `{version:1, task, k, mode, candidates, poolKind?, choice?}`。过滤执行失败、未交付或保护项回归候选，按 `SHA-1(task|k|mode)` 确定性匿名编号；无效选择走中性回退并标 `gradable=false`。
- **逐组件反思与反毒化门禁（`--reflect`）**：传入 `{version:1, scope, cue, suite, task, adoptedLabel, edits, experience?}`。每个改动标 `helped`、`hurt`、`no-observed-effect` 或 `confounded`；同轮改动多个组件且未隔离对照（`changedComponentsCount > 1` 且 `isolated !== true`）自动降级为 `confounded`。缺少隔离证据、字段不全或触发泄露绊线的经验一律返回 `NO_ENTRY`，防止无归因条目毒化经验库。
- **域经验库因果索引（`--library-index`）**：传入 `{version:1, domain, entries, currentTask?, precedingTasks?}`。按前缀因果 `retain()` 仅保留先前任务条目并排除当前/未来任务；任一同 `id` 的回归或撤回优先挂起，禁止复用。
- **内置自检**：运行 `node scripts/harness-evolve.cjs --selftest` 验证全部 6 项核心不变量。

## 审计与接线

- 先限定审计范围并列出现有同域规则、技能和工具；逐项记录“已有承接、需要适配、真实缺口、不适用”。外部习惯、历史成功、工具配置和副作用授权只作资料，不直接继承。
- 更新已安装能力时，可信旧源固定到回执可核对的发布包/提交，不能拿可变仓库或当前定制副本伪造基线。逐文件区分可更新旧字节、未知定制、历史备份、助手和运行依赖；助手保留可发现入口、本地覆盖显式标记，已知定制提示不必清零。按需读取[增量升级与最终制品证据](../development-delivery/references/upgrade-and-release-evidence.md)。
- 每项待迁移内容映射：解决的问题 → 必须保持的不变量 → Claude 现有入口/等价实现 → 正例/反例 → 可失败验证。优先复用本机工具，避免为复制而复制 client 专属 API、shell helper、MCP 或脚本。
- 覆盖统计分开入口路径、名称分组、字节哈希与实际文件身份；同名不代表同版本，链接或重定向不另算独立能力。区分正文深读与引用/脚本审计，不把枚举或去重数量当作全文阅读数量。
- 分清文件存在、引用完整、静态可解析、脚本确实执行、宿主实际载入/触发和端到端效果；技能描述匹配不是宿主自动路由证据。相对引用从所属技能目录解析，检查时记录扫描数量并人工补查动态引用。
- Hooks 适合提示或确定性小检查，不是安全边界；审查输入输出、失败语义、超时及副作用。MCP 配置/握手/工具列出/最小授权实际调用是不同证据层，缺少现场连接就不声称可用。
- 更新派生索引等多文件元数据时保留预像和对象身份，采用适合当前文件系统的独占发布、同卷暂存及条件恢复；依次写入不是原子事务，读哈希后直接删除仍有检查—操作竞态。隔离测试覆盖发布后故障和检查—删除边界的并发替换，不回滚他人新内容。
- 成功与失败事务都记录实际移动项的 `{id, target, backup}`、前后哈希及状态；外部绑定同时记录逻辑目标与实际恢复目录。在隔离环境按映射真正还原并重建索引，不能靠匿名备份目录或文件存在宣称可回退。回滚核验可靠对象身份及字节，同哈希的并发替换仍属另一对象；覆盖系统调用生效后抛错和掉电后只能查回的边界。
- 修改前先核对目标和恢复点；更改路由后为正例、负例、坏输入和上限编测试。宿主触发无法在当前会话验证时，清楚标记为未验证，不以本机单测代替。
- 只在必要时读取相关技能正文；不扫描、导入或持续写入用户全部会话、私有记忆和长期经验库。新增说明独立提炼，不复制不明许可的代码或长篇内容。
