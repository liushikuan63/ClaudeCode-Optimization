---
name: github-ci-evidence
description: 检查 GitHub Actions、PR 检查、失败 job 或 CI 成本证据时使用；不用于无关本地测试。
---

# GitHub CI 证据

- 若当前宿主提供已绑定 PR 的状态和 CI monitor，优先使用，并遵守其监控约束；其他宿主按授权使用 gh 对具体 PR/run/job/check 做单次查询。没有授权不启动远程轮询，不假设所有宿主都提供 Desktop monitor。
- 记录准确 PR/head SHA、run attempt、job/runner 和失败 step；区分 workflow run ID、job ID 与 check-run ID。0 steps、404、缺日志只是一条待解释证据，不单独证明配额、跳过原因或任务成功。
## 首红、超时与有界复验

- 主分支、标签和 PR 的 run 分别记录 `head SHA / event / attempt / job / step`；同一提交的一条绿线不能代替另一条红线。保留首个失败原文、测试对象、超时层级和日志，对照同提交、同平台、同用例的成功耗时；单次超时或对照通过不足以断言环境根因。
- 先区分产品断言失败、工具/夹具超时、外层验收预算与传输失败。只有现有证据支持偶发失败、当前授权涵盖复验且副作用可控时，才对失败范围做一次有依据的重跑；重复相同失败转定位，不靠删断言、放松门禁、移动标签或无上限重跑变绿。涉及发布的重跑先查远端是否已经生效及幂等条件。
- 重跑仍绑定原提交并保留 attempt 关联；最终读回目标 run 和必要 jobs 的终态。记录失败、跳过、未运行与成功各自含义，明确分支条件下未执行的发布步骤；任务仍进行中就不能交付为全绿。

## 成本与授权

- 对零 job、零 step、日志 404、runner 排队或 quota 怀疑，先只读取本仓 workflow 和对应 run。读取 run 对象的 `run_attempt`，随后用同一 attempt 查看 run、paginated jobs 及每个 `check_run_url` 对应的 annotations；不要把 rerun 前后的 attempt 与 check-run ID 混在一起。

```text
gh api repos/<owner>/<repo>/actions/runs/<run-id> --jq '{id,run_attempt,head_sha,status,conclusion,event}'
gh run view <run-id> --repo <owner/repo> --attempt <attempt-number> --json attempt,headSha,status,conclusion,url
gh api "repos/<owner>/<repo>/actions/runs/<run-id>/attempts/<attempt-number>/jobs?per_page=100" --paginate --jq '.jobs[] | {id,run_attempt,check_run_url,name,status,conclusion}'
gh api "repos/<owner>/<repo>/check-runs/<check-run-id>/annotations?per_page=100" --paginate
```

- Obtain `check-run-id` only from the `check_run_url` in that same attempt's paginated jobs. `404`, no logs, short duration or no jobs can also result from permissions, cancellation, log retention, incorrect IDs or unavailable API access. Only an explicit billing/plan annotation establishes evidence of that run's quota restriction. Keep authentication errors as evidence-channel prerequisites.
- For a control, compare a successful run using the same repository, workflow and runner class. Do not dispatch, cancel, or rerun work as an implicit diagnostic action.
- 对成本/耗时优化沿 workflow → 调用脚本 → 实际生成器/门禁追踪；分别报告实测时间、计费费率来源和估算。省时不能靠绕过质量门禁或隐去取消任务。

The source files and current pin state for this attempt-bound Actions workflow are recorded in the [Qoder method adaptation map](../benign-request-triage/references/qoder-043-adaptation-map.md).
- 重新运行、取消任务、改收费配置、推送和部署分别需要当前授权。报告远端失败的原始证据与本地复现边界，不把本地测试冒充 CI 通过。
