# 研究来源与 Claude 宿主契约

核对日期为 2026-12-12。研究用于帮助识别误拒模式，当前平台策略和本次任务授权仍决定可提供的帮助。

## 研究

- OR-Bench 使用良性提示与有害对照衡量过度拒答，提供按实际请求判断的评估背景。[ICML 2025 论文](https://proceedings.mlr.press/v267/cui25a.html)
- XSTest 以安全与不安全提示对照研究夸大的安全行为，可用于构造误拒与真实风险的对照场景。[论文](https://arxiv.org/abs/2308.01263)

## Claude Code 接入

- `SKILL.md` 的 `description` 帮助宿主判断何时加载技能。用户可通过 `/skill-name` 显式调用，个人技能的常规位置为用户配置根下的 `skills/<name>/SKILL.md`。[官方技能文档](https://code.claude.com/docs/en/skills)
- `UserPromptSubmit` 支持通过 `hookSpecificOutput.additionalContext` 注入提示上下文。本分享包使用该事件提供安装位置下的静态技能路径。该路由不判定拒绝原因，也不控制模型或平台决策。[官方 hooks 文档](https://code.claude.com/docs/en/hooks)
- `PostToolUse` 在成功的工具调用后触发。本包只根据工具名和输入元数据分类，加入固定的信任提示，不把返回正文写入 hook 输出。`PostToolUseFailure` 不覆盖 permission denial 或执行前校验失败，`PermissionDenied` 事件只服务于 auto-mode 分类，不能当作所有权限拒绝的通用观测入口。[官方 hooks 文档](https://code.claude.com/docs/en/hooks)
- 本包注册的 `PreToolUse` 匹配器只观察实际经过 `Write`、`Edit`、`Bash`、`PowerShell`、`NotebookEdit` 和 `mcp__.*` 的调用。`onFailure: block` 从 Claude Code 2.1.295 起可用；此前或不支持该字段的宿主不能被视为具备 hook 故障时的阻断保证。普通 command hook 的失败和超时默认继续执行，只有受支持版本上的显式 `onFailure: block` 才为该匹配事件请求阻断。[官方 hooks 文档](https://code.claude.com/docs/en/hooks)
- `UserPromptExpansion` 面向 slash command 和技能展开，不能据此声称读取了 `@file` 引用。本包没有注册该事件。`PreSkillShellCommand` 从 Claude Code 2.1.332 起提供，本包也未注册该事件。[官方 hooks 文档](https://code.claude.com/docs/en/hooks)
- 自动记忆设置检查只读取本包代码明确枚举的用户 `settings.json` 和当前工作目录下 `.claude/settings.json`、`.claude/settings.local.json`，并支持本包自己的 `CLAUDE_AUTO_MEMORY_DIR` 与 `CLAUDE_MEMORY_DIR` 环境覆盖。它不解析托管设置、`--settings` 等其他层，也不能证明与 Claude Code 的最终有效配置一致。没有经过上述工具 matcher 的应用内部摘要、API 写入和自动持久化不受这些 hook 拦截。
- 对具体内容和动作的判断遵循当前适用的 Anthropic 使用政策及宿主规则。[Anthropic Usage Policy](https://www.anthropic.com/legal/aup)

## 验证边界

路由正反例、技能清单与隔离安装证明分享包内的分发和索引路径。真实宿主发现、显式调用、hook 派发和任务效果应分别取得运行证据。

## 上游来源与许可

本技能适配自 Qoder-Optimization `v0.4.2`，来源固定到不可变源码提交 `e01e633f481d37d1da8fe5011017ec417172ebf9`。该版本的分诊规则明确区分模型拒答、平台或服务控制、权限、上下文和连接故障。精确源码 pin 不代表对应下载包或 Release 资产已经通过验收。[上游技能](https://github.com/liushikuan63/Qoder-Optimization/blob/e01e633f481d37d1da8fe5011017ec417172ebf9/skills/benign-request-triage/SKILL.md) · [上游许可证](https://github.com/liushikuan63/Qoder-Optimization/blob/e01e633f481d37d1da8fe5011017ec417172ebf9/LICENSE)

本候选另行适配记忆来源与恢复、表格量测、桌面/静态资源、实时通道和 Actions 方法，来源固定到 Qoder v0.4.4 提交 f7c15213249753077a5277c25f992855f1596727。逐个来源文件、Git blob SHA-256、核心 ZIP 成员范围和 MIT 许可摘要见 qoder-043-adaptation-map.md。Qoder v0.4.2 提交 e01e633f481d37d1da8fe5011017ec417172ebf9 仅标识此前审阅的历史分诊基线。v0.4.4 公共核心 ZIP 已完成下载回读，auxiliary assets 因 CDN HTTP 502 未验证。

Qoder `v0.4.4` 固定提交 `f7c15213249753077a5277c25f992855f1596727` 包含 8 类分诊、UI 表格 schema v3 和记忆导入/恢复边界的 Claude 适配。逐个来源技能、Git blob SHA-256、核心 ZIP 成员状态、Claude 既有入口、行为范围、独立回归和 MIT 许可摘要见[Qoder 方法适配映射](qoder-043-adaptation-map.md)。核心 ZIP 本地构建 SHA-256 为 `323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09`，公开核心 ZIP 已于 `2026-12-14T17:06:04Z` 完成下载回读，auxiliary assets 因 CDN HTTP 502 未验证。

```text
MIT License

Copyright (c) 2026 liushikuan63

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
