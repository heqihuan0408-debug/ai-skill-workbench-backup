# Data Plan

复刻用户提供的原分享页（录屏 + 截图，2026-12-25 提供）：Agent Skills 数据快照，
295 个 Skill，七个栏目（社媒专区 / 国内专区 / 本周趋势 / 场景实战 / 全部 Skill /
工具适配图 / 总安装榜），快照定格 2026 年 12 月 6 日 08:19（北京时间）。

## Sources

- 原页录屏与截图（用户提供）：结构、版式、栏目、卡片字段，以及录屏可见条目的
  文字与数字（总安装榜 Top 20、本周趋势前 8、社媒热门、分类计数 110/38/21/56/57/9/4、
  国内专区来源计数 15/8/5/2/1、页脚口径说明）逐字复刻。
- skills.sh 公开榜单（2026-12-25 抓取 https://skills.sh/ 首页榜单数据，含每条的
  累计安装与 8 周周安装序列）：补齐 295 条同口径数据。快照周取周序列对应
  2026-12-06 的一周（与录屏可见的本周新增/涨幅逐项吻合，如 find-skills 10.9万 ▼3.5%、
  security-and-hardening 4,605 ▼4.7%）；累计安装按当前值减去快照周之后三周新增回推，
  录屏可见条目以录屏数字为准。
- skills.sh 各 Skill 详情页（https://skills.sh/<source>/<skill>，2026-12-25 逐条抓取
  295 条）：英文描述（编辑整理成中文「能干啥/痛点/为什么火/实际场景/适合谁」）与
  GitHub Star（详情页标注，源自所在仓库）。2026-12-25 审计后再次逐条抓取 295 条
  详情页完整描述（JSON-LD），据此逐条重写六个字段并新增每条自己的「适配工具」，
  六字段各 295 条互不重复，禁止分类套话与重复句式。
- 国内专区未录到的条目按来源与主题补齐，不标安装量（无统一口径，页内已说明）。

## Design intent

米白底、深绿选中胶囊、金色点缀、衬线大标题；单页长滚动，顶部栏目锚点切换；
社媒专区金边框、国内专区绿边框；卡片点击弹详情抽屉（累计/本週新增/本週涨幅 +
①干什么的·用在哪 ②为什么这么火 ③没它之前有多痛 ④实际场景/适合谁/适配工具 +
skills.sh 与 GitHub 链接）。仅主人可见。旧版收藏/置顶/新建需求功能已移除。

## 国内专区改进（2026-12-25）

- 用户新录屏（国内专区逐条完整版）：
  导语、五来源说明、31 条全部字段（能干啥/解决的痛点/为什么火/用在哪/平台标签/来源·查看原文）
  逐字覆盖旧文案；旧版自行搜索补充、与录屏不符的条目与费用/上手字段全部移除。字号小一档。
- 查看原文原链接（2026-12-25 逐条验证 HTTP 200）：
  - 红狐 15 条：红狐官方《红狐 Skills 广场完全指南》目录表逐条「查看」链接，
    形如 https://redfox.hk/skills/no/a5KMM8Xb（来源头 https://redfox.hk/skills）。
  - GitHub 8 条：GitHub API 搜索核对仓库（星数与录屏文案吻合），如
    https://github.com/imraywang/wewrite（录屏地址栏亦可见）、https://github.com/JimLiu/baoyu-skills；
    来源头为清单 https://github.com/UnderleveledBuilder/awesome-social-media-skills 。
  - 腾讯 WorkBuddy 5 条：WorkBuddy 官方文档对应章节，如
    https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/WorkBuddy-Zero-Cost-Skill-Top-10/Skill-Scanner ；
    浏览器操控无独立章节，链接官方浏览器操作章 Agent-Browser，卡内小字已说明无公开条目页。
  - 魔搭 2 条：API 技能查看原文为其 ClawHub 条目页 https://clawhub.ai/chenghd511/skills/modelscope-api ，
    另附魔搭 Skills 中心入口 https://modelscope.cn/skills ；媒体处理类视频技能的官方社区实测帖
    （modelscope.cn/posts，录屏可见）未能定位确切 URL，查看原文链接到魔搭 Skills 中心媒体处理类
    代表条目 https://modelscope.cn/skills/listimulate/kling-4-video-api ，不编造帖子地址。
  - Dify 1 条：https://marketplace.dify.ai/plugin/langgenius/wecom-bot 。

## 社媒专区 / 场景详情 / 本周趋势改进（2026-12-25）

- 社媒专区录屏 （用户提供的录屏）：
  本周社媒热门（涨幅 5 条 + 累计 5 条）、按平台看（小红书/抖音/B站/微博/公众号/视频号录到；
  知乎/快手/YouTube/TikTok/Instagram/X/LinkedIn 未录到，保留现有组合并标注「待录屏核对」；
  B站只录到定位句与首卡 ai-video-generation，亦标注待核对）、按环节看 6 环节组合与导语、
  保温杯串联五步、容易搞混三组，卡片字段逐字覆盖旧文案。
- 场景实战录屏 （用户提供的录屏）：
  场景卡芯片可点开详情抽屉；grill-me / Superpowers 入口（using-superpowers，30.8万/6,844/▲4.5%）/
  systematic-debugging（36.3万）/ code-review / handoff 五条按录屏逐字（含「你可以这样对 Agent 说」、
  ④实际场景编号步骤、主场行）。其余场景芯片（frontend-design、agent-browser、ai-video-generation、
  higgsfield-youtube-thumbnail、pdf、last30days-skill）同样可点开对应详情。
- 本周趋势录屏 （用户提供的录屏）：
  趋势榜 8 条卡片与详情（①②③+适配工具，无④/适合谁）逐字覆盖；figma 带「需要 HyperFrames CLI」标签，
  适配工具为 HeyGen HyperFrames 生态说明；higgsfield-websites 分类为编码工作流。
- 全站字号统一小一档：栏目题 text-2xl、卡片题 text-lg、正文 text-sm、导航/胶囊 text-sm，七栏目层级一致；
  国内专区文案未动，仅随统一字号。

## GitHub 公开备份（2026-12-25）

- 用户要求把工作台备份到 GitHub，公开仓库直接备份。仓库：
  https://github.com/heqihuan0408-debug/ai-skill-workbench-backup
  （用户本人账号下新建，公开，备份前为空仓库）。
- 备份内容：页面源码（client/、server/、drizzle/ 与根配置）、295 条数据
  （server/src/catalog.ts 及导出的 data/skills.json、data/skills.md）、
  七栏目编辑内容（client/src/content.ts）、README.md 与本说明的清理版。
- 公开副本清理了本地路径：录屏文件路径改为文字说明，package.json 本地
  依赖路径改为 lucide-react 公开版本号 0.545.0，space.json 描述改为
  工作台本身说明。未包含 app.db、图标、构建产物、审计截图、bun.lock
  （原因见 README.md）。页脚已加备份仓库链接。
