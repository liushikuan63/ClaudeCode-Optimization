---
name: windows-project-workflow
description: 在 Windows 多仓、monorepo、worktree 或混合脚本项目中定位真实验证入口与当前工具链时使用。
---

# Windows 项目预检

- 从当前路径向上、向下辨认实际仓库根、嵌套仓、worktree 与适用的 CLAUDE.md/AGENTS.md 指令；历史目录清单和仓库名称只是线索。不要把真实数据、安装包或用户目录误认为可清理临时副本。
- 按当前仓库的锁文件、wrapper、目标平台和 CI 选择运行入口；版本号只从本仓工具配置和执行器现场读取。不统一升级全机工具，不把 Web 构建当作原生/设备验证。
- 确认代码是否生成、被生成物的上游和正式门禁；测试 skip、忽略数与报告要核实，不凭命令返回码或无日志宣称全量通过。
- Windows 命令问题沿实际解释器、argv/路径转换、编码/原始字节、stdout/stderr 与退出码分层排查。PowerShell 5.1、PowerShell 7、Git Bash 的路径和编码规则不同；先确认实际 shell，不盲目套用路径或 BOM 修复。
- WebView2 登录白屏按当前宿主、进程树、应用日志、WebView2 Runtime 和用户数据目录定位。除 Electron 外，.NET、WinUI、原生 Win32 和其他 WebView2 宿主也要按实际进程识别。复用现有后台日志与诊断入口，记录网络端点的来源和时刻，单次连接快照仅反映该时刻状态。
- 进程采样须关联 executable path、PID、parent PID 与进程创建时间，避免 PID 重用或实例切换混淆窗口、日志和网络读数。只记录本次采样观察到的端点和时间，不用一次没有 TCP 连接的快照排除 DNS、UDP/QUIC、代理或瞬时请求失败。
- Electron 客户端或设备同步转圈沿渲染进程、IPC、主进程、插件及设备链定位。将应用界面文字、遮罩清除条件、错误处理和超时兜底同一版本对应。HID/Win32 探针中的 `err=31` 对应 `ERROR_GEN_FAILURE`，仅表示一般设备失败；`err=50` 对应 `ERROR_NOT_SUPPORTED`，`995` 对应 `ERROR_OPERATION_ABORTED`。检查 HID collection、报告长度、report ID 和支持的协议。同步 I/O 的取消要求等工作线程退出后再关句柄。单次错误、成功写入或没有观察到应答都不能证明固件永久阻塞或请求未送达。[官方错误码表](https://learn.microsoft.com/en-us/windows/win32/debug/system-error-codes--0-499-)
- 不把设备验证文档中的占位路径当作当前已安装探针。发送数据前确认探针来源、散列、协议与帧的只读语义；Claude 分享包不包含 Qoder 的私有 HID 探针。ASAR 检查使用 `development-delivery` 提供的受限工具，并遵循其隔离执行限制。

WebView2、Electron 与 HID 规则的对应上游文件见[Qoder 方法适配记录](../benign-request-triage/references/qoder-043-adaptation-map.md)。
- 失败保留首个现场，一次只改一个诊断变量；“重跑变绿”只证明本次重跑通过，不能证明根因已修复。没有运行项目时，将结果标作静态检查和缺口。
