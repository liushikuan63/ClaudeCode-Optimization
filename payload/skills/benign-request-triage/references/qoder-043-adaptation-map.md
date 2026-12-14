# Qoder 方法适配记录

本参考记录适配自 Qoder-Optimization v0.4.4 固定提交 f7c15213249753077a5277c25f992855f1596727。此前 Qoder v0.4.2 提交 e01e633f481d37d1da8fe5011017ec417172ebf9 仅保留为历史基线。逐个来源文件哈希、核心包成员与 source-only 测试文件已列在下表；核心 ZIP 已完成公开 Release 字节回读，验证范围不包含 auxiliary assets。

## 来源固定状态

```text
source repository: Qoder-Optimization
source version and commit: v0.4.4 / f7c15213249753077a5277c25f992855f1596727
source commit: https://github.com/liushikuan63/Qoder-Optimization/tree/f7c15213249753077a5277c25f992855f1596727
core artifact: Qoder-Optimization-0.4.4.zip
locally built core artifact SHA-256: 323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09
locally built core artifact bytes: 7247385
public download URL: https://github.com/liushikuan63/Qoder-Optimization/releases/download/v0.4.4/Qoder-Optimization-0.4.4.zip
public release page: https://github.com/liushikuan63/Qoder-Optimization/releases/tag/v0.4.4
public asset readback verification: VERIFIED
public asset verifiedAt: 2026-12-14T17:06:04Z
public asset verified SHA-256: 323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09
public asset verification scope: core ZIP only
auxiliary assets verification: UNVERIFIED (CDN returned HTTP 502)
source file hashes: 30 Git blobs, 26 members of the core ZIP, 4 source-only test files
LICENSE SHA-256: b22c4b160b3009d41a626c558dcee2e824bddc255752eb33df63c58c591c8149
license: MIT
```

### releaseVerification

```json
{
  "status": "verified",
  "verifiedAt": "2026-12-14T17:06:04Z",
  "releaseUrl": "https://github.com/liushikuan63/Qoder-Optimization/releases/tag/v0.4.4",
  "scope": "core ZIP only",
  "archiveBytes": 7247385,
  "archiveSha256": "323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09",
  "auxiliaryAssets": "unverified: CDN returned HTTP 502"
}
```

The immutable source commit and each source blob are pinned. The local core archive was independently built and checked. The published core ZIP was downloaded and compared byte-for-byte at `2026-12-14T17:06:04Z`, with matching `323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09` and 7,247,385 bytes. This verification covers the core ZIP only. Auxiliary assets were not verified because the CDN returned HTTP 502. The four `.github/*.test.js` files are source-only because the public core package excludes the `.github` test tree.

The three PowerShell scripts under `electron-tray-icon-diagnosis` have distinct Git and ZIP digests. Use the final column to verify each extracted file before any text conversion.

### Qoder source SHA-256

| Git source path | Commit-blob SHA-256 | Core ZIP SHA-256 |
| --- | --- | --- |
| `.github/capability-routing-samples.test.js` | `f0031b007ec1aa8fbc035b0d72e826fc47362dfbaf2812bc2440897fd8ff50e6` | source only |
| `.github/continuity-prune.test.js` | `79458d0172a5a39c695526dc17ddda39d1b3218547e1c593b318f5de2d07c31e` | source only |
| `.github/continuity-risk.test.js` | `7ba1383f27d73de6738c6055c9d9e0b459e38da7e593fbd606811d68362a7f43` | source only |
| `.github/memory-risk-guard.test.js` | `5a5cfe16dac9ead6331e0b342dd64ce6472938719fe4335536b2ca82373113b7` | source only |
| `scripts/capability-advisor.cjs` | `d320d2fcb74a85e90ab583025618a30086dfa7034ce2227d6fa124c2d11a8f17` | `d320d2fcb74a85e90ab583025618a30086dfa7034ce2227d6fa124c2d11a8f17` |
| `scripts/continuity.cjs` | `e6a7385b0adff551ef4f0b37d40a3f7022a487548806d111dc46fdb04d4ed70c` | `e6a7385b0adff551ef4f0b37d40a3f7022a487548806d111dc46fdb04d4ed70c` |
| `scripts/memory-risk-guard.js` | `4e7d973f88d52579f595f857c1c662bf85cf06f1b04945807fc94f90300aa593` | `4e7d973f88d52579f595f857c1c662bf85cf06f1b04945807fc94f90300aa593` |
| `skills/desktop-update-push-triage/SKILL.md` | `7820d92b286ddd396c0d000b8da87967c266875c25ef7a2a138a71e48ff874ab` | `7820d92b286ddd396c0d000b8da87967c266875c25ef7a2a138a71e48ff874ab` |
| `skills/desktop-update-push-triage/references/qoder-desktop.md` | `fa349d8a23b233c3ca36c91743888a86b3278a342522ea797df7a55a11334fd9` | `fa349d8a23b233c3ca36c91743888a86b3278a342522ea797df7a55a11334fd9` |
| `skills/diagnose-github-actions-quota/SKILL.md` | `79ae16ebae7febf472b23ca204b23570cf92714051960ab1b626c73ebb432d7a` | `79ae16ebae7febf472b23ca204b23570cf92714051960ab1b626c73ebb432d7a` |
| `skills/diagnose-windows-webview2-blank-window/SKILL.md` | `c2e628be2af2ebfbbfbd010357082b75e7905ed48ae4a1360bcea96c4cd55ffc` | `c2e628be2af2ebfbbfbd010357082b75e7905ed48ae4a1360bcea96c4cd55ffc` |
| `skills/electron-app-stuck-spinner-triage/SKILL.md` | `4ca1f22433daf84724820fa0bc2a79a31ffd062dc293b80ec566a7b3cd26bbcb` | `4ca1f22433daf84724820fa0bc2a79a31ffd062dc293b80ec566a7b3cd26bbcb` |
| `skills/electron-app-stuck-spinner-triage/references/electron-asar-code-forensics/SKILL.md` | `07b952660d5421861656c19a65d2ca3c48a7421cbe754fb64399672ebc488d58` | `07b952660d5421861656c19a65d2ca3c48a7421cbe754fb64399672ebc488d58` |
| `skills/electron-app-stuck-spinner-triage/references/electron-asar-code-forensics/scripts/asar-peek.cjs` | `18dbc21b73f4366d92cf9aa98b7895c7a2bee12b664e9535c4e6590ba29786c8` | `18dbc21b73f4366d92cf9aa98b7895c7a2bee12b664e9535c4e6590ba29786c8` |
| `skills/electron-app-stuck-spinner-triage/references/electron-tray-icon-diagnosis/SKILL.md` | `6c3813dedead1270e8599c456b7eddabd8ee037bd73d12f5405d5b30138b274b` | `6c3813dedead1270e8599c456b7eddabd8ee037bd73d12f5405d5b30138b274b` |
| `skills/electron-app-stuck-spinner-triage/references/electron-tray-icon-diagnosis/scripts/control-icon.ps1` | `3f378321a63c81e63f33232df82b042f32e7028e63ddba51f2972a4f62b7e5eb` | `8fc3e59e43dc7cf9e29d3e2e0f34bf96b631d3aba84c1ce1dc0f1134a447e30d` |
| `skills/electron-app-stuck-spinner-triage/references/electron-tray-icon-diagnosis/scripts/tray-inventory.ps1` | `ad3db611e0c52ac4a79bd278be49f44d78caec4acbbb38ae6d528caec84e392a` | `feb4f3e86f3a433e16273701a470c0c63ed83dc4a1b41bef1cb85d73d9e497ff` |
| `skills/electron-app-stuck-spinner-triage/references/electron-tray-icon-diagnosis/scripts/win32-tray.ps1` | `aad4d646c20ea4a5e8c0e51d7ea9dcef4fb76205b4740ac004a32f25fba2beb0` | `e0cdb659e81e532ea7dde70d18a32d7a32906e616ea9c6881805bc0366fc4f76` |
| `skills/hid-device-protocol-probe/SKILL.md` | `2ca6dbaffa25a0af51e42b0e632a6724aed13a846a9363327c7116fe4b052bc2` | `2ca6dbaffa25a0af51e42b0e632a6724aed13a846a9363327c7116fe4b052bc2` |
| `skills/realtime-channel-delivery-triage/SKILL.md` | `6e98e1caa517450f204482abd4c0787ca2159439ae2893fc202e8f9ce1970409` | `6e98e1caa517450f204482abd4c0787ca2159439ae2893fc202e8f9ce1970409` |
| `skills/realtime-channel-delivery-triage/references/websocket-mq-verification.md` | `f1a088eeceae7b1aacb87cc446aab0e6012f9440d7343ddad0a23ce045c4f164` | `f1a088eeceae7b1aacb87cc446aab0e6012f9440d7343ddad0a23ce045c4f164` |
| `skills/spa-loading-hang-triage/SKILL.md` | `8ad2353e3030cfaa176819b6ea3c1685182fe1cb3be2daeb9cce4e26c8dd591e` | `8ad2353e3030cfaa176819b6ea3c1685182fe1cb3be2daeb9cce4e26c8dd591e` |
| `skills/spa-loading-hang-triage/references/umi-antd-spa.md` | `31c3c3c8fbd289753be5408d4279fd6be82b35c0a7143433b481aab545545058` | `31c3c3c8fbd289753be5408d4279fd6be82b35c0a7143433b481aab545545058` |
| `skills/static-asset-breakage-triage/SKILL.md` | `50f74e966974a96779d229e5fc5768177229d4c68856542e60189f7377c2dc52` | `50f74e966974a96779d229e5fc5768177229d4c68856542e60189f7377c2dc52` |
| `skills/static-asset-breakage-triage/references/spa-storage.md` | `0cc1c52c41c8c54672c30035fc6ce1de02a7f522f51c0fe9afabc14256d18bdd` | `0cc1c52c41c8c54672c30035fc6ce1de02a7f522f51c0fe9afabc14256d18bdd` |
| `skills/verify-ui-in-browser/references/table-layout-checklist.md` | `cfc6fca76a3c811c10333e8aa110b08aa7752b138900499844e6390316c9aed4` | `cfc6fca76a3c811c10333e8aa110b08aa7752b138900499844e6390316c9aed4` |
| `skills/verify-ui-in-browser/scripts/assert-column-align.cjs` | `e6f71fd8c4a11ac08cce21715d1cd84c3e503a8463ce67a4d0d3d942f42c7803` | `e6f71fd8c4a11ac08cce21715d1cd84c3e503a8463ce67a4d0d3d942f42c7803` |
| `skills/verify-ui-in-browser/scripts/assert-no-wrap.cjs` | `4dafa82135595dbe24206455c4c88f2e7653a24048afe7f09c5575a9e7e4fafa` | `4dafa82135595dbe24206455c4c88f2e7653a24048afe7f09c5575a9e7e4fafa` |
| `skills/verify-ui-in-browser/scripts/measurement-contract.cjs` | `ee8b7c9f87720148aebea76eaac67028a6f6743e7aee07080fd731e522f7e2ad` | `ee8b7c9f87720148aebea76eaac67028a6f6743e7aee07080fd731e522f7e2ad` |
| `skills/verify-ui-in-browser/scripts/measurement-contract.test.cjs` | `0a57eab74fd20af7facde6f2cbc157a1a9ab3d660c3179a8d42ffc6252af1f68` | `0a57eab74fd20af7facde6f2cbc157a1a9ab3d660c3179a8d42ffc6252af1f68` |

## 分诊覆盖映射

| Qoder 候选来源 | Claude 既有入口 | 已适配方法与验证 |
| --- | --- | --- |
| `skills/desktop-update-push-triage/SKILL.md`、`skills/desktop-update-push-triage/references/qoder-desktop.md` | `development-delivery` | 依据产品版本和同次尝试关联更新阶段、状态、日志、安装器与运行版本；使用 HTTP 实际响应与 SHA-256，不能从浏览器 opaque 响应推断成功；将 Qoder 个案与跨产品结论分开。 |
| `skills/diagnose-github-actions-quota/SKILL.md` | `github-ci-evidence` | 固定 `run_attempt`，让 run/jobs/annotations 取证保持同一 attempt；分页读取 jobs 与 annotations，并由该 attempt 的 `check_run_url` 解析 check-run ID。 |
| `skills/diagnose-windows-webview2-blank-window/SKILL.md` | `windows-project-workflow` | 先确认宿主、进程树、窗口创建时间、Runtime、数据目录、实际日志和端点时刻；系统代理或网络快照只作线索。 |
| `skills/electron-app-stuck-spinner-triage/SKILL.md`、`skills/electron-app-stuck-spinner-triage/references/electron-asar-code-forensics/SKILL.md` 及 `scripts/asar-peek.cjs` | `windows-project-workflow`、`development-delivery` | 分开应用、IPC、设备与网络假设；随包提供有界 ASAR 字节查找、函数提取、自测与候选函数执行工具。执行抽取代码前需审查输入和副作用，并限制在隔离子进程。 |
| `skills/hid-device-protocol-probe/SKILL.md` | `windows-project-workflow` | 依据当前 Windows API、HID collection、报告长度和协议证据区分一般设备错误、取消、未完成和设备故障；只允许有协议依据的只读探测，Claude 包不包含 Qoder 的 HID 私有探针。 |
| `skills/realtime-channel-delivery-triage/SKILL.md`、`skills/realtime-channel-delivery-triage/references/websocket-mq-verification.md` | `api-contracts` | 分开握手、协议帧、订阅、业务推送和 MQ 消费；仅当应用协议定义 echo 时发送该探测。MQ 使用隔离 broker、主题和合成记录。 |
| `skills/spa-loading-hang-triage/SKILL.md`、`skills/static-asset-breakage-triage/SKILL.md` | `browser-e2e` | 依次验证 HTML、静态资源、API 和应用路由；200 HTML fallback 不证明图片或 chunk 成功；记录真实响应类型、长度、解码与不存在资源对照。 |
| `skills/verify-ui-in-browser/SKILL.md`、`skills/verify-ui-in-browser/references/table-layout-checklist.md` 及其 `scripts/measurement-contract.cjs`、`scripts/assert-no-wrap.cjs`、`scripts/assert-column-align.cjs` | `browser-e2e`、`visual-detail` | 提供 schema v3 独立 coverage manifest、稳定路由键、完整列/行索引、按钮换行、表头与对齐、全文提示可达及固定列遮挡判据。独立 contract 测试覆盖 PASS、FAIL、INCONCLUSIVE 和参数错误。 |

## 许可

以下 MIT 声明适用于本参考列出的 Qoder 上游内容及其在 Claude 包中适配的脚本和 substantial portions。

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
