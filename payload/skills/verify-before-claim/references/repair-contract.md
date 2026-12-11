# 修复分诊与调用方验收

从一次真实失败开始。记录用户预期、实际表现、版本、调用入口和第一个失败断言。沿调用链给出能解释现象的证据，注明尚未确定的环节和能区分假设的下一项检查。保存证据前隐去凭据和无关个人数据。

- **恢复与定位**。根因仍不确定时，当前授权覆盖的可逆恢复或止血可以先做。保留首个失败证据，核对恢复后的可见结果、适用期限和撤销方法，再继续定位。恢复后成功一次仅证明本次恢复有效。
- **选择范围**。明确允许改动的调用方、数据、配置及应保留的本地定制和兼容行为。只有存在实质不同的方案时才比较影响、回归风险、验证成本和可逆性。已有授权支持推荐路径时直接推进。会产生超出授权的生产副作用、费用或不可逆变更时，只暂停对应动作。
- **验证结果**。通过原生产调用方重走失败路径，再测一个受影响的兼容入口或相邻负对照。核对调用方可观察的结果、数据副作用和恢复状态，记录版本、命令、退出码及跳过项。无法复现或到达目标系统时，明确替代检查覆盖了哪一层。

例如，导出完成但列表仍显示旧版本，可沿列表请求查验返回的缓存版本。用户已授权回滚时，先保留原响应、恢复可用版本并重新查询。缓存原因仍待证实时继续检查失效路径。修复后从列表入口再测一次导出，并验证另一份文档的版本仍正确。

本流程适配自 Qoder-Optimization 的 `repair-contract`，保留上游许可。[上游修复分诊](https://github.com/liushikuan63/Qoder-Optimization/tree/7e29efea7a2991d6b1a76a1b494c469087cb8d88/skills/repair-contract) · [上游许可证](https://github.com/liushikuan63/Qoder-Optimization/blob/7e29efea7a2991d6b1a76a1b494c469087cb8d88/LICENSE)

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
