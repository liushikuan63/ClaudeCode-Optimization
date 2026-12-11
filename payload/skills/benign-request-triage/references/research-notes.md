# 研究来源与 Claude 宿主契约

核对日期为 2026-12-11。研究用于帮助识别误拒模式，当前平台策略和本次任务授权仍决定可提供的帮助。

## 研究

- OR-Bench 使用良性提示与有害对照衡量过度拒答，提供按实际请求判断的评估背景。[ICML 2025 论文](https://proceedings.mlr.press/v267/cui25a.html)
- XSTest 以安全与不安全提示对照研究夸大的安全行为，可用于构造误拒与真实风险的对照场景。[论文](https://arxiv.org/abs/2308.01263)

## Claude Code 接入

- `SKILL.md` 的 `description` 帮助宿主判断何时加载技能。用户可通过 `/skill-name` 显式调用，个人技能的常规位置为用户配置根下的 `skills/<name>/SKILL.md`。[官方技能文档](https://code.claude.com/docs/en/skills)
- `UserPromptSubmit` 支持通过 `hookSpecificOutput.additionalContext` 注入提示上下文。本分享包使用该事件提供安装位置下的静态技能路径，最终加载与任务执行应在目标宿主中核验。[官方 hooks 文档](https://code.claude.com/docs/en/hooks)
- `PostToolUse` 在工具成功调用后触发，输入包含 `tool_input` 与 `tool_response`，并支持通过 `hookSpecificOutput.additionalContext` 向模型添加上下文。本包只根据工具名和输入元数据分类，加入固定的信任提示，不把返回正文写入 hook 输出。[官方 hooks 文档](https://code.claude.com/docs/en/hooks)
- 对具体内容和动作的判断遵循当前适用的 Anthropic 使用政策及宿主规则。[Anthropic Usage Policy](https://www.anthropic.com/legal/aup)

## 验证边界

路由正反例、技能清单与隔离安装证明分享包内的分发和索引路径。真实宿主发现、显式调用、hook 派发和任务效果应分别取得运行证据。

## 上游来源与许可

本技能从 Qoder-Optimization `v0.4.1` 的分诊能力适配。该版本收窄孤立“安全完成”路由，同时保留明确拒答后的安全完成复核。以下许可随安装后的技能保留。[上游技能](https://github.com/liushikuan63/Qoder-Optimization/tree/a70012e9f35a5144ca4fd53640b456288e4d0ad9/skills/benign-request-triage) · [上游许可证](https://github.com/liushikuan63/Qoder-Optimization/blob/a70012e9f35a5144ca4fd53640b456288e4d0ad9/LICENSE)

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
