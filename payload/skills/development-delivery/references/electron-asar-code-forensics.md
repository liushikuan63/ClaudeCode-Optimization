---
name: electron-asar-code-forensics
description: Inspect minified or near-binary Electron bundles by bounded byte search, function extraction and reviewed isolated execution; use for packaged-code evidence, not archive extraction or patching.
---

# Electron ASAR 只读取证

使用本技能目录中的 `scripts/asar-peek.cjs` 检查打包的 `app.asar` 或类似 bundle。工具按字节保留偏移，以 UTF-8、单层及双层 `\uXXXX` 形态搜索字符串，可提取候选函数，并能在单独 Node 子进程执行调用方给出的纯函数表达式。

```bash
P="<installed Claude config>/skills/development-delivery/scripts/asar-peek.cjs"
A="<verified application path>/resources/app.asar"
node "$P" --selftest
node "$P" find "$A" 'literal copied from the observed error' --ctx 320 --max 5
node "$P" fn "$A" --name functionName --hint <observed-byte-offset> --out <isolated-scratch-file>
```

- 先验证安装包或已安装应用的来源、版本、SHA-256 和当前运行进程。字节一致只能证明对象身份，不证明应用文件是原始出厂版本。
- 字符串零命中不是“实现不存在”的证据。优先复制真实错误文本中的短字面量；bundle 可能重命名标识符、压缩空格或把 Unicode 转义。区分 0=匹配、1=无匹配、2=参数或输入问题。
- 命令输出只打印有界的可读上下文，避免把二进制 NUL 或完整超长行倾倒进控制台。`--out` 只写调用方指定的 scratch 文本，不修改目标包。
- 大括号配对提取器处理字符串、template literal 和注释，不处理正则表达式字面量。查看提取结果并让 Node 编译失败时停止，不能把不平衡片段当作完整函数。
- `exec` 会执行由目标包提取的代码。先审查完整函数、依赖与传入表达式，只运行已确认无文件、网络、权限或其他外部副作用的函数，并使用临时子进程。工具自测只证明固定夹具，不证明目标 bundle 的格式或代码安全。
- 不解包、不改写目标 `app.asar`，不把打包代码补丁操作混入只读取证。目标文件的修复、备份和上线须另用获授权流程。

## 来源与许可状态

此方法与随包 `asar-peek.cjs` 适配自 Qoder-Optimization 的 Electron ASAR 取证能力，来源固定到 `v0.4.4` 提交 `f7c15213249753077a5277c25f992855f1596727`。30 个源码文件哈希及本地核心 ZIP SHA-256 `323112511a105d95d0ff3d552f63bd000ec35a29b4fbdfd6331f72aa6e39fa09` 见[Qoder 方法适配记录](../../benign-request-triage/references/qoder-043-adaptation-map.md)。公开核心 ZIP 已完成字节回读，auxiliary assets 因 CDN HTTP 502 未验证。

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
