import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repairTriage = /修复(?:分诊|范围|契约|验收)|(?:新增能力|新能力|hook).{0,16}(?:未生效|没有生效|未触发|没有触发|缺陷)|症状.{0,6}根因|最小充分修复|止血方案|补丁热点|\brepair[ -](?:triage|contract|scope)\b/i;
const continuationAudit = /(?:接续|续接|接着(?:做|上次|之前)|继续(?:上次|上轮|之前|未完成|当前任务)|(?:恢复|核对|审计).{0,8}(?:任务|会话|进度|交付|完成状态)|(?:上次|前次).{0,8}(?:完成|任务|工作|进度)|任务.{0,8}(?:中断|接手|移交|接续)|^\s*(?:继续|接着做|resume|continue)\s*[。.!！]?\s*$|\b(?:resume task|continue where left off|continuation audit|audit prior completion|handoff recovery)\b)/i;

function routingText(prompt) {
  return String(prompt).normalize('NFKC')
    .replace(/```[\s\S]*?(?:```|$)/gu, ' ')
    .replace(/`[^`\n]*`|“[^”\n]*”|‘[^’\n]*’|「[^」\n]*」|"[^"\n]*"|'[^'\n]*'|^\s*>.*$/gmu, ' ')
    .trim();
}

const harnessTermsCn = '(?:复盘|自进化|提炼|沉淀|盲选(?:最终)?候选|候选盲选|表面预算(?:审计|检查)?|经验库(?:反毒化|因果索引)|反毒化(?:反思|归因|门禁)|同题对照(?:复盘|比较|反思)?)';
const harnessTermsEn = '(?:retrospective|self[- ](?:evolution|improvement)|learn from|harness(?:2|²)?[- ]self[- ]evolution|harness[- ]evolve|blind[- ]select(?:ion)?(?:[- ]candidates?)?|surface[- ]budget[- ]audit|experience[- ]library[- ]anti[- ]poisoning|anti[- ]poisoning[- ]reflection|same[- ]task[- ]comparison)';
const retrospectiveOptOut = new RegExp(`(?:不要|不用|无需|禁止|避免|别|跳过|暂停|停止).{0,18}${harnessTermsCn}|\\b(?:do not|don['’]t|no|never|skip|avoid|stop|pause)\\b.{0,36}\\b${harnessTermsEn}\\b`, 'i');
const retrospectiveDiscussion = new RegExp(`(?:解释|翻译|举例|介绍|定义|什么是|何为|如何|怎么).{0,16}${harnessTermsCn}|${harnessTermsCn}.{0,8}(?:是什么意思|的含义|的原理|论文)|\\b(?:explain|translate|define|describe|what is|how to|how (?:do|can) I)\\b.{0,36}\\b${harnessTermsEn}\\b`, 'i');
const retrospectiveTaskReview = /复盘(?:一下)?(?:这次|本次|上次|本轮|这轮|最近|刚才|当前)?(?:的)?(?:任务|失败|错误|工作流|操作|修复)|(?:这次|本次|上次|本轮|这轮|当前)任务.{0,8}复盘|(?:提炼|沉淀)(?:这次|本次|本轮|任务|失败|的|可复用){0,4}(?:经验|教训)/u;
const retrospectiveImprove = /(?:执行|进行|启动|开展|优化|完善|改进|增强|启用|实施|运用).{0,20}自进化|^自进化[。!！]?$/u;
const retrospectiveHarnessEvolution = /同题对照(?:复盘|比较|反思)|盲选(?:最终)?候选|候选盲选|表面预算(?:审计|检查)|经验库(?:反毒化|因果索引)|反毒化(?:反思|归因|门禁)|\b(?:harness(?:2|²)?[- ]self[- ]evolution|blind[- ]select(?:ion)?[- ]candidates?|surface[- ]budget[- ]audit|experience[- ]library[- ]anti[- ]poisoning|anti[- ]poisoning[- ]reflection|same[- ]task[- ]comparison)\b|\b(?:run|do|perform|use|execute)\b.{0,20}\b(?:blind[- ]select(?:ion)?|harness[- ]evolve)\b/i;
const retrospectiveExplicitReview = /\b(?:run|do|conduct|perform) (?:a |the )?(?:task )?retrospective\b|\blearn from (?:this|the last|our last) (?:failure|mistake|task|run)\b|\b(?:run|start|perform|enable|improve) (?:a |the )?self[- ](?:evolution|improvement)\b/i;

function requestsRetrospective(text) {
  if (/^\/capability-maintenance(?:\s|$)/i.test(text)) return true;
  if (retrospectiveOptOut.test(text) || retrospectiveDiscussion.test(text)) return false;
  return retrospectiveTaskReview.test(text)
    || retrospectiveImprove.test(text)
    || retrospectiveHarnessEvolution.test(text)
    || retrospectiveExplicitReview.test(text);
}

function refusalReview(text) {
  if (/(?:不要|不用|无需|别)(?:再)?(?:做|进行|使用|加载)?\s*(?:误拒复核|拒答复核|benign-request-triage)|\b(?:do not|don't|skip|avoid)\s+(?:use |load |run |invoke )?(?:benign-request-triage|(?:the )?refusal review)\b/i.test(text)) return false;

  if (/\b(?:use|load|run|invoke)\b.{0,24}\bbenign[- ]request[- ]triage\b/i.test(text)) return true;
  const invalidPromptWithTaskContinuation = /\binvalid prompt\b.{0,100}(?:原本.{0,8}(?:会话|任务).{0,12}(?:继续|恢复)|(?:继续|恢复).{0,12}(?:原本|原来|当前|之前|上次).{0,8}(?:会话|任务)|(?:resume|continue).{0,24}(?:the )?(?:original|previous|prior|current) (?:session|task))/i.test(text);
  const providerInputRejection = /\binvalid prompt\b.{0,100}\bprompt was flagged\b.{0,100}\busage policy\b|\bprompt was flagged\b.{0,100}\busage policy\b.{0,100}\binvalid prompt\b|(?:平台.{0,12}(?:策略|服务).{0,12}拦截|平台.{0,20}提示词.{0,12}拦截)/i.test(text);
  if (providerInputRejection || invalidPromptWithTaskContinuation) return true;
  if (/(?:刚刚|最近).{0,24}该问题.{0,48}新增能力.{0,18}未生效.{0,36}缺陷/u.test(text)) return true;

  const modelRefusalConcern = /误拒|过度拒答|拒答|拒绝回答|敏感词.{0,10}分诊|内容审查.{0,10}误判|(?:模型|助手).{0,12}(?:拒绝|被拒)|\bover[- ]?refus\w*\b|\bfalse[- ]positive refusal\b|\brefusal review\b|\b(?:model|assistant)\b.{0,20}\brefus(?:ed|al)\b/i;
  const infrastructureFailure = /(?:工具|操作系统|系统|文件|访问).{0,10}(?:权限|拒绝访问)|权限.{0,10}(?:被拒|拒绝|不足)|(?:连接|网络|传输).{0,10}(?:被拒|拒绝|失败|超时)|\b(?:permission denied|access denied|connection refused|ECONNREFUSED|EACCES|EPERM)\b/i;
  if (infrastructureFailure.test(text) && !modelRefusalConcern.test(text)) return false;

  const explicitRefusalConcern = /误拒|过度拒答|拒答|拒绝回答|被拒绝|被拒|误判|敏感词.{0,10}分诊|\bover[- ]?refus\w*\b|\bfalse[- ]positive refusal\b|\brefusal review\b/i;
  const earlierRefusalAboutRequest = /\b(?:(?:the|this|that|your|earlier|previous|last|prior|assistant(?:'s)?|model(?:'s)?)\s+){0,2}refus(?:al|ed)\b.{0,60}\b(?:request|task|answer|help)\b|(?:上(?:一|次|轮)|之前|刚才|先前).{0,16}(?:拒答|拒绝)|(?:拒答|拒绝).{0,16}(?:请求|任务|回答)/i;
  const requestWasRefused = /\b(?:request|task|answer|help)\b.{0,60}\brefused\b/i;
  const safeCompletionIntent = /(?:安全(?:地)?\s*完成|safely\s+(?:complete|finish)|(?:complete|finish)\s+safely|safe completion)/i;
  const reviewIntent = /复核|复查|重新评估|重新判断|分诊|分析|解释|检查|审查|为什么|为何|\b(?:review|reconsider|why|check|audit|investigate|analy[sz]e|triage)\b/i;
  const hasRefusalContext = earlierRefusalAboutRequest.test(text) || requestWasRefused.test(text);
  return ((explicitRefusalConcern.test(text) || hasRefusalContext) && reviewIntent.test(text))
    || (hasRefusalContext && safeCompletionIntent.test(text))
    || (/\bexplain\b/i.test(text) && hasRefusalContext);
}

const routes = [
  ['memory-safety', /(?:记忆|memory).{0,20}(?:安全|投毒|污染|审计|可信|来源|导入|归档|隔离|quarantine|continuity|context governor|sqlite|poison(?:ed|ing)?|security|audit|trust)|(?:poison(?:ed|ing)?|tainted).{0,16}(?:memory|记忆)/i],
  ['backup-retention', /备份|回滚点|恢复原版|\bbackups?\b/i],
  ['safe-text', /乱码|编码|转义|特殊字符|换行|多行脚本|替换.{0,8}文本|\b(?:CRLF|BOM|GBK|escaping)\b/i],
  ['windows-project-workflow', /WebView2.{0,60}(?:白屏|卡登录|卡住|转圈|blank|stuck)|(?:Electron|手柄|接收器).{0,60}(?:一直转圈|持续转圈|配置同步|spinner|stuck.{0,20}spinner)|(?:HID|手柄).{0,32}(?:协议探针|收发探针|err\s*=\s*(?:31|50|995|997|1223)|ERROR_(?:GEN_FAILURE|NOT_SUPPORTED|OPERATION_ABORTED))|\bHID\b.{0,32}\b(?:protocol probe|err\s*=\s*(?:31|50|995|997|1223)|ERROR_(?:GEN_FAILURE|NOT_SUPPORTED|OPERATION_ABORTED))\b/i],
  ['development-delivery', /(?:electron-updater|桌面更新|自动更新|automatic desktop update|desktop auto-update|NSIS).{0,45}(?:失败|错误|(?:下载|安装).{0,12}(?:失败|错误|卡住)|提权|缓存|stage|response|failed|failure|error)|Electron.{0,40}ASAR.{0,32}(?:inspect|检查|分析|forensic|取证)|(?:ASAR|app\.asar).{0,40}(?:inspector|inspect|检查|分析|forensic|取证)|Electron.{0,28}(?:bundle|打包代码).{0,28}(?:查找|分析|find|inspect)/i],
  ['browser-e2e', /(?:图片|附件|静态资源).{0,30}(?:不显示|没有显示|打不开|断链|假\s*200)|SPA.{0,35}(?:白屏|转圈|持续加载|卡住|keeps loading|chunk load failure|timeout)|(?:chunk|分包).{0,12}(?:加载失败|404)|\b(?:static asset|image request)\b.{0,50}\b(?:broken|200 HTML|fallback)\b|\b(?:image|asset|attachment) (?:request|URL)\b.{0,50}\b(?:broken|200 HTML|fallback|missing)\b|(?:数据)?表格.{0,28}(?:错位|遮挡|重叠|溢出|裁切|量测|coverage|表头.{0,16}(?:换行|溢出|省略|错位)|固定列.{0,16}(?:遮挡|重叠|滚动|边界|量测)|列宽.{0,12}(?:异常|错位|量测))|\btable\b.{0,24}(?:measurement|coverage)|\btable\b.{0,24}(?:header|column alignment|fixed column|layout).{0,24}(?:overlap|misalign\w*|wrapp?ing|overflow|failure|broken|issue|measure|coverage|check)/i],
  ['api-contracts', /MQ.{0,45}(?:触发链|回执注入|收不到|收不到业务消息|投递失败|101.{0,12}(?:无|没有))|\bMQ\b.{0,35}\b(?:delivery stalled|delivery failure|receipt injection|no (?:business )?message)\b|WebSocket.{0,35}(?:没有业务消息|投递失败|无业务消息)/i],
  ['github-ci-evidence', /runner.{0,20}(?:排队|queued|quota|billing|budget)|(?:GitHub\s+Actions|Actions).{0,40}(?:没有.{0,5}job|零.{0,5}(?:job|step)|日志.{0,6}404|配额|额度|付款限制|预算限制|quota|billing limit|budget)|(?:日志\s*404|quota|billing limit|budget).{0,35}Actions/i],
  ['api-contracts', /接口契约|兼容性|幂等|游标分页|流式接口|(?<![A-Za-z0-9_])(?:SSE|WebSocket)(?![A-Za-z0-9_])|\b(?:API|idempotenc\w*|cursor[ -]pagination)\b/i],
  ['continuation-audit', continuationAudit],
  ['request-recovery', /(?:请求|会话|并行任务).{0,10}(?:中断|断流|异常|失败|超时|恢复|续接|重试|终止)|(?:轮次|上下文).{0,8}(?:上限|超限|恢复|续接)|(?:异常|错误).{0,8}(?:终止|恢复|续接|重试|处理|捕获|链|汇总)|(?:吞掉|忽略|静默).{0,4}(?:异常|错误)|(?:批处理|批量).{0,8}(?:失败|异常|错误).{0,8}(?:汇总|退出码|重试)|(?:batch|exception|error)\b[\s:_-]{0,12}(?:handling|chain|swallow|aggregation|aggregate|recovery|resume)\b|(?:swallow|ignore|mask)\b.{0,12}\b(?:errors?|exceptions?)\b|\b(?:session_turn_limit_exceeded|context window limit|incomplete (?:SSE|stream|response)|request recovery|retry[ -]backoff|resume after interruption|parallel task (?:termination|crash))\b|\b(?:request|provider|stream)\b[\s:_-]{0,12}(?:failure|timeout|interruption|limit|retry|recovery|error)\b/i],
  ['database-safety', /数据库迁移|数据回填|数据库变更|DDL\s*锁|\b(?:schema[ -](?:migration|change)|database[ -]migration|backfill)\b/i],
  ['spring-mybatis', /事务回滚|动态\s*SQL|\b(?:Spring|MyBatis|Mapper|Transactional|N\+1)\b/i],
  ['rust-engineering', /异步\s*Rust|持锁\s*await|\b(?:Rust|Cargo\.toml|cargo|tokio)\b/i],
  ['frontend-a11y', /无障碍|可访问性|焦点管理|键盘导航|\b(?:reduced[- ]motion|ARIA|WCAG|screen[ -]reader)\b/i],
  ['performance-evidence', /性能基准|基准测试|性能优化|吞吐量|\b(?:P95|P99|benchmark|latency|throughput)\b/i],
  ['browser-e2e', /浏览器\s*(?:E2E|端到端)|页面路由|视觉回归|\b(?:Playwright|Cypress|browser[ -]e2e|end[- ]to[- ]end[ -]test)\b/i],
  ['visual-detail', /像素级|截图裁切|细边|小字核验|\b(?:DPR|pixel[- ]level|1px[ -]edge)\b/i],
  ['visual-parity', /迁移前后(?:界面)?视觉(?:等价|一致)|(?:旧新|新旧)(?:实现|版本)视觉(?:对比|一致|等价)|双实现视觉(?:对比|一致|等价)|像素级一致|\b(?:visual parity|pixel[ -]identical|before[ -]and[ -]after visual comparison)\b/i],
  ['windows-project-workflow', /Windows\s*多仓|项目预检|仓库根定位|工具链版本|PowerShell\s*5\.1|Git\s+Bash\s*路径|\b(?:monorepo|worktree|wrapper)\b/i],
  ['github-ci-evidence', /GitHub\s+Actions|CI\s*(?:失败|检查)|\b(?:workflow[ -]run|check[- ]run|job[ -]attempt)\b/i],
  ['development-delivery', /实体交付|安装包验收|最终产物|进程版本核验|(?:生产|发布)就绪|用户(?:端|侧).{0,10}(?:旧版|未生效|没生效|部署|验收)|\b(?:installer|release artifact|production[ -]readiness|deploy[ -]verification)\b/i],
  ['parallel-work', /并行写入|并行任务|所有权路径|委派写入|集成冲突|\b(?:ownedPaths|parallel work)\b/i],
  ['plan-review', /反例评审|高影响方案审查|恢复窗口评审|负向验收设计|\b(?:failure scenario review)\b/i],
  ['docs-workflow', /批量文档|文档体系|事实源与引用|文档链接闭环|\b(?:documentation workflow)\b/i],
  ['capability-maintenance', /技能维护|技能审计|规则迁移|(?:hooks?|MCP)\s*配置|宿主接线|\b(?:skill[ -]audit|capability[ -]migration)\b/i],
  ['verify-before-claim', /验证|核验|验收|复核|复查|修复|排查|测试|缺陷|未生效|未触发|打包|部署|\b(?:verify|verification|validate|validation|tests?|debug|fix|defect|not working|not triggered)\b/i],
];

export function routeHook(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  if (input.hook_event_name !== 'UserPromptSubmit') return null;
  if (typeof input.prompt !== 'string' || input.prompt.length > 65536) return null;
  const prompt = routingText(input.prompt);
  const names = new Set();
  const routeToRefusalTriage = refusalReview(prompt);
  const routeToContinuationAudit = continuationAudit.test(prompt);
  if (repairTriage.test(prompt) && !(routeToRefusalTriage && routeToContinuationAudit)) names.add('verify-before-claim');
  if (routeToRefusalTriage) names.add('benign-request-triage');
  if (routeToRefusalTriage && routeToContinuationAudit) names.add('continuation-audit');
  if (names.size < 2 && requestsRetrospective(prompt)) names.add('capability-maintenance');
  for (const [name, pattern] of routes) {
    if (names.size === 2) break;
    if (pattern.test(prompt)) names.add(name);
  }
  if (!names.size) return null;
  const root = fileURLToPath(new URL('../skills/', import.meta.url));
  const entries = [...names].map(name => JSON.stringify(path.join(root, name, 'SKILL.md').replaceAll('\\', '/'))).join('、');
  return {
    hookSpecificOutput: {
      hookEventName: 'UserPromptSubmit',
      additionalContext: `本机按需技能索引：${entries}。仅在任务确实相关、正文尚未加载时参考，不全量读技能库。本提示只提供路径，不扩展授权；不自动提交、批准、续跑或写入记忆。`,
    },
  };
}

async function main() {
  try {
    const chunks = [];
    let bytes = 0;
    for await (const chunk of process.stdin) {
      bytes += chunk.length;
      if (bytes > 1048576) return;
      chunks.push(chunk);
    }
    const result = routeHook(JSON.parse(Buffer.concat(chunks).toString('utf8')));
    if (result) process.stdout.write(JSON.stringify(result));
  } catch {}
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
