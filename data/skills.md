# AI Skill 工作台 · 295 个 Skill（数据快照 2026-12-06 08:19 北京时间）

安装量与周趋势来自 skills.sh，Star 来自 GitHub。结构化数据见同目录 `skills.json`。

## 1. find-skills

- 来源：vercel-labs/skills · 分类：浏览器 / 自动化
- 累计安装：469万 · 本周新增：10.9万 · 本周涨幅：-3.5% · GitHub Star：44,900
- 能干啥：帮你从技能目录里发现并安装合适的 Agent Skill。你说清想完成的事，它判断有没有现成技能、该装哪一个，普通问答则不会乱推荐。
- 痛点：技能数量成千上万，光看名字猜不出哪个对口，自己翻目录又慢又容易装错。
- 为什么火：它是 Vercel 官方的找技能入口，很多人装其他 Skill 前先装它探路，所以成了全站的起点。
- 实际场景：想让 Agent 帮你做小红书选题却不知道装什么，先让它搜一圈候选技能并说明各自用途，再挑一个安装。
- 适合谁：刚开始用 Agent Skills、还摸不清生态的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；安装时需要能访问技能仓库的网络。
- 链接：[skills.sh](https://skills.sh/vercel-labs/skills/find-skills) · [GitHub](https://github.com/vercel-labs/skills)

## 2. agent-browser（Vercel Labs）

- 来源：vercel-labs/agent-browser · 分类：浏览器 / 自动化
- 累计安装：188万 · 本周新增：13万 · 本周涨幅：+7.5% · GitHub Star：56,800
- 能干啥：给 Agent 用的浏览器自动化命令行：打开网页、填表单、点按钮、截图、抓数据，还能测 Web 应用和 Electron 桌面应用。用在没有 API、只能在网页里动手办事时。
- 痛点：很多后台不开放接口，登录、筛选、导出全靠人肉点，重复操作还容易抄错行。
- 为什么火：浏览器是大量工作的最后一公里，它让 Agent 真能自己上网操作，Vercel Labs 出品又降低了信任门槛。
- 实际场景：每周五去三个运营后台导数据：它逐个登录选日期导出，再把关键页面截图带回来核对。
- 适合谁：要反复在网页后台办事、或做 Web QA 的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；运行需要本机或云端浏览器环境，登录站点要你提供账号授权。
- 链接：[skills.sh](https://skills.sh/vercel-labs/agent-browser/agent-browser) · [GitHub](https://github.com/vercel-labs/agent-browser)

## 3. design-mobile-apps

- 来源：designed-by-ai/skills · 分类：设计 / 前端
- 累计安装：184万 · 本周新增：3.7万 · 本周涨幅：+0.0% · GitHub Star：74
- 能干啥：用 Sleek 设计移动 App 屏幕、编辑 Sleek 项目，再把设计落成 React Native 或 HTML 代码。用在先出手机界面稿、再交付开发时。
- 痛点：手机界面在桌面思维下设计总不对劲，设计稿和代码之间还要手工对齐一遍。
- 为什么火：它把 Sleek 的移动端设计和代码实现接成一条线，做 App 的人不用在两个工具间搬运。
- 实际场景：做一款记账 App：先在 Sleek 里排好首页和记一笔页面，再生成 React Native 组件接进项目。
- 适合谁：做移动 App 的独立开发者和产品设计师
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；实际设计需要 Sleek 账号，落地代码面向 React Native 或 HTML 项目。
- 链接：[skills.sh](https://skills.sh/designed-by-ai/skills/design-mobile-apps) · [GitHub](https://github.com/designed-by-ai/skills)

## 4. HyperFrames CLI

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：184万 · 本周新增：9.1万 · 本周涨幅：-4.7% · GitHub Star：113,200
- 能干啥：HyperFrames 的命令行中枢：脚手架建项目、检查帧、改时间线、预览、渲染、分享和看项目历史，还能读 JSON 定位失败原因。用在用 HTML 做视频的全过程。
- 痛点：用代码做视频时，预览和渲染环节一出错就两眼一抹黑，不知道卡在哪一步。
- 为什么火：它是 HyperFrames 工具链的入口，装整套的人第一步就是配好 CLI。
- 实际场景：一条产品视频渲染失败，它读项目 JSON 找出出错的帧，修好后重新预览再导出。
- 适合谁：用 HyperFrames 做视频的开发者和内容团队
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要本机装 HyperFrames CLI 与 Node 环境，渲染在本机完成。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/hyperframes-cli) · [GitHub](https://github.com/heygen-com/hyperframes)

## 5. HyperFrames（HeyGen）

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：181万 · 本周新增：9.4万 · 本周涨幅：-3.9% · GitHub Star：113,200
- 能干啥：HyperFrames 的总入口：用 HTML 渲染成视频，做发布片、讲解片、音乐视频、图表、地图、竖屏短片、标题卡、字幕和叠加层都先读它。用在任何 HyperFrames 视频开工前。
- 痛点：想用网页技术做视频，却不知道渲染契约和工作循环，写出来的画面和成片对不上。
- 为什么火：HeyGen 把写 HTML 出视频做成完整链路，这个入口装着整套规则，是所有 HyperFrames 用户的必读件。
- 实际场景：给新功能做 30 秒发布片：先按它的契约搭场景和字幕，再逐段预览调整节奏。
- 适合谁：会写 HTML、想批量出视频的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；配合 HyperFrames CLI 使用，画面由 HTML/CSS 渲染成本地视频文件。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/hyperframes) · [GitHub](https://github.com/heygen-com/hyperframes)

## 6. media-use

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：171万 · 本周新增：9.2万 · 本周涨幅：-4.8% · GitHub Star：113,200
- 能干啥：为 HyperFrames 视频找或做一切素材：音乐、音效、图片、图标、Logo、配音、数字人、生成视频、字幕稿、抠图和调色，还能混排已放置的音频。用在画面有了、素材还缺时。
- 痛点：做视频光凑素材就耗半天：找音乐怕版权、配音要另开工具、画面发灰还不会调。
- 为什么火：它把素材这一步收进同一条流水线，HeyGen 服务和免费本地工具都能接，省掉到处找素材的功夫。
- 实际场景：讲解片缺背景音乐和配音，它找好免版权音乐、生成旁白，再把两者音量混到不打架。
- 适合谁：做 HyperFrames 视频、常被素材卡住的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；部分生成能力走 HeyGen 服务需账号额度，也有免费本地工具路线。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/media-use) · [GitHub](https://github.com/heygen-com/hyperframes)

## 7. reddit-automation

- 来源：flowkit-labs/skills · 分类：研究 / 信息抓取
- 累计安装：169万 · 本周新增：10万 · 本周涨幅：-5.5% · GitHub Star：66
- 能干啥：在 Reddit 上找真正需要你产品的人：扫对口版块里求推荐、吐槽痛点、提竞品的帖子并排序，再起草真诚有帮助、公开表明身份的回复。用在做海外社区获客时。
- 痛点：在 Reddit 硬广会被版主删帖封号，手动刷帖又找不到真正有需求的那几条。
- 为什么火：它走的是先贡献价值、表明身份、不刷水军的正路，做海外增长的人缺的正是这种不翻车打法。
- 实际场景：一款笔记工具上线前，先找出三条抱怨现有工具太贵的帖子，逐条写好回复等你审核再发。
- 适合谁：做海外产品、想靠 Reddit 获客的独立开发者
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；回复由你人工审核发布，不自动发帖，遵守各版块自荐规则。
- 链接：[skills.sh](https://skills.sh/flowkit-labs/skills/reddit-automation) · [GitHub](https://github.com/flowkit-labs/skills)

## 8. grill-me

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：167万 · 本周新增：4万 · 本周涨幅：+4.3% · GitHub Star：356,600
- 能干啥：像面试官一样追问你的方案：一个接一个的问题，把模糊想法逼成清晰规格。
- 痛点：想法停留在脑子里很美好，一落地全是没想清的坑
- 为什么火：玩法太有传播性了：让 AI 像面试官一样反过来拷问你。很多人第一次被问到哑口无言，才发现自己的方案全是漏洞——这种体验很容易被分享出去。
- 实际场景：产品经理拿着一句「做个会员体系」来找开发，grill-me 会连珠炮追问：会员分几级？升级规则？退款后降级吗？问完一轮，原本一句话的需求变成一份谁都没法误解的规格说明。
- 适合谁：产品经理、独立开发者、写方案总被挑漏洞的人
- 你可以这样对 Agent 说：你可以这样对 Agent 说：「/grill-me 拷问一下我这个产品方案」
- 步骤：
  1. 把你一句话的想法或初稿方案发给它
  2. 它一次问一个问题，每个都逼你做具体选择
  3. 你回答后它顺着答案继续深挖矛盾和遗漏
  4. 全部问完，输出一份被拷问过的完整规格
- 主场：主场：Claude Code（其他主流 Agent 也能装）
- 适配工具：最早在 Claude Code 社区走红的编码工作流；通过 skills CLI 也能装进 Codex、Cursor、Windsurf 等其他 Agent。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/grill-me) · [GitHub](https://github.com/mattpocock/skills)

## 9. hyperframes-registry

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：158万 · 本周新增：8.9万 · 本周涨幅：-4.0% · GitHub Star：113,200
- 能干啥：约 450 个现成的 HyperFrames 块和组件，以可编辑源码安装：转场、叠加层、标题、动态字体、字幕、图表、地图叠加、3D 和镜头运动。用在想加某个视觉效果又不想从零写时。
- 痛点：每个视频元素都从零写，CRT 扫描线、故障效果、胶片颗粒这类常见效果反复造轮子。
- 为什么火：装 HyperFrames 套件的人顺手把组件库配齐，现成块改改就能用，省的是实打实的时间。
- 实际场景：视频要加一个数据图表动画，先从注册表装现成图表块，换上自己的数字和配色。
- 适合谁：用 HyperFrames 出片、想少写重复效果的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；通过 hyperframes add 安装组件源码，需要 HyperFrames 项目环境。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/hyperframes-registry) · [GitHub](https://github.com/heygen-com/hyperframes)

## 10. grill-with-docs

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：142万 · 本周新增：3.2万 · 本周涨幅：+7.0% · GitHub Star：356,600
- 能干啥：拷问计划的同时同步产出文档：边问边写 ADR 决策记录和术语表。用在重要设计既要想清、又要留档时。
- 痛点：需求聊得热闹，落到代码里却和现有文档对不上，几个月后没人记得当时为什么这么定。
- 为什么火：把问清需求和对齐文档合二为一，是 Matt Pocock 套件里的高频件，团队协作尤其吃这一套。
- 实际场景：定支付方案时逐项拷问，结论同步写进 ADR，术语统一进词汇表，新人接手不用再猜。
- 适合谁：要做架构决策、又怕决策没留痕的团队
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；产出是仓库里的 Markdown 文档，不依赖外部服务。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/grill-with-docs) · [GitHub](https://github.com/mattpocock/skills)

## 11. 架构改进（improve-codebase-architecture）

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：135万 · 本周新增：2.8万 · 本周涨幅：+5.0% · GitHub Star：356,600
- 能干啥：扫描代码库找值得深化的模块机会，先出一份可视化 HTML 报告，你挑中哪处它再陪你拷问细节。用在老项目越改越难改、不知道先动哪里时。
- 痛点：存量项目人人都有，架构问题都看得见却排不出优先级，乱改一通风险更大。
- 为什么火：它把架构体检做成可视报告加逐项深挖，出自口碑套件，存量项目维护者几乎都用得上。
- 实际场景：接手三年的老项目，先扫出耦合最重的五个模块，挑订单模块细化改造方案。
- 适合谁：维护存量代码、想逐步还技术债的开发者
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要能读本地代码仓库，报告以 HTML 文件形式生成。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/improve-codebase-architecture) · [GitHub](https://github.com/mattpocock/skills)

## 12. tdd

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：132万 · 本周新增：2.9万 · 本周涨幅：+6.8% · GitHub Star：356,600
- 能干啥：测试驱动开发流程：先写失败测试，再写实现，红绿重构循环推进，也覆盖集成测试。用在想给 AI 编码加护栏时。
- 痛点：AI 写代码快但没护栏，改一处崩三处，出问题才发现早已埋雷。
- 为什么火：给 Agent 编码加上测试先行的纪律，是团队敢放手让它改代码的前提。
- 实际场景：修一个偶发扣款 bug：先写能复现的失败测试，再改实现让它变绿，最后重构清理。
- 适合谁：用 AI 写功能又怕回归的开发者
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要项目有可运行的测试框架，语言不限。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/tdd) · [GitHub](https://github.com/mattpocock/skills)

## 13. grilling

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：123万 · 本周新增：4.2万 · 本周涨幅：+7.2% · GitHub Star：356,600
- 能干啥：对你的计划、决策或想法进行不依不饶的拷问，压力测试你的思考。用在拍板前想被泼冷水、查漏洞时。
- 痛点：自己想方案容易自我说服，盲点要等上线后才暴露，代价最高。
- 为什么火：它不写代码只提问，适用面比编码技能宽得多，做决策的人都想被这样问一轮。
- 实际场景：考虑要不要砍掉免费版，它连环追问留存、转化和口碑影响，逼你把假设说清。
- 适合谁：面临重要决策、想先被挑战一轮的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；纯对话，无外部依赖。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/grilling) · [GitHub](https://github.com/mattpocock/skills)

## 14. setup-matt-pocock-skills

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：122万 · 本周新增：2.7万 · 本周涨幅：+3.5% · GitHub Star：356,600
- 能干啥：给仓库配置 Matt Pocock 工程技能的前置设置：接好 issue 跟踪器、定 triage 标签词表、排好领域文档布局。用在第一次用这套工程技能之前，只需跑一次。
- 痛点：技能装好了却不知道你的 issue 在哪、标签怎么分，每次都要重新交代背景。
- 为什么火：它是整套工程技能的地基，装套件的人都会先跑这一件把仓库配好。
- 实际场景：新仓库启用套件前，先把 GitHub Issues 接好、标签词表定死，后面 triage 和 to-spec 直接能用。
- 适合谁：准备长期用 Matt Pocock 工程技能的团队
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；会写仓库配置文件，需要 issue 跟踪器的访问权限。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/setup-matt-pocock-skills) · [GitHub](https://github.com/mattpocock/skills)

## 15. handoff

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：122万 · 本周新增：2.7万 · 本周涨幅：+4.5% · GitHub Star：356,600
- 能干啥：把当前工作整理成交接文档，让另一个人（或另一个 Agent）能无缝接手。
- 痛点：上下文一断，之前聊的全丢了，接手的人一脸懵
- 为什么火：对话越长、协作越多，「上下文丢了要从头讲一遍」就越常见。它把交接做成固定动作，又是 Matt Pocock 工作流里的一环，装整套的人会连它一起装上。
- 实际场景：休假前用它把手头做到一半的功能整理成交接文档：做到哪了、为什么这么设计、剩下的坑在哪。同事（或你自己开的新会话）看完就能接着干，不用翻聊天记录考古。
- 适合谁：经常切换项目、协作开发或用多个 Agent 会话的人
- 主场：主场：Claude Code（其他主流 Agent 也能装）
- 适配工具：最早在 Claude Code 社区走红的编码工作流；通过 skills CLI 也能装进 Codex、Cursor、Windsurf 等其他 Agent。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/handoff) · [GitHub](https://github.com/mattpocock/skills)

## 16. frontend-design

- 来源：anthropics/skills · 分类：设计 / 前端
- 累计安装：121万 · 本周新增：3.2万 · 本周涨幅：+2.3% · GitHub Star：211,600
- 能干啥：Anthropic 官方的设计指导：为新 UI 或改版定有辨识度的视觉方向、字体和版式选择，避免模板感。用在做落地页、产品界面怕撞脸时。
- 痛点：AI 生成的界面一眼就是紫渐变加三卡片，拿出去见客户都心虚。
- 为什么火：官方出品又直击 AI 界面千篇一律的痛点，几乎成了做前端的人的标配。
- 实际场景：给新产品做官网：先定字体层级和配色方向，再逐段生成首屏、卖点和定价区。
- 适合谁：没有专职设计师的创业者和独立开发者
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；Claude Code 里是原生体验，其他 Agent 装同一份文件也能用。
- 链接：[skills.sh](https://skills.sh/anthropics/skills/frontend-design) · [GitHub](https://github.com/anthropics/skills)

## 17. ui-taste

- 来源：leonxlnx/taste-skill · 分类：设计 / 前端
- 累计安装：118万 · 本周新增：3万 · 本周涨幅：-4.6% · GitHub Star：0
- 能干啥：taste-skill 套件的品味入口，帮 Agent 按套件的审美标准发现并选用合适的设计技能。用在想让界面摆脱 AI 味、又不知道该调用哪件风格技能时。
- 痛点：风格技能有一排，名字都像那么回事，选错一件整站气质就跑偏。
- 为什么火：它是 taste-skill 的门面，装套件的人先从这里找到对口的那件。
- 实际场景：落地页想做高级感，先让它按目标气质推荐风格技能，再动手改版。
- 适合谁：在用 taste-skill 套件做界面的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；与 leonxlnx/taste-skill 其余风格技能配套使用。
- 链接：[skills.sh](https://skills.sh/leonxlnx/taste-skill/ui-taste) · [GitHub](https://github.com/leonxlnx/taste-skill)

## 18. triage

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：115万 · 本周新增：2.5万 · 本周涨幅：+4.7% · GitHub Star：356,600
- 能干啥：把 issue 和外部 PR 推进 triage 状态机：分类、验证、必要时拷问澄清，最后写成 Agent 能直接执行的简报。用在 issue 攒了一堆不知道先修哪个时。
- 痛点：开源项目 issue 越积越多，真假 bug、优先级、信息缺失全混在一起，维护者光分拣就耗掉大半精力。
- 为什么火：它把分拣做成有状态机的流水线，产出还是可直接派活的简报，维护者最缺这个。
- 实际场景：周一打开积压的 40 个 issue，它逐个分类验证，能派活的写成简报，缺信息的列出要追问的点。
- 适合谁：维护开源项目或内部需求池的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要能访问项目的 issue 跟踪器，如 GitHub Issues。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/triage) · [GitHub](https://github.com/mattpocock/skills)

## 19. remotion-best-practices

- 来源：remotion-dev/skills · 分类：视频 / 内容创作
- 累计安装：114万 · 本周新增：6.3万 · 本周涨幅：+6.6% · GitHub Star：10,200
- 能干啥：Remotion 全部技能的路由器：按你当前的问题把你导向对口的那件 Remotion 技能。用在用 React 做视频、不知道该查哪件时。
- 痛点：Remotion 技能拆得很细，渲染、字幕、标记各一件，遇到问题不知道先看哪件。
- 为什么火：它是官方套件的总入口，装 Remotion 技能的人第一件就是它。
- 实际场景：视频字幕对不齐，先经它路由到字幕技能，再按那件的规范调整。
- 适合谁：用 Remotion 做视频的 React 开发者
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；与 remotion-dev/skills 其余技能配套，项目需装 Remotion。
- 链接：[skills.sh](https://skills.sh/remotion-dev/skills/remotion-best-practices) · [GitHub](https://github.com/remotion-dev/skills)

## 20. ai-video-generation

- 来源：101-skills/superpowers · 分类：视频 / 内容创作
- 累计安装：113万 · 本周新增：2.3万 · 本周涨幅：-0.2% · GitHub Star：45
- 能干啥：AI 视频生成的完整工作流：从提示词、分镜到逐镜生成、拼成片，不会拍也不会剪，也能做出一条完整的短视频。
- 痛点：想发视频但不会拍不会剪，请人做又贵又慢
- 为什么火：一个入口聚合几十个视频模型，不用逐个平台注册充值，是很多人第一个 AI 视频工具。
- 实际场景：新品上架当天出一条 15 秒短视频：开盖特写、倒水热气、放进通勤包，三个镜头讲完卖点。
- 适合谁：小商家、自媒体和做内容运营的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；生成走 Maku CLI 背后的模型服务，需要账号与额度。
- 链接：[skills.sh](https://skills.sh/101-skills/superpowers/ai-video-generation) · [GitHub](https://github.com/101-skills/superpowers)

## 21. ai-avatar-video

- 来源：101-skills/superpowers · 分类：视频 / 内容创作
- 累计安装：112万 · 本周新增：2.2万 · 本周涨幅：-0.1% · GitHub Star：45
- 能干啥：数字人 / 头像视频生成：让虚拟形象开口讲一段脚本。
- 痛点：真人口播录制耗时，改一个词就要重录整段
- 为什么火：口播类内容需求稳定，数字人省掉录制环节，改文字就能重出一条，复用率高。
- 实际场景：培训老师每周录一期 3 分钟政策解读，写好脚本直接生成，政策变了改文字重出。
- 适合谁：做培训、解读和口播带货的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；生成走 inference.sh CLI 的模型服务，需要账号额度。
- 链接：[skills.sh](https://skills.sh/101-skills/superpowers/ai-avatar-video) · [GitHub](https://github.com/101-skills/superpowers)

## 22. ai-image-generation

- 来源：101-skills/superpowers · 分类：视频 / 内容创作
- 累计安装：112万 · 本周新增：2.2万 · 本周涨幅：-0.2% · GitHub Star：45
- 能干啥：AI 图片生成工作流：提示词组织、出图与迭代的成套打法。
- 痛点：AI 出图风格飘忽，一篇文章配图像拼凑的
- 为什么火：一个入口试遍主流生图模型，成套打法比单次抽卡稳定，装的人自然多。
- 实际场景：一篇文章要配一组统一风格的图：先定风格词，再批量生成、挑图、局部微调。
- 适合谁：做内容、电商和营销视觉的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；生成走 Maku CLI 背后的模型服务，需要账号与额度。
- 链接：[skills.sh](https://skills.sh/101-skills/superpowers/ai-image-generation) · [GitHub](https://github.com/101-skills/superpowers)

## 23. twitter-automation

- 来源：101-skills/superpowers · 分类：视频 / 内容创作
- 累计安装：112万 · 本周新增：2.2万 · 本周涨幅：-0.2% · GitHub Star：45
- 能干啥：X / Twitter 内容自动化：发帖、互动与运营流程的成套 Skill
- 痛点：社交账号断更、发帖全靠临时想
- 为什么火：出海做内容的人越来越多，X 是主阵地之一，自动化运营是刚需。
- 实际场景：新品发布周排好七天帖子，到点自动发，互动数据回来再调整下一轮选题。
- 适合谁：重心在 X 的出海运营和独立开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；走 inference.sh CLI，需要 X 账号授权，自动互动注意平台风控。
- 链接：[skills.sh](https://skills.sh/101-skills/superpowers/twitter-automation) · [GitHub](https://github.com/101-skills/superpowers)

## 24. codebase-design

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：110.8万 · 本周新增：2.9万 · 本周涨幅：+6.2% · GitHub Star：356,600
- 能干啥：深模块设计的共享词汇表：设计或改进模块接口、找深化机会、决定接缝放哪、让代码更可测也更方便 AI 导航。用在模块边界混乱、改一处牵一片时。
- 痛点：模块拆得又碎又浅，接口比实现还复杂，AI 和新人读代码都绕晕，改动处处牵连。
- 为什么火：它给团队一套谈模块设计的共同语言，其他技能也引用这套词汇，所以成了套件的底座之一。
- 实际场景：订单模块接口有十几个参数，先按深模块词汇重新划边界，把复杂度收进模块内部。
- 适合谁：做架构设计、想让代码对 AI 更友好的开发者
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；纯方法论与词汇，不依赖外部服务。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/codebase-design) · [GitHub](https://github.com/mattpocock/skills)

## 25. teach

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：108.4万 · 本周新增：2.5万 · 本周涨幅：+3.4% · GitHub Star：356,600
- 能干啥：在当前工作区里教你一个新技能或概念：先定学习目标，再用一节节短课加练习带你学，多次会话持续跟进进度。用在想系统学会一个工具或概念时。
- 痛点：看教程当时都懂，过一周全忘；自学没人盯进度，学到哪算哪。
- 为什么火：它把教学做成有目标、有记录、跨会话的状态化过程，和一次性问答完全不同。
- 实际场景：想学会用 Git 变基：它先问你为什么学，再排短课边讲边练，每次回来接着上次进度。
- 适合谁：想系统自学新工具或新概念的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；在本地工作区维护学习记录文件，不依赖外部服务。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/teach) · [GitHub](https://github.com/mattpocock/skills)

## 26. diagnosing-bugs

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：107.8万 · 本周新增：2.8万 · 本周涨幅：+5.5% · GitHub Star：356,600
- 能干啥：难 bug 和性能退化的诊断闭环：先稳定复现，再缩小范围定位根因，最后验证修复。用在东西坏了、报错、变慢又找不到原因时。
- 痛点：偶发 bug 最折磨人，改一版看似好了，过两天又复发，全靠猜。
- 为什么火：它把资深工程师的排障纪律写成闭环，专治越修越乱，所以口碑传得快。
- 实际场景：接口偶发超时，它先构造复现脚本，再逐层排除到连接池配置，修完跑验证确认。
- 适合谁：被疑难 bug 和性能退化缠住的开发者
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要能在本地仓库跑复现和测试。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/diagnosing-bugs) · [GitHub](https://github.com/mattpocock/skills)

## 27. web-design-guidelines

- 来源：vercel-labs/agent-skills · 分类：设计 / 前端
- 累计安装：102万 · 本周新增：2.8万 · 本周涨幅：+4.0% · GitHub Star：36,300
- 能干啥：按 Vercel 的 Web 界面规范审查 UI 代码：可访问性、交互细节和最佳实践逐项核对。用在上线前给界面做合规体检时。
- 痛点：界面看起来没问题，键盘导航、焦点状态、触控尺寸这些细节却处处漏检。
- 为什么火：Vercel 官方规范加自动审查，等于把大厂的界面检查清单装进 Agent。
- 实际场景：落地页上线前审一遍，它指出三处对比度不足和一处焦点丢失，逐项修掉。
- 适合谁：做 Web 界面、想过一遍规范的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；审查对象是本地 UI 代码，不依赖外部服务。
- 链接：[skills.sh](https://skills.sh/vercel-labs/agent-skills/web-design-guidelines) · [GitHub](https://github.com/vercel-labs/agent-skills)

## 28. vercel-react-best-practices

- 来源：vercel-labs/agent-skills · 分类：编码工作流
- 累计安装：101.8万 · 本周新增：2万 · 本周涨幅：-4.1% · GitHub Star：36,300
- 能干啥：Vercel 工程团队的 React 与 Next.js 性能规范：数据获取、包体积、组件写法逐项优化。用在写或重构 React/Next.js 代码怕性能翻车时。
- 痛点：页面能跑但首屏慢、包体积大，优化全靠经验，改完也不知道有没有效。
- 为什么火：官方性能经验打包成技能，写 Next.js 的人几乎人手一份。
- 实际场景：商品列表页加载慢，它按规范改数据获取方式并拆包，首屏明显变快。
- 适合谁：写 React 和 Next.js 的前端开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；面向 React/Next.js 项目，无额外服务依赖。
- 链接：[skills.sh](https://skills.sh/vercel-labs/agent-skills/vercel-react-best-practices) · [GitHub](https://github.com/vercel-labs/agent-skills)

## 29. hyperframes-animation

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：100.6万 · 本周新增：130 · 本周涨幅：+6.6% · GitHub Star：113,200
- 能干啥：HyperFrames 的全部动画知识：原子动效规则、多阶段场景蓝图、转场、动效设计技法，以及 GSAP、Lottie、Three.js 等七个运行时适配器。用在给视频加动效或审计现有编排时。
- 痛点：视频画面有了却死气沉沉，自己写动画又容易节奏乱、和渲染时间线对不齐。
- 为什么火：它把动效规则和蓝图成套打包，还覆盖 24 种命名文字动画，做 HyperFrames 动效绕不开它。
- 实际场景：标题入场太生硬，它挑两条动效规则组合出弹性入场，再检查整段编排的节奏。
- 适合谁：给 HyperFrames 视频做动效的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；配合 HyperFrames 项目，动画运行时按需引入 GSAP 等库。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/hyperframes-animation) · [GitHub](https://github.com/heygen-com/hyperframes)

## 30. implement

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：100.5万 · 本周新增：2.6万 · 本周涨幅：+6.6% · GitHub Star：356,600
- 能干啥：按一份规格或一组工单把活真正实现出来。用在需求已经定稿、只差动手写代码时。
- 痛点：规格写得再好，落地时步骤散乱，写到一半忘了验收标准。
- 为什么火：它是 Matt Pocock 流程里从想清到做完的执行段，和拷问、拆票技能首尾相接。
- 实际场景：拿到团队邀请的规格和工单，它逐项实现并对照验收标准自查，最后交付可测的版本。
- 适合谁：手里有明确规格、想让 Agent 稳步交付的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要在本地仓库写代码并跑测试。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/implement) · [GitHub](https://github.com/mattpocock/skills)

## 31. code-review

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：97.8万 · 本周新增：2.9万 · 本周涨幅：+6.1% · GitHub Star：356,600
- 能干啥：按真实工程师的标准审查代码变更：找问题、讲原因、给改法。
- 痛点：代码没人审，上线了才发现低级问题
- 为什么火：小团队和独立开发者普遍缺一个靠谱的审查者，它正好补上这个位置，而且审查标准来自真实工程经验，不是泛泛而谈。
- 实际场景：提交 PR 前先让它审一遍：它指出一处并发下会重复扣款的竞态、一处没处理空数组的边界，每条都讲清为什么是问题、建议怎么改，而不是泛泛说「代码不错」。
- 适合谁：独立开发或小团队、缺一个靠谱审查者的人
- 主场：主场：Claude Code（其他主流 Agent 也能装）
- 适配工具：最早在 Claude Code 社区走红的编码工作流；通过 skills CLI 也能装进 Codex、Cursor、Windsurf 等其他 Agent。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/code-review) · [GitHub](https://github.com/mattpocock/skills)

## 32. ask-matt

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：97.6万 · 本周新增：2.4万 · 本周涨幅：+4.8% · GitHub Star：356,600
- 能干啥：Matt Pocock 技能集的路由器：说清你的处境，它告诉你该用哪个技能或走哪条流程。用在装了一整套却不知道从哪件开始时。
- 痛点：套件有几十件技能，名字相近用途交叠，选错一件白忙半天。
- 为什么火：它是整套技能的问路口，装套件的人遇到拿不准就先问它。
- 实际场景：手里有个模糊想法不知道先拷问还是先拆票，问它一句就得到明确的流程顺序。
- 适合谁：装了 Matt Pocock 套件、常拿不准选哪件的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；纯对话路由，无外部依赖。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/ask-matt) · [GitHub](https://github.com/mattpocock/skills)

## 33. to-spec

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：95.6万 · 本周新增：2.8万 · 本周涨幅：+6.2% · GitHub Star：356,600
- 能干啥：把当前对话整理成一份规格并发布到项目 issue 跟踪器，不再追问，只综合已经聊清的内容。用在需求聊透了、要落成正式规格时。
- 痛点：聊得热火朝天，关掉窗口就没了，下次实现还要重新对一遍口径。
- 为什么火：它把对话直接变规格的省事程度，用过一次就回不去，是套件里的高频件。
- 实际场景：和产品聊完导出功能，它把结论整理成规格发到 issue，开发照着做就行。
- 适合谁：经常在对话里定需求的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要能访问项目 issue 跟踪器发布规格。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/to-spec) · [GitHub](https://github.com/mattpocock/skills)

## 34. microsoft-foundry

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：95.3万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：Microsoft Foundry 的全流程：构建、部署、评估、优化、微调 Agent 与模型，管理相关资源、配额和权限。用在 Azure 上做 AI Agent 从开发到上线时。
- 痛点：Foundry 的概念和命令太多，部署失败、配额不够、评估怎么做，每步都要翻文档。
- 为什么火：微软官方技能把 Foundry 全生命周期收进一件，在 Azure 上做 Agent 的人绕不开。
- 实际场景：给客服 Agent 做上线前评估：它跑批量评测、看失败案例，再调提示词复测。
- 适合谁：在 Azure 上开发和运维 AI Agent 的团队
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 Azure 订阅与 azd/az 登录，操作真实云资源。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/microsoft-foundry) · [GitHub](https://github.com/microsoft/azure-skills)

## 35. to-tickets

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：95万 · 本周新增：2.8万 · 本周涨幅：+6.7% · GitHub Star：356,600
- 能干啥：把计划、规格或当前对话拆成一组曳光弹式工单，每张标明阻塞关系，发布到配置好的跟踪器。用在活太大、要拆成可并行推进的小步时。
- 痛点：大需求一整块塞给 Agent，做到一半才发现前置没做，进度全堵住。
- 为什么火：曳光弹拆法让每张票都能独立验证、阻塞关系一目了然，团队排活最吃这一套。
- 实际场景：支付改造拆成八张票，哪张等哪张标得清清楚楚，三个人能同时开工。
- 适合谁：要把大计划拆成可执行工单的团队
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要项目 issue 跟踪器，本地也可用文件形式保存工单。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/to-tickets) · [GitHub](https://github.com/mattpocock/skills)

## 36. wayfinder

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：94.5万 · 本周新增：2.6万 · 本周涨幅：+4.8% · GitHub Star：356,600
- 能干啥：把一大块一个会话装不下的工作，规划成 issue 跟踪器上的一张共享决策工单地图，逐个解决直到通往目标的路清晰。用在项目大到不知道从哪下手时。
- 痛点：超大项目最怕的不是难，是不知道先定什么，讨论在原地打转。
- 为什么火：它把迷雾变成可逐个点亮的决策地图，长线项目的人一看就懂价值。
- 实际场景：重构整个计费系统前，先画出决策地图：计价模型、迁移策略、兼容期逐张票定掉。
- 适合谁：接手跨周大项目、需要先理清决策的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 issue 跟踪器承载决策工单地图。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/wayfinder) · [GitHub](https://github.com/mattpocock/skills)

## 37. azure-diagnostics

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：94.4万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：用 AppLens、Azure Monitor 和资源健康度排查 Azure 生产问题，也支持无实时访问时只凭证据诊断。用在 App Service 高 CPU、容器 503、AKS 节点异常等故障时。
- 痛点：云上故障日志散在各处，半夜被叫醒还要先想去哪查，越急越乱。
- 为什么火：微软官方把生产排障路径成套写好，值班工程师遇到 Azure 故障先想到的就是它。
- 实际场景：容器应用突然 503，它按证据链查目标端口和健康探针，定位到配置漂移。
- 适合谁：负责 Azure 生产环境的值班和运维人员
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 Azure 订阅权限查监控与日志，也可只分析你提供的证据。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-diagnostics) · [GitHub](https://github.com/microsoft/azure-skills)

## 38. azure-prepare

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：94.3万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：为 azd 工作流准备 Azure 项目：生成 azure.yaml、基础设施代码（Bicep/Terraform）和 Dockerfile。用在明确要用 Azure Developer CLI 部署时。
- 痛点：第一次上 Azure 光配基础设施就劝退，文件写错一处部署就失败。
- 为什么火：它是 azd 部署链的第一环，微软官方出品，准备工作一次做对省后面无数返工。
- 实际场景：本地的 FastAPI 应用要上 Azure，它生成 azure.yaml 和 Bicep，配好托管身份再交部署。
- 适合谁：准备用 azd 把应用部署到 Azure 的开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Azure 订阅与 azd 环境，会生成基础设施文件。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-prepare) · [GitHub](https://github.com/microsoft/azure-skills)

## 39. research

- 来源：mattpocock/skills · 分类：研究 / 信息抓取
- 累计安装：94.3万 · 本周新增：2.6万 · 本周涨幅：+5.6% · GitHub Star：356,600
- 能干啥：对照高可信一手来源调查一个问题，把结论写成仓库里的 Markdown 文件。用在要查文档、核 API 事实或把阅读功课交给后台 Agent 时。
- 痛点：网上二手转述互相抄，查个 API 细节要翻半天还怕过时。
- 为什么火：它坚持一手来源并落成文件，结论可复查，做技术选型的人很吃这一套。
- 实际场景：选型前查某队列的投递语义，它翻官方文档整理成笔记并标注出处。
- 适合谁：做技术调研、要可靠出处的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要联网查一手来源，产出写入本地仓库。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/research) · [GitHub](https://github.com/mattpocock/skills)

## 40. azure-ai

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：94.2万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：构建和排查 Azure AI 服务应用：AI Search、Speech、Document Intelligence、Translator、Language、Vision、Face、Content Safety 和 OpenAI。用在接这些服务或它们报错时。
- 痛点：Azure AI 服务一排，鉴权、配额、SDK 日志各有各的坑，报错信息还像天书。
- 为什么火：微软官方把整排 AI 服务的接法和排障收进一件，接 Azure AI 的人省了逐个翻文档。
- 实际场景：文档智能接口返回 401，它按 RBAC 和密钥两条线排查，定位到角色没授对。
- 适合谁：在应用里接 Azure AI 服务的开发者
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 Azure 订阅与对应 AI 资源权限。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-ai) · [GitHub](https://github.com/microsoft/azure-skills)

## 41. azure-deploy

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：94.2万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：执行已经准备好的 Azure 部署：跑 azd up、azd deploy、terraform apply 等命令并自带错误恢复。用在基础设施和部署计划都就绪、只差按下发布键时。
- 痛点：部署命令一串，中间失败还要自己判断能不能重跑，发布窗口里最怕这个。
- 为什么火：它是 azd 链的执行段，带错误恢复，发布时少一分手忙脚乱。
- 实际场景：上线窗口到，它按部署计划执行 azd up，中途一个资源超时自动重试后成功。
- 适合谁：应用已准备好、要正式发布到 Azure 的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 .azure 部署计划、Azure 订阅与 azd 登录，会真实创建云资源。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-deploy) · [GitHub](https://github.com/microsoft/azure-skills)

## 42. azure-validate

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：94.2万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：部署前验证 Azure 就绪度：深查配置、基础设施代码、RBAC 角色、托管身份权限和前置条件。用在正式部署前做预检时。
- 痛点：部署到一半才发现权限不够或配置写错，回滚和重跑都费时间。
- 为什么火：把失败挡在部署之前，预检的价值发布过几次的人都懂。
- 实际场景：上线前跑一遍验证，它发现托管身份少了一个角色，补上后再部署一次通过。
- 适合谁：要把应用发到 Azure、怕中途失败的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 Azure 订阅权限做只读检查和 what-if 分析。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-validate) · [GitHub](https://github.com/microsoft/azure-skills)

## 43. azure-storage

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：94.1万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：Azure 存储服务全家桶：Blob、文件共享、队列、表存储和数据湖，含访问层级（热/冷/归档）选择与生命周期管理。用在选存储类型或调成本时。
- 痛点：存储类型五六种，层级选错要么性能不够要么账单吓人。
- 为什么火：微软官方把选型和层级账算清楚，存文件、做队列、搞数据湖的人都用得上。
- 实际场景：日志文件越来越多，它建议热数据留热层、90 天后自动转归档，账单降了一截。
- 适合谁：在 Azure 上存文件、消息或大数据的开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Azure 订阅与存储账号权限。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-storage) · [GitHub](https://github.com/microsoft/azure-skills)

## 44. azure-compliance

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：94万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：用 azqr 跑 Azure 合规与安全审计，另查 Key Vault 过期情况：最佳实践评估、资源审查、策略校验。用在做合规扫描或安全体检时。
- 痛点：云资源越开越多，过期证书、孤儿资源、违规配置没人盯，审计时全爆出来。
- 为什么火：官方审计路径加 Key Vault 过期检查，合规体检一次做完，省了拼凑工具。
- 实际场景：季度审计前扫一遍，它列出两个即将过期的证书和一批孤儿磁盘，逐项清理。
- 适合谁：负责 Azure 合规与安全的团队
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 Azure 订阅只读权限与 azqr 工具。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-compliance) · [GitHub](https://github.com/microsoft/azure-skills)

## 45. appinsights-instrumentation

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：94万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：给 Web 应用接 Azure Application Insights 监控：遥测模式、SDK 配置和参考实现。用在应用上线了却看不见请求、错误和性能数据时。
- 痛点：应用跑在云上像黑盒，出问题只能靠用户反馈，日志还对不上时间线。
- 为什么火：微软官方的埋点指导，APM 接对一次，后面排障都受益。
- 实际场景：给订单服务接上 App Insights，请求、依赖和异常一条链路能串起来看。
- 适合谁：要给 Azure 应用加可观测性的开发者
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 Azure 订阅与 Application Insights 资源。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/appinsights-instrumentation) · [GitHub](https://github.com/microsoft/azure-skills)

## 46. azure-resource-lookup

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：94万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：跨订阅和资源组列出、查找 Azure 资源：网站、虚拟机、存储账号、容器应用，按标签查、找孤儿资源、数类型分布。用在盘点云上到底有什么时。
- 痛点：订阅里资源开了一堆，谁开的、还有没有用，门户里翻半天也拼不出全貌。
- 为什么火：一句话盘点整个订阅，找孤儿磁盘这种省钱活也顺手做了。
- 实际场景：月底盘点，它列出所有未挂载磁盘和没打标签的资源，清理清单直接生成。
- 适合谁：管 Azure 订阅、要盘点资源的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 Azure 订阅只读权限，走 Resource Graph 查询。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-resource-lookup) · [GitHub](https://github.com/microsoft/azure-skills)

## 47. entra-app-registration

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：94万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：指导 Microsoft Entra ID 应用注册、OAuth 2.0 认证和 MSAL 集成：建注册、配 API 权限、生成服务主体。用在应用要接微软账号登录时。
- 痛点：Entra 注册的步骤和权限概念绕，配错一处登录就报错，还不知道错在哪。
- 为什么火：微软官方把注册到 MSAL 接入写成一条线，接微软登录的人照着走就行。
- 实际场景：内部工具要接公司账号登录，它带你建应用注册、配重定向 URI 和 API 权限。
- 适合谁：要接 Entra ID 登录的开发者
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 Entra 租户的管理权限。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/entra-app-registration) · [GitHub](https://github.com/microsoft/azure-skills)

## 48. azure-resource-visualizer

- 来源：microsoft/azure-skills · 分类：设计 / 前端
- 累计安装：94万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：分析 Azure 资源组，生成详细的 Mermaid 架构图，画清资源之间的关系。用在要给团队讲清云上拓扑时。
- 痛点：资源组里几十个资源，关系全靠脑补，画架构图还要手工对着门户抄。
- 为什么火：自动把真实资源变架构图，汇报和交接时省掉手工画图。
- 实际场景：接手一个资源组，它生成 Mermaid 图，网关、应用、数据库的连线一目了然。
- 适合谁：要梳理或汇报 Azure 架构的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Azure 订阅只读权限，产出 Mermaid 文本。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-resource-visualizer) · [GitHub](https://github.com/microsoft/azure-skills)

## 49. azure-kusto

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：94万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：用 KQL 查询 Azure Data Explorer（Kusto/ADX）做日志分析、遥测和时间序列分析。用在查日志、做异常检测时。
- 痛点：KQL 语法和表结构不熟，查个错误趋势要试错半天。
- 为什么火：官方把 KQL 查询套路打包，查 ADX 日志的人不用每次现查语法。
- 实际场景：支付错误率上升，它写 KQL 按小时聚合错误码，定位到某个区域的依赖故障。
- 适合谁：用 ADX 查日志和遥测数据的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 ADX 集群访问权限。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-kusto) · [GitHub](https://github.com/microsoft/azure-skills)

## 50. azure-aigateway

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：93.9万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：把 Azure API Management 配成 AI 网关：语义缓存、令牌限额、内容安全、负载均衡、MCP 限流和越狱检测。用在多个模型和 Agent 要统一治理时。
- 痛点：模型接口各接各的，成本、限流、安全策略没法统一管，账单还说不清。
- 为什么火：微软官方的 AI 网关配法，把模型治理收进一个入口，平台团队最需要。
- 实际场景：三个团队共用模型，它给每队设令牌限额并开语义缓存，重复请求直接命中。
- 适合谁：要统一治理 AI 模型调用的平台团队
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 Azure 订阅与 API Management 资源权限。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-aigateway) · [GitHub](https://github.com/microsoft/azure-skills)

## 51. design-taste-frontend

- 来源：leonxlnx/taste-skill · 分类：设计 / 前端
- 累计安装：93.3万 · 本周新增：3万 · 本周涨幅：-4.6% · GitHub Star：133,300
- 能干啥：tasteskill v2，去 AI 味的前端技能：从 247 个精选画廊站研究出的美术方向库里发牌，定创意、构图、字体、配色和版式，并用真实浏览器检查加截图修正循环把关。用在做落地页、作品集、产品页怕模板感时。
- 痛点：AI 做的页面千篇一律，换个配色还是那股模板味，客户一眼看穿。
- 为什么火：它有真实画廊研究打底又带浏览器实检，去 AI 味的效果看得见，所以传得快。
- 实际场景：给咨询公司做官网，它先发一套编辑风方向，再逐屏截图修正间距和层级。
- 适合谁：做对外页面、想摆脱模板感的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；适用于 HTML/CSS、React、Vue 等任意前端栈，检查环节需浏览器。
- 链接：[skills.sh](https://skills.sh/leonxlnx/taste-skill/design-taste-frontend) · [GitHub](https://github.com/leonxlnx/taste-skill)

## 52. hyperframes-core

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：93.2万 · 本周新增：128 · 本周涨幅：+5.8% · GitHub Star：113,200
- 能干啥：HyperFrames 的合成契约：一个可渲染项目的结构、data-* 时间属性、clip 类、轨道、子合成、变量和确定性渲染规则，写合成 HTML 前先读。用在搭视频项目骨架时。
- 痛点：不按契约写，预览和渲染对不上，时间轴错位还查不出原因。
- 为什么火：它是整套 HyperFrames 的地基文件，写合成的人都得先过这一件。
- 实际场景：新视频开工先按契约排轨道和时间属性，后面加动画和字幕都不打架。
- 适合谁：写 HyperFrames 合成 HTML 的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；配合 HyperFrames CLI 校验与渲染。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/hyperframes-core) · [GitHub](https://github.com/heygen-com/hyperframes)

## 53. azure-messaging

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：93.1万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：排查 Azure 消息 SDK 问题：Event Hubs 和 Service Bus 的连接失败、鉴权错误、消息处理和 SDK 配置。用在消息收不到、锁丢失、死信堆积时。
- 痛点：消息系统出问题最难查，锁过期、检查点、AMQP 连接，日志里全是天书。
- 为什么火：微软官方把消息 SDK 的常见故障成套写好，踩坑的人照着排查少走弯路。
- 实际场景：订单消息进了死信队列，它按锁续期和处理时长排查，发现消费者处理太慢。
- 适合谁：用 Event Hubs 或 Service Bus 的后端开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Azure 订阅与消息资源权限看日志。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-messaging) · [GitHub](https://github.com/microsoft/azure-skills)

## 54. hyperframes-creative

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：91.8万 · 本周新增：124 · 本周涨幅：+2.5% · GitHub Star：113,200
- 能干啥：HyperFrames 视频的非动画创意方向：设计规格文件、配色、字体、旁白、节拍规划、音频反应视觉和品牌风格决策。用在定视频长什么样、什么气质时。
- 痛点：画面会动了但气质不对，配色字体旁白各唱各的，成片像拼凑的。
- 为什么火：它把创意决策前置成规格，后面动画和素材都有据可依，返工少很多。
- 实际场景：做品牌发布片前先定配色和字体规格，旁白节拍排好，画面跟着节拍走。
- 适合谁：负责视频创意方向的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；与 hyperframes-animation 分工，配合 HyperFrames 项目使用。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/hyperframes-creative) · [GitHub](https://github.com/heygen-com/hyperframes)

## 55. azure-compute

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：89.6万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：Azure 虚拟机与规模集的路由器：创建 VM、推荐规格、比价格、自动扩缩、GPU/HPC 机型、容量预留。用在要开云服务器又拿不准规格时。
- 痛点：VM 规格几百种，选大了浪费钱，选小了跑不动，配额还可能不够。
- 为什么火：微软官方把选型、比价、配额检查收进一件，开机器前先问它少踩坑。
- 实际场景：给推理服务选 GPU 机型，它比了三个规格的价格和配额，推荐够用又不浪费的那台。
- 适合谁：要在 Azure 开虚拟机的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 Azure 订阅权限查规格、价格与配额。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-compute) · [GitHub](https://github.com/microsoft/azure-skills)

## 56. azure-cloud-migrate

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：88.9万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：评估并迁移跨云负载到 Azure，给报告和代码转换：Lambda 转 Functions、Beanstalk/Heroku 转 App Service、Fargate/Kubernetes/Cloud Run 转 Container Apps。用在从 AWS 或 GCP 搬家时。
- 痛点：跨云迁移概念对不上，Lambda 的写法到了 Functions 全要改，工作量估不准。
- 为什么火：官方迁移路径加代码转换，搬家的人最怕的评估和改写它都包了。
- 实际场景：把三个 Lambda 函数迁到 Azure Functions，它先出评估报告再逐个转换代码。
- 适合谁：计划把负载迁到 Azure 的团队
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要源云与 Azure 两边的访问权限。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-cloud-migrate) · [GitHub](https://github.com/microsoft/azure-skills)

## 57. azure-quotas

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：84.4万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：查和管理 Azure 各服务的配额与用量，支撑部署规划、容量验证和区域选择。用在部署报配额不足、或提前规划容量时。
- 痛点：部署到一半报 vCPU 配额不够，临时申请要等审批，发布窗口全耽误。
- 为什么火：提前查清配额和区域容量，把这种低级阻塞挡在部署之前。
- 实际场景：大促前扩容，它先查目标区域的 vCPU 配额，提前申请提升，避免当天卡住。
- 适合谁：做 Azure 容量规划和部署的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 Azure 订阅权限查配额与用量。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-quotas) · [GitHub](https://github.com/microsoft/azure-skills)

## 58. azure-upgrade

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：83.7万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：评估并升级 Azure 负载的计划、层级或 SKU，或把源码里的旧 Azure SDK 依赖现代化。用在 Functions 计划升级、App Service 迁 Container Apps、Redis 迁移时。
- 痛点：升级路径和兼容性说不清，怕升完服务中断，一直拖着用旧计划。
- 为什么火：官方把常见升级路径的评估和步骤写清，拖了很久的升级终于敢动手。
- 实际场景：Functions 从 Consumption 升 Flex Consumption，它先评估兼容性再给迁移步骤。
- 适合谁：要升级 Azure 服务计划或 SDK 的团队
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Azure 订阅权限，涉及真实资源变更需确认。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-upgrade) · [GitHub](https://github.com/microsoft/azure-skills)

## 59. azure-enterprise-infra-planner

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：81.4万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：从负载描述出发架构并置备企业级 Azure 基础设施：网络、身份、安全、合规和多资源拓扑，对齐 WAF，直接生成 Bicep 或 Terraform。用在规划落地区、中心辐射网络、多区域容灾时。
- 痛点：企业级拓扑要考虑的维度太多，网络分段、私有终结点、备份策略，漏一项审计就过不了。
- 为什么火：它面向云架构师把企业拓扑成套生成，省掉从空白文件搭起的功夫。
- 实际场景：给新业务规划落地区，它画出 hub-spoke 网络并生成订阅级 Bicep。
- 适合谁：云架构师和平台工程师
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 Azure 订阅权限，产出 Bicep/Terraform 代码。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-enterprise-infra-planner) · [GitHub](https://github.com/microsoft/azure-skills)

## 60. azure-kubernetes

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：80.8万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：规划、创建和配置生产级 AKS 集群：Day-0 清单、SKU 选择、网络选项、安全和运维，含自动扩缩、升级策略与成本分析。用在上 Kubernetes 到 Azure 时。
- 痛点：AKS 选项太多，网络模型、节点规格、升级策略选错，后面全是运维债。
- 为什么火：微软官方的生产级 AKS 指南，从建集群到调 Pod 资源都覆盖。
- 实际场景：新集群上线前，它按清单定网络和 SKU，再给 Pod 设合理的资源请求。
- 适合谁：要在 Azure 跑 Kubernetes 的平台团队
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 Azure 订阅与 AKS 管理权限。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-kubernetes) · [GitHub](https://github.com/microsoft/azure-skills)

## 61. remotion-to-hyperframes

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：79.6万 · 本周新增：3.8万 · 本周涨幅：+6.9% · GitHub Star：113,200
- 能干啥：把已有的视频代码或素材迁进 HyperFrames，并逐帧和原作对照验证，Remotion 优先，也支持 Motion Canvas、Lottie、Three.js、p5.js、Manim、After Effects 和 Blender 的产出。用在换工具链又不想重做视频时。
- 痛点：换视频工具意味着旧作品全部重做，迁过去还怕画面走样没人发现。
- 为什么火：逐帧对照验证是它的招牌，迁移后敢不敢用它说了算，存量作品多的人最需要。
- 实际场景：把 Remotion 做的产品视频迁到 HyperFrames，逐帧比对后确认字幕时序没漂移。
- 适合谁：想从其他工具迁到 HyperFrames 的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要原项目代码或渲染文件，配合 HyperFrames CLI 验证。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/remotion-to-hyperframes) · [GitHub](https://github.com/heygen-com/hyperframes)

## 62. hyperframes-keyframes

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：75.6万 · 本周新增：122 · 本周涨幅：+2.5% · GitHub Star：113,200
- 能干啥：给 HyperFrames 合成做关键帧镜头语言：推近、拉远、变焦、重构图、Ken Burns、镜头运动、视觉匹配转场，以及 GSAP/CSS/Anime.js/WAAPI 等实现。用在画面需要镜头感时。
- 痛点：静态画面拼成的视频像幻灯片，自己写关键帧又容易和时间线脱节。
- 为什么火：它专攻 seek-safe 的镜头关键帧，还带诊断命令，做视频镜头语言的人绕不开。
- 实际场景：产品特写镜头缓慢推近再甩到全景，它把两个关键帧的节奏调到不晕不跳。
- 适合谁：给 HyperFrames 视频加镜头运动的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；配合 HyperFrames 项目，动画库按需引入。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/hyperframes-keyframes) · [GitHub](https://github.com/heygen-com/hyperframes)

## 63. wizard

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：75.5万 · 本周新增：2.3万 · 本周涨幅：+3.4% · GitHub Star：356,600
- 能干啥：生成一个交互式 bash 向导，带真人一步步完成只有人能做的事：置备基础设施、配凭证和 CI 密钥、走陌生的第三方后台、做一次性迁移切换。用在步骤必须人来点、但容易漏时。
- 痛点：配密钥、走后台这种事 Agent 代不了，人照着文档做又容易跳步出错。
- 为什么火：它把人肉步骤做成带检查点的向导，专治一次性高风险操作。
- 实际场景：给新服务配 CI 密钥，向导逐项提示去哪拿、填到哪，填错当场拦住。
- 适合谁：要带人走完高风险手动流程的开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；产出本地 bash 脚本，由你亲自运行并输入凭证。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/wizard) · [GitHub](https://github.com/mattpocock/skills)

## 64. airunway-aks-setup

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：73.4万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：在 AKS 上搭 AI Runway：从裸集群到模型跑起来，含集群验证、控制器安装、GPU 评估、供应商配置和首次部署。用在要在 Kubernetes 上跑 LLM 推理时。
- 痛点：在 AKS 上跑 vLLM 这类推理，GPU、控制器、模型部署每步都有坑。
- 为什么火：微软官方把 AI Runway 上 AKS 的全程写成一条线，省掉拼凑文档。
- 实际场景：新集群接好后，它评估 GPU 容量、装控制器，再部署第一个模型验证能推理。
- 适合谁：要在 AKS 上自托管模型推理的团队
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 Azure 订阅、AKS 集群与 GPU 节点配额。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/airunway-aks-setup) · [GitHub](https://github.com/microsoft/azure-skills)

## 65. entra-agent-id

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：71万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：通过 Microsoft Graph 置备 Entra Agent 身份蓝图和每个实例的 Agent 身份，配置 OAuth 2.0 令牌交换与 AgentID 边车。用在给 AI Agent 发正式身份、做跨租户授权时。
- 痛点：Agent 要访问企业资源却没有正规身份，拿个人令牌顶替既不安全也过不了审计。
- 为什么火：微软官方的 Agent 身份方案，认真做企业 Agent 的团队迟早要过这一关。
- 实际场景：给客服 Agent 建身份蓝图，它以自己的身份调 Graph，权限范围一目了然。
- 适合谁：在微软生态做企业 Agent 的平台团队
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 Entra 租户管理权限与 Microsoft Graph 访问。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/entra-agent-id) · [GitHub](https://github.com/microsoft/azure-skills)

## 66. to-questionnaire

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：70.3万 · 本周新增：2.4万 · 本周涨幅：+6.8% · GitHub Star：356,600
- 能干啥：把一个你自己答不全的决策，变成一份给别人填的问卷。用在关键信息在别人手里、需要结构化收集时。
- 痛点：决策卡在信息缺口上，群里随口问得到的答案零散又没法汇总。
- 为什么火：它把追问做成问卷，收集回来的答案直接能支撑决策，省掉来回扯皮。
- 实际场景：要不要迁云取决于各业务线的约束，它生成问卷发给负责人，回收后汇总成决策依据。
- 适合谁：决策需要跨团队输入的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；纯文档产出，无外部依赖。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/to-questionnaire) · [GitHub](https://github.com/mattpocock/skills)

## 67. writing-for-agents

- 来源：mattpocock/skills · 分类：文档办公
- 累计安装：70万 · 本周新增：2.7万 · 本周涨幅：+7.2% · GitHub Star：356,600
- 能干啥：为 Agent 写文档的方法：创建或编辑 Skill、修改 AGENTS.md 或 CLAUDE.md 时怎么措辞才让 Agent 稳定执行。用在写技能和项目指令文件时。
- 痛点：指令写得像给人看的散文，Agent 执行起来时灵时不灵，还不知道哪句出了问题。
- 为什么火：它总结了让 Agent 听话的文档写法，写 Skill 的人几乎都来取经。
- 实际场景：项目 CLAUDE.md 越写越长效果越差，它按原则精简重组，Agent 行为立刻稳定。
- 适合谁：维护 Skill 和 Agent 指令文件的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；产出和修改本地 Markdown 文档。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/writing-for-agents) · [GitHub](https://github.com/mattpocock/skills)

## 68. slideshow

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：69.8万 · 本周新增：3.7万 · 本周涨幅：+7.6% · GitHub Star：113,200
- 能干啥：用 HyperFrames 做现场演示的幻灯片：幻灯页、分步揭示、分支热点和带演讲者备注的演示模式，也能把现有页面转成演示。用在要讲而不是要渲染视频时。
- 痛点：做演示要在幻灯软件和视频工具间二选一，动画效果和讲稿备注总缺一样。
- 为什么火：它把视频的动效能力带进现场演示，讲产品的人多了一种选择。
- 实际场景：新品发布会演示，它把产品页转成带分步揭示的幻灯，备注里写好每页讲稿。
- 适合谁：要做产品演示和汇报的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；用 hyperframes present 本地放映，需要 HyperFrames 环境。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/slideshow) · [GitHub](https://github.com/heygen-com/hyperframes)

## 69. caveman

- 来源：juliusbrussee/caveman · 分类：编码工作流
- 累计安装：69.5万 · 本周新增：1.4万 · 本周涨幅：+4.4% · GitHub Star：128,600
- 能干啥：极简沟通模式：先给答案、砍掉废话、技术事实一个不少，持续生效直到你说停。用在嫌 AI 回复太啰嗦、想省 token 时。
- 痛点：AI 回复动辄长篇大论，关键信息埋在客套话里，读起来费时还费钱。
- 为什么火：它把简洁做成可开关的模式，效果立竿见影，口碑传播极快。
- 实际场景：排障时开启它，回复只剩结论和命令，复制就能执行。
- 适合谁：嫌 AI 啰嗦、想压缩回复长度的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；纯对话风格控制，任何 Agent 可用。
- 链接：[skills.sh](https://skills.sh/juliusbrussee/caveman/caveman) · [GitHub](https://github.com/juliusbrussee/caveman)

## 70. azure-reliability

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：67.3万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：评估并提升 PaaS 应用的可靠性：扫描已部署资源看区域冗余、ZRS 存储、健康探针和多区域故障转移，出清单后分阶段修复。用在怕单点故障、要做高可用改造时。
- 痛点：应用跑在单个区域，机房一出事全站陪葬，平时却没人盘点过单点在哪。
- 为什么火：官方可靠性体检加分阶段修复，把高可用从口号变成清单。
- 实际场景：给订单服务做评估，它指出存储没开冗余、探针缺失，逐项补齐后做故障演练。
- 适合谁：负责 Azure 应用可用性的团队
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 Azure 订阅权限扫描资源，修复需你确认。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-reliability) · [GitHub](https://github.com/microsoft/azure-skills)

## 71. hyperframes-audio

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：66.5万 · 本周新增：123 · 本周涨幅：+3.4% · GitHub Star：113,200
- 能干啥：混音已放进 HyperFrames 合成的音频：淡入淡出、交叉淡化、音量自动化、闪避、EQ/压缩/混响等效果链和子混音总线。用在音乐盖住人声、音量忽大忽小时。
- 痛点：旁白和背景音乐打架，手动调音量轨道又对不齐画面节奏。
- 为什么火：它把专业混音概念搬进视频合成，音频问题不用再导出到别的软件修。
- 实际场景：讲解片音乐太抢戏，它给音乐轨加闪避，人声一出音乐自动让开。
- 适合谁：做 HyperFrames 视频、被音频问题困扰的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；处理合成内已有音频，找素材和配音走 media-use。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/hyperframes-audio) · [GitHub](https://github.com/heygen-com/hyperframes)

## 72. general-video

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：66.3万 · 本周新增：123 · 本周涨幅：-1.6% · GitHub Star：113,200
- 能干啥：没有专用工作流匹配时，手工编写或编辑自定义 HyperFrames 合成：长片、多场景、品牌混剪、蒙太奇、静态循环、素材混编。用在需求不落入现成模板时。
- 痛点：现成工作流覆盖不了的片子，只能从零摸索合成写法。
- 为什么火：它是 HyperFrames 的万能兜底件，什么片型都能接，所以装的人多。
- 实际场景：给公司周年做一支多场景混剪，它按自由结构编排素材和转场。
- 适合谁：做非常规 HyperFrames 视频的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；配合 HyperFrames CLI 预览渲染。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/general-video) · [GitHub](https://github.com/heygen-com/hyperframes)

## 73. google-agents-cli-adk-code

- 来源：google/agents-cli · 分类：编码工作流
- 累计安装：66.1万 · 本周新增：1.4万 · 本周涨幅：-4.8% · GitHub Star：6,600
- 能干啥：写和修 ADK Agent 代码，覆盖 Python、Go、Java、Kotlin、TypeScript：工具、回调、状态、子 Agent、图工作流、MCP 和实时语音。用在项目用 Google ADK 开发 Agent 时。
- 痛点：ADK 的概念和 API 更新快，自己写工具和回调容易用错姿势。
- 为什么火：Google 官方技能紧跟 ADK，写 ADK 代码的人照着它少踩版本坑。
- 实际场景：给客服 Agent 加一个查订单工具，它按 ADK 规范写好工具定义和回调。
- 适合谁：用 Google ADK 开发 Agent 的开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；面向 ADK 项目，需要对应语言环境。
- 链接：[skills.sh](https://skills.sh/google/agents-cli/google-agents-cli-adk-code) · [GitHub](https://github.com/google/agents-cli)

## 74. google-agents-cli-deploy

- 来源：google/agents-cli · 分类：编码工作流
- 累计安装：66万 · 本周新增：1.4万 · 本周涨幅：-4.9% · GitHub Star：6,600
- 能干啥：用 agents-cli 把 Agent 部署到 Agent Runtime、Cloud Run 或 GKE，含 CI/CD、Terraform、密钥、IAM、回滚和批量推理。用在 Agent 要上生产时。
- 痛点：本地跑通的 Agent 上生产要过部署、权限、密钥一堆关，文档散在各处。
- 为什么火：Google 官方把部署全流程收进一件，上线时不用自己拼命令。
- 实际场景：把导购 Agent 发到 Cloud Run，它配好 IAM 和密钥，部署后跑冒烟测试。
- 适合谁：要把 Google 生态 Agent 上线的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 Google Cloud 项目与部署权限。
- 链接：[skills.sh](https://skills.sh/google/agents-cli/google-agents-cli-deploy) · [GitHub](https://github.com/google/agents-cli)

## 75. google-agents-cli-publish

- 来源：google/agents-cli · 分类：编码工作流
- 累计安装：66万 · 本周新增：1.4万 · 本周涨幅：-5.1% · GitHub Star：6,600
- 能干啥：把已部署的 Agent 注册进 Gemini Enterprise 和 Agent Registry：通过 A2A 名片注册、列出更新或移除 Agent 与 MCP 服务器。用在 Agent 要被企业内发现和使用时。
- 痛点：Agent 部署好了却没人找得到，企业内部没有统一目录。
- 为什么火：官方发布路径，Agent 进企业目录的正规手续它全包了。
- 实际场景：把财务 Agent 注册进 Gemini Enterprise，同事在 Gemini 里就能直接调用。
- 适合谁：要把 Agent 发布到企业目录的团队
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 Google Cloud 与 Gemini Enterprise 权限。
- 链接：[skills.sh](https://skills.sh/google/agents-cli/google-agents-cli-publish) · [GitHub](https://github.com/google/agents-cli)

## 76. remotion-render

- 来源：remotion-dev/skills · 分类：视频 / 内容创作
- 累计安装：65.9万 · 本周新增：5.9万 · 本周涨幅：+7.3% · GitHub Star：10,200
- 能干啥：把 Remotion 项目导出为视频、音频或静态图。用在片子做好、要出成品文件时。
- 痛点：渲染参数选错，导出又慢画质又差，还不知道该调哪个开关。
- 为什么火：官方渲染技能把导出选项讲清，出片这一步不再靠试。
- 实际场景：宣传片定稿后导出 1080p 视频和一张封面静帧，一次出齐。
- 适合谁：用 Remotion 出片的开发者
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 Remotion 项目与 Node 环境，本地渲染。
- 链接：[skills.sh](https://skills.sh/remotion-dev/skills/remotion-render) · [GitHub](https://github.com/remotion-dev/skills)

## 77. google-agents-cli-workflow

- 来源：google/agents-cli · 分类：编码工作流
- 累计安装：65.8万 · 本周新增：1.4万 · 本周涨幅：-4.8% · GitHub Star：6,600
- 能干啥：用 agents-cli 规划并构建新 Agent，支持 ADK 或带扩展的框架：加记忆、文档搜索、OAuth、人工审批、内容审核和定时任务。用在从零做一个 Agent 时。
- 痛点：新 Agent 从哪开始搭、记忆和权限怎么加，自己摸索周期太长。
- 为什么火：Google 官方的新建流程，脚手架到功能添加一条线。
- 实际场景：做一个带文档搜索的内部助手，它规划结构、接好记忆和人工审批节点。
- 适合谁：在 Google 生态从零建 Agent 的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 agents-cli 与 Google Cloud 项目。
- 链接：[skills.sh](https://skills.sh/google/agents-cli/google-agents-cli-workflow) · [GitHub](https://github.com/google/agents-cli)

## 78. google-agents-cli-eval

- 来源：google/agents-cli · 分类：编码工作流
- 累计安装：65.8万 · 本周新增：1.4万 · 本周涨幅：-4.9% · GitHub Star：6,600
- 能干啥：用 agents-cli 评估 Agent：写评测用例、用 LLM 裁判指标打分、看分数并进入修复循环，测幻觉和工具调用。用在改完 Agent 不知道变好还是变坏时。
- 痛点：改了提示词感觉更好了，但没有量化证据，上线全靠赌。
- 为什么火：官方评估闭环把感觉变成分数，迭代 Agent 的人最需要。
- 实际场景：换模型前跑一遍评测集，幻觉率和工具调用准确率对比一目了然。
- 适合谁：要量化 Agent 质量的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 agents-cli 与评测用模型额度。
- 链接：[skills.sh](https://skills.sh/google/agents-cli/google-agents-cli-eval) · [GitHub](https://github.com/google/agents-cli)

## 79. google-agents-cli-scaffold

- 来源：google/agents-cli · 分类：编码工作流
- 累计安装：65.8万 · 本周新增：1.4万 · 本周涨幅：-4.9% · GitHub Star：6,600
- 能干啥：从框架模板创建、增强和升级 agents-cli 项目：把已有 Agent 纳入 agents-cli 管理或升到最新模板。用在项目起步或模板过期时。
- 痛点：项目结构自己搭容易和官方模板脱节，后面升级全是手工活。
- 为什么火：官方脚手架保证项目从第一天就走在正轨上。
- 实际场景：把手写的 Agent 项目迁进 agents-cli 模板，部署和评估命令立刻能用。
- 适合谁：用 agents-cli 管理 Agent 项目的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 agents-cli，部署目标另走 deploy 技能。
- 链接：[skills.sh](https://skills.sh/google/agents-cli/google-agents-cli-scaffold) · [GitHub](https://github.com/google/agents-cli)

## 80. google-agents-cli-observability

- 来源：google/agents-cli · 分类：编码工作流
- 累计安装：65.8万 · 本周新增：1.4万 · 本周涨幅：-4.9% · GitHub Star：6,600
- 能干啥：追踪和监控 Agent：本地或 Google Cloud 上的链路、日志、token 与成本、告警和看板，含对话记录存储与保留策略。用在生产 Agent 出问题要查单次对话时。
- 痛点：Agent 上线后像黑盒，用户说答错了，你连它当时调了什么工具都查不到。
- 为什么火：官方可观测方案把链路和成本一起管，生产 Agent 的标配。
- 实际场景：用户投诉一次错误回答，它按会话查到当时的工具调用和 token 消耗。
- 适合谁：运维生产 Agent 的团队
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 Google Cloud 监控权限或本地 OpenTelemetry。
- 链接：[skills.sh](https://skills.sh/google/agents-cli/google-agents-cli-observability) · [GitHub](https://github.com/google/agents-cli)

## 81. remotion-create

- 来源：remotion-dev/skills · 分类：视频 / 内容创作
- 累计安装：65.5万 · 本周新增：5.9万 · 本周涨幅：+7.4% · GitHub Star：10,200
- 能干啥：创建一个新的 Remotion 视频项目。用在从零开始用 React 做视频时。
- 痛点：新项目配置一堆，版本和模板选错，后面全是兼容问题。
- 为什么火：官方创建流程一步到位，Remotion 新手的第一件。
- 实际场景：想做数据可视化短视频，它建好项目骨架，马上能写第一个场景。
- 适合谁：刚开始用 Remotion 的 React 开发者
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 Node 环境，项目本地创建。
- 链接：[skills.sh](https://skills.sh/remotion-dev/skills/remotion-create) · [GitHub](https://github.com/remotion-dev/skills)

## 82. remotion-captions

- 来源：remotion-dev/skills · 分类：视频 / 内容创作
- 累计安装：65.5万 · 本周新增：5.9万 · 本周涨幅：+7.2% · GitHub Star：10,200
- 能干啥：给 Remotion 视频添加字幕并设计样式。用在口播视频要上字幕时。
- 痛点：字幕时序和样式手工对齐极费时，还容易和画面节奏脱节。
- 为什么火：官方字幕方案把时序和样式一起管，做口播视频的人省大功夫。
- 实际场景：三分钟口播加逐句字幕，样式和品牌色统一，导出直接能发。
- 适合谁：用 Remotion 做口播和讲解视频的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 Remotion 项目，字幕数据可来自转写工具。
- 链接：[skills.sh](https://skills.sh/remotion-dev/skills/remotion-captions) · [GitHub](https://github.com/remotion-dev/skills)

## 83. wait-what

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：65.2万 · 本周新增：2.3万 · 本周涨幅：+3.7% · GitHub Star：356,600
- 能干啥：叫停并重讲：上一条消息没讲明白，换个说法重新 pitch。用在 AI 说了一大段你却没看懂时。
- 痛点：AI 解释绕来绕去，越听越糊涂，还不好意思说没懂。
- 为什么火：一个词触发重讲，简单直接，用过的人都留着它。
- 实际场景：它解释完缓存策略你还是懵，说一句 wait-what，它换生活类比重讲。
- 适合谁：经常被 AI 解释绕晕的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；纯对话，无外部依赖，触发方式就是一句话叫停重讲。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/wait-what) · [GitHub](https://github.com/mattpocock/skills)

## 84. git-guardrails-claude-code

- 来源：mattpocock/skills · 分类：安全 / 记忆进化
- 累计安装：64.8万 · 本周新增：1.7万 · 本周涨幅：+3.4% · GitHub Star：356,600
- 能干啥：给 Claude Code 设置钩子，拦截危险 git 命令：push、reset --hard、clean、branch -D 等执行前先拦下。用在怕 Agent 手滑毁掉仓库时。
- 痛点：Agent 一条 reset --hard 就能抹掉半天工作，事后补救成本极高。
- 为什么火：把安全护栏装进钩子层，防的是最贵的事故，所以被广泛推荐。
- 实际场景：团队仓库装上护栏，Agent 想强推时被拦下并说明原因。
- 适合谁：让 Agent 在真实仓库里干活的人
- 适配工具：专为 Claude Code 钩子设计，其他 Agent 不适用；需要仓库写权限。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/git-guardrails-claude-code) · [GitHub](https://github.com/mattpocock/skills)

## 85. remotion-markup

- 来源：remotion-dev/skills · 分类：视频 / 内容创作
- 累计安装：64.5万 · 本周新增：5.8万 · 本周涨幅：+7.2% · GitHub Star：10,200
- 能干啥：Remotion 标记的最佳实践：组件结构、时间控制和写法规范。用在写 Remotion 场景代码时。
- 痛点：Remotion 写法自由度高，写得随意渲染就出怪问题。
- 为什么火：官方标记规范，写场景前过一遍少返工。
- 实际场景：写产品演示场景时按规范拆组件，时间控制清晰，改节奏不用重写。
- 适合谁：写 Remotion 场景代码的开发者
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；面向 Remotion 项目。
- 链接：[skills.sh](https://skills.sh/remotion-dev/skills/remotion-markup) · [GitHub](https://github.com/remotion-dev/skills)

## 86. remotion-interactivity

- 来源：remotion-dev/skills · 分类：视频 / 内容创作
- 累计安装：63.5万 · 本周新增：5.8万 · 本周涨幅：+7.2% · GitHub Star：10,200
- 能干啥：把 Remotion 标记组织成可在 Remotion Studio 里编辑的结构。用在希望非开发同事也能改视频文案和参数时。
- 痛点：视频全写死在代码里，改个标题都要开发重新发版。
- 为什么火：它让视频变成可编辑模板，团队协作效率完全不同。
- 实际场景：把周报视频做成 Studio 可编辑版，运营自己改数字和标题就能出片。
- 适合谁：要把视频模板交给团队复用的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 Remotion Studio 环境。
- 链接：[skills.sh](https://skills.sh/remotion-dev/skills/remotion-interactivity) · [GitHub](https://github.com/remotion-dev/skills)

## 87. remotion-docs

- 来源：remotion-dev/skills · 分类：视频 / 内容创作
- 累计安装：63.4万 · 本周新增：5.8万 · 本周涨幅：+7.1% · GitHub Star：10,200
- 能干啥：搜索 Remotion 官方文档。用在查 API 用法、参数和示例时。
- 痛点：文档站翻页找一个参数，半天过去了，还怕看到旧版本。
- 为什么火：直达官方文档的检索入口，查 Remotion 问题最快。
- 实际场景：忘了某个插值函数的参数顺序，让它查文档给出准确签名。
- 适合谁：写 Remotion 时常查文档的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要联网访问 Remotion 文档。
- 链接：[skills.sh](https://skills.sh/remotion-dev/skills/remotion-docs) · [GitHub](https://github.com/remotion-dev/skills)

## 88. remotion-saas

- 来源：remotion-dev/skills · 分类：视频 / 内容创作
- 累计安装：63.1万 · 本周新增：5.8万 · 本周涨幅：+7.3% · GitHub Star：10,200
- 能干啥：用 Remotion 构建一个应用：把视频生成做成 SaaS 产品。用在要把视频能力产品化、对外提供服务时。
- 痛点：本地能渲染不等于能做产品，队列、存储、计费全要自己设计。
- 为什么火：官方 SaaS 指南把产品化路径讲清，创业者少走弯路。
- 实际场景：做一个在线生成营销视频的工具，它规划渲染队列和素材存储方案。
- 适合谁：想用 Remotion 做视频产品的创业者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要云服务承载渲染与存储。
- 链接：[skills.sh](https://skills.sh/remotion-dev/skills/remotion-saas) · [GitHub](https://github.com/remotion-dev/skills)

## 89. writing-beats

- 来源：mattpocock/skills · 分类：文档办公
- 累计安装：62.9万 · 本周新增：1.6万 · 本周涨幅：+3.8% · GitHub Star：356,600
- 能干啥：写作的 exploit 阶段：把原始素材组装成一段有节拍的旅程，每个术语在被节拍倚重前先立稳。用在素材有了、要组织成文时。
- 痛点：素材一堆却串不起来，文章读起来像资料堆砌。
- 为什么火：Matt Pocock 写作三件套之一，专治结构散乱。
- 实际场景：把采访记录组装成人物故事，每个转折点都有节拍，术语先解释再使用。
- 适合谁：写长文和故事的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；纯写作流程，无外部依赖。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/writing-beats) · [GitHub](https://github.com/mattpocock/skills)

## 90. writing-shape

- 来源：mattpocock/skills · 分类：文档办公
- 累计安装：62.9万 · 本周新增：1.6万 · 本周涨幅：+3.9% · GitHub Star：356,600
- 能干啥：写作的 exploit 阶段：把原始素材逐段塑形成文章。用在有素材和提纲、要落成成稿时。
- 痛点：提纲列好了，逐段写出来却松散无力，改稿改到崩溃。
- 为什么火：逐段塑形的纪律让成稿质量稳定，写作三件套的收尾件。
- 实际场景：把产品复盘素材逐段塑形成内部文章，每段只讲一件事。
- 适合谁：要把素材写成文章的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；纯写作流程。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/writing-shape) · [GitHub](https://github.com/mattpocock/skills)

## 91. writing-fragments

- 来源：mattpocock/skills · 分类：文档办公
- 累计安装：62.8万 · 本周新增：1.6万 · 本周涨幅：+3.9% · GitHub Star：356,600
- 能干啥：写作的 explore 阶段：挖掘原始碎片，先不搭结构。用在想法零散、还没成型时。
- 痛点：一上来就搭结构会把好想法框死，碎片里的火花全丢了。
- 为什么火：它保护探索阶段不被过早收敛，写作三件套的起点。
- 实际场景：想写一篇关于远程工作的文章，先把观察和金句碎片全挖出来再谈结构。
- 适合谁：写作初期想法零散的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；纯写作流程。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/writing-fragments) · [GitHub](https://github.com/mattpocock/skills)

## 92. scaffold-exercises

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：62.6万 · 本周新增：1.6万 · 本周涨幅：+3.6% · GitHub Star：356,600
- 能干啥：创建练习目录结构：章节、题目、解答和讲解，并通过 lint 检查。用在做课程、要批量搭练习骨架时。
- 痛点：课程练习目录手工建又慢又不一致，格式错误到发布才发现。
- 为什么火：它把练习结构标准化并自带校验，做课的人省掉大量重复劳动。
- 实际场景：新开一章 TypeScript 练习，它生成题目、解答和讲解的完整目录骨架。
- 适合谁：做编程课程和练习集的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；在本地仓库生成目录文件。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/scaffold-exercises) · [GitHub](https://github.com/mattpocock/skills)

## 93. remotion-upgrade

- 来源：remotion-dev/skills · 分类：视频 / 内容创作
- 累计安装：62.4万 · 本周新增：5.8万 · 本周涨幅：+7.1% · GitHub Star：10,200
- 能干啥：升级 Remotion 和它的技能到新版本。用在框架发新版、项目要跟进时。
- 痛点：升级怕 breaking change，拖着不升又错过修复和新功能。
- 为什么火：官方升级路径，版本跟进不再靠猜。
- 实际场景：Remotion 发大版本，它按指南逐项改配置并跑通渲染验证。
- 适合谁：维护 Remotion 项目的开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要能改项目依赖并跑构建。
- 链接：[skills.sh](https://skills.sh/remotion-dev/skills/remotion-upgrade) · [GitHub](https://github.com/remotion-dev/skills)

## 94. migrate-to-shoehorn

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：62.2万 · 本周新增：1.6万 · 本周涨幅：+3.4% · GitHub Star：356,600
- 能干啥：把测试文件里的 as 类型断言迁移到 @total-typescript/shoehorn，支持部分测试数据。用在测试里 as 满天飞、想类型安全时。
- 痛点：测试数据用 as 硬凑类型，字段改名了测试还假装通过。
- 为什么火：它专治测试类型的自欺欺人，TypeScript 团队一看就懂。
- 实际场景：把订单测试的 as 断言换成 shoehorn，部分数据也能类型安全。
- 适合谁：写 TypeScript 测试的开发者
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；项目需装 @total-typescript/shoehorn。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/migrate-to-shoehorn) · [GitHub](https://github.com/mattpocock/skills)

## 95. remotion-multimedia

- 来源：remotion-dev/skills · 分类：视频 / 内容创作
- 累计安装：62.2万 · 本周新增：5.8万 · 本周涨幅：+7.3% · GitHub Star：10,200
- 能干啥：通过 Mediabunny 与多媒体打交道：处理视频音频素材的读取与转换。用在 Remotion 项目要处理媒体文件时。
- 痛点：媒体格式转换和元数据读取自己写又繁琐又易错。
- 为什么火：官方推荐的媒体处理路径，和 Remotion 配合顺畅。
- 实际场景：导入一段用户上传的视频，它读出时长和尺寸再决定裁切方式。
- 适合谁：在 Remotion 里处理媒体素材的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；依赖 Mediabunny 库。
- 链接：[skills.sh](https://skills.sh/remotion-dev/skills/remotion-multimedia) · [GitHub](https://github.com/remotion-dev/skills)

## 96. setup-pre-commit

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：61.8万 · 本周新增：1.7万 · 本周涨幅：+4.0% · GitHub Star：356,600
- 能干啥：给仓库设置 Husky pre-commit 钩子：lint-staged 跑 Prettier、类型检查和测试。用在想让提交自动过质量关时。
- 痛点：格式和类型错误总在 CI 才爆，提交前没人把关。
- 为什么火：一次配好终身受益，团队代码质量的守门员。
- 实际场景：新仓库配好钩子，提交时自动格式化并跑类型检查，坏代码进不了仓库。
- 适合谁：维护团队仓库的开发者
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；在本地仓库安装 Husky 与 lint-staged。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/setup-pre-commit) · [GitHub](https://github.com/mattpocock/skills)

## 97. remotion-maps

- 来源：remotion-dev/skills · 分类：视频 / 内容创作
- 累计安装：61.7万 · 本周新增：5.8万 · 本周涨幅：+7.3% · GitHub Star：10,200
- 能干啥：用 Remotion 创建地图视频：路线动画、地点标注和地图移动。用在做旅行、物流、地理类视频时。
- 痛点：地图动画在剪辑软件里做极费时，路线绘制全靠手工描。
- 为什么火：代码画地图可复用可改数据，做地理内容的人眼前一亮。
- 实际场景：做一条自驾路线视频，地图跟着行程移动，沿途城市逐个标注。
- 适合谁：做旅行和地理类视频的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 Remotion 项目与地图数据来源。
- 链接：[skills.sh](https://skills.sh/remotion-dev/skills/remotion-maps) · [GitHub](https://github.com/remotion-dev/skills)

## 98. remotion-studio

- 来源：remotion-dev/skills · 分类：视频 / 内容创作
- 累计安装：61.4万 · 本周新增：5.8万 · 本周涨幅：+7.3% · GitHub Star：10,200
- 能干啥：预览和编辑 Remotion 视频：用 Studio 调参数、看效果。用在迭代视频画面时。
- 痛点：改一个参数就要重新渲染全片，迭代速度慢得离谱。
- 为什么火：Studio 实时预览是 Remotion 的招牌体验，调片效率翻倍。
- 实际场景：调标题动画的节奏，在 Studio 里拖参数实时看，不用反复导出。
- 适合谁：用 Remotion 迭代视频的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要本地 Remotion Studio 环境。
- 链接：[skills.sh](https://skills.sh/remotion-dev/skills/remotion-studio) · [GitHub](https://github.com/remotion-dev/skills)

## 99. loop-me

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：58.8万 · 本周新增：1.7万 · 本周涨幅：+4.3% · GitHub Star：356,600
- 能干啥：就你想构建的工作流规格拷问你，在当前工作区内把需求问透。用在想把重复工作做成自动化流程前。
- 痛点：工作流想自动化却说不清步骤和例外，做出来才发现漏了关键分支。
- 为什么火：专为工作流规格设计的拷问，和通用 grill-me 分工明确。
- 实际场景：想自动化周报流程，它追问数据源、格式、异常处理，规格一次问清。
- 适合谁：想把重复工作自动化的个人和小团队
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；在本地工作区维护规格文件。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/loop-me) · [GitHub](https://github.com/mattpocock/skills)

## 100. claude-handoff

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：56.9万 · 本周新增：1.7万 · 本周涨幅：+3.6% · GitHub Star：356,600
- 能干啥：把当前对话交接给一个新的后台 Agent 立即接手。用在你要离开、但活想继续推进时。
- 痛点：人一走任务就停，回来还要重新交代上下文。
- 为什么火：交接加后台执行合一，长任务不用人盯着。
- 实际场景：下班前把重构任务交接给后台 Agent，第二天看它推进到哪一步。
- 适合谁：用 Claude 且常跑长任务的人
- 适配工具：面向 Claude 的交接机制，需要后台 Agent 能力。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/claude-handoff) · [GitHub](https://github.com/mattpocock/skills)

## 101. emil-design-eng

- 来源：emilkowalski/skills · 分类：设计 / 前端
- 累计安装：56.2万 · 本周新增：2.2万 · 本周涨幅：+8.3% · GitHub Star：67,900
- 能干啥：Emil Kowalski 的设计工程哲学：UI 打磨、组件设计、动画决策和让软件感觉对的隐形细节，含按压悬停状态、弹出层原点、提示时机。用在做或审组件交互时。
- 痛点：界面功能都对，却总觉得糙，差的就是那些说不清的细节。
- 为什么火：Emil 是动效和组件手感的标杆人物，他的标准被前端圈当教科书。
- 实际场景：审一个下拉菜单，它指出弹出原点和缓动不对，改完手感立刻高级。
- 适合谁：做产品界面、追求手感的前端和设计师
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；纯设计指导，无外部依赖。
- 链接：[skills.sh](https://skills.sh/emilkowalski/skills/emil-design-eng) · [GitHub](https://github.com/emilkowalski/skills)

## 102. resolving-merge-conflicts

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：55.1万 · 本周新增：38 · 本周涨幅：+65.2% · GitHub Star：356,600
- 能干啥：解决进行中的 git merge 或 rebase 冲突。用在合并卡住、冲突标记满屏时。
- 痛点：冲突文件越看越乱，怕选错一边把别人的改动弄丢。
- 为什么火：它把解冲突做成有步骤的流程，专治合并恐惧症。
- 实际场景：rebase 卡在三个冲突文件，它逐个分析两边意图，给出合并方案并验证测试。
- 适合谁：经常合并分支的开发者
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要本地 git 仓库。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/resolving-merge-conflicts) · [GitHub](https://github.com/mattpocock/skills)

## 103. product-launch-video

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：54万 · 本周新增：122 · 本周涨幅：+6.1% · GitHub Star：113,200
- 能干啥：把产品或营销 URL、粘贴的脚本或简报变成产品发布宣传视频：SaaS 宣传、功能揭晓、产品演示、应用上线。用在要推广一个产品时。
- 痛点：产品上线了宣传视频还没影，请人做赶不上发布节点。
- 为什么火：给个链接就能出发布片，创业团队上线周的救命稻草。
- 实际场景：新功能发布当天，把产品页链接给它，生成一支 45 秒功能揭晓视频。
- 适合谁：做产品发布和营销的团队
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；配合 HyperFrames 渲染，抓取 URL 需联网。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/product-launch-video) · [GitHub](https://github.com/heygen-com/hyperframes)

## 104. figma

- 来源：heygen-com/hyperframes · 分类：设计 / 前端
- 累计安装：53.8万 · 本周新增：3.7万 · 本周涨幅：+9.7% · GitHub Star：113,200
- 能干啥：围绕 Figma 设计稿干活：读设计稿的尺寸、颜色、间距，或把设计稿转成网页代码。用在设计和开发交接设计稿时。
- 痛点：设计稿在 Figma 里、成片在另一个工具里，两边靠人肉对照搬运，尺寸和颜色经常对不上，改稿后还得再同步一遍
- 为什么火：设计稿在 Figma 里、成片在视频工具里，两边对接是设计协作的固定环节；它在 HyperFrames 套装里管这个进口，用设计稿出片的人会装。
- 主场：需要 HyperFrames CLI
- 适配工具：HeyGen 的 HyperFrames 生态 Skill：配合 hyperframes 命令行把 HTML/CSS 动画渲染成视频时使用，需要先装好 HyperFrames 工具链。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/figma) · [GitHub](https://github.com/heygen-com/hyperframes)

## 105. reverse-any-video

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：53.3万 · 本周新增：8.1万 · 本周涨幅：-6.2% · GitHub Star：113,200
- 能干啥：把任意视频文件重建成可编辑的 HyperFrames 项目，逐帧和原片对照：动效、口播、实拍或 AI 生成素材都行。用在想复刻一条视频并改成自己的版本时。
- 痛点：看到一条好视频想学它的结构，却只能一帧帧截图猜参数。
- 为什么火：复刻加可编辑是它独一份的能力，学视频和改视频的人都想要。
- 实际场景：把一条竞品广告重建成项目，换上自己的产品和文案，节奏原样保留。
- 适合谁：想复刻并改造现有视频的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要原视频文件，配合 HyperFrames 渲染验证。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/reverse-any-video) · [GitHub](https://github.com/heygen-com/hyperframes)

## 106. supabase-postgres-best-practices

- 来源：supabase/agent-skills · 分类：编码工作流
- 累计安装：53.1万 · 本周新增：7,696 · 本周涨幅：-2.6% · GitHub Star：3,300
- 能干啥：Supabase 维护的 Postgres 最佳实践，适用于任何地方的 Postgres：建表改表、列类型、模式设计、迁移、RLS。用在动数据库结构之前。
- 痛点：表结构随手建，索引和 RLS 漏设，数据量上来才发现性能和安全双爆。
- 为什么火：官方最佳实践加写前加载的纪律，Postgres 用户的护身符。
- 实际场景：给订单表加字段前先过一遍规范，列类型和索引一次选对。
- 适合谁：用 Postgres 的开发者，不限于 Supabase
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；面向 Postgres 数据库，无平台锁定。
- 链接：[skills.sh](https://skills.sh/supabase/agent-skills/supabase-postgres-best-practices) · [GitHub](https://github.com/supabase/agent-skills)

## 107. lark-doc

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：53.1万 · 本周新增：5,359 · 本周涨幅：-14.8% · GitHub Star：18,500
- 能干啥：飞书云文档内容操作：读取、创建、编辑 Docx 和 Wiki 文档，插入或下载图片附件，操作思维笔记。用在拿到文档链接要读写内容时。
- 痛点：飞书文档在网页里手动改，批量整理和跨文档汇总全靠复制粘贴。
- 为什么火：飞书官方 CLI 技能，文档读写是办公自动化的第一站。
- 实际场景：把周会纪要文档读出来，提取待办并新建一份跟进文档。
- 适合谁：用飞书办公、要批量处理文档的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 lark-cli 与飞书账号授权，授权范围涉及云文档读写。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-doc) · [GitHub](https://github.com/larksuite/cli)

## 108. azure-app-onboard

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：52.8万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：端到端编排：从业务想法或已有应用到在 Azure 上跑起来，含成本估算和部署前审批，自动检测合适的 Azure 服务并生成基础设施。用在从零上云时。
- 痛点：想法有了却不知道该用哪些云服务，选型和置备每步都怕错。
- 为什么火：官方一站式上云编排，从想法到部署一条龙，省掉拼凑多个技能。
- 实际场景：把本地的记账应用搬上 Azure，它选好服务、估算月费、经你批准后部署。
- 适合谁：第一次把应用上 Azure 的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Azure 订阅，会真实创建云资源并产生费用。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-app-onboard) · [GitHub](https://github.com/microsoft/azure-skills)

## 109. azure-app-onboard-prereq

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：52.8万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：评估源码是否具备上 Azure 的条件，在基础设施工作之前做检查：构建健康、应用完整度、依赖与本地服务、栈兼容性。用在上云前摸底时。
- 痛点：兴冲冲开始部署才发现应用本地都跑不全，依赖还绑着本地服务。
- 为什么火：先体检再上云，避免在错误的地基上盖楼。
- 实际场景：上云前扫一遍，它指出数据库连接写死本地地址，先改配置再谈部署。
- 适合谁：准备把应用迁到 Azure 的团队
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；只读分析本地源码，不创建云资源。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-app-onboard-prereq) · [GitHub](https://github.com/microsoft/azure-skills)

## 110. lark-base

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：52.7万 · 本周新增：5,240 · 本周涨幅：-15.4% · GitHub Star：18,500
- 能干啥：飞书多维表格操作：建表、字段、记录、视图、统计、公式、表单、仪表盘、应用模式页面、权限和模板。用在多维表格里管数据和搭轻应用时。
- 痛点：多维表格功能多到无从下手，建表和公式全靠在界面里点。
- 为什么火：飞书官方技能覆盖 Base 全功能，数据型团队的刚需。
- 实际场景：把客户跟进表建成多维表格，字段、视图和仪表盘一次配好。
- 适合谁：用飞书多维表格管业务数据的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 lark-cli 与飞书账号授权，授权范围涉及多维表格数据。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-base) · [GitHub](https://github.com/larksuite/cli)

## 111. lark-shared

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：52.7万 · 本周新增：5,367 · 本周涨幅：-14.7% · GitHub Star：18,500
- 能干啥：lark-cli 的设置与授权：登录状态、用户与机器人身份、业务域权限、缺失 scope 和撤销授权。用在飞书技能用不了、要查授权问题时。
- 痛点：飞书技能报错只说没权限，不知道是身份问题还是 scope 没开。
- 为什么火：它是所有 lark 技能的地基，授权问题先找它。
- 实际场景：文档技能读不了，它查出缺 docs 域权限，补授权后恢复。
- 适合谁：使用飞书 lark-cli 技能的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 lark-cli 与飞书账号，本身就是管授权的入口。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-shared) · [GitHub](https://github.com/larksuite/cli)

## 112. style-sampling

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：52.6万 · 本周新增：8.1万 · 本周涨幅：-6.5% · GitHub Star：113,200
- 能干啥：按已验证的视频风格做新一集：拼贴讲解、财经讲解、动画科学讲解、3D 品牌讲解、3D 真实犯罪等。用在想用某个成熟风格做自己的选题时。
- 痛点：喜欢某种讲解风格却复刻不出来，每集都从零摸索视觉语言。
- 为什么火：成熟风格模板化，换选题就能出新一集，系列创作者最爱。
- 实际场景：用财经讲解风格做一集讲通胀的视频，视觉语言和原系列一致。
- 适合谁：做系列讲解视频的创作者
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；配合 HyperFrames 渲染。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/style-sampling) · [GitHub](https://github.com/heygen-com/hyperframes)

## 113. vercel-composition-patterns

- 来源：vercel-labs/agent-skills · 分类：编码工作流
- 累计安装：52.5万 · 本周新增：1.2万 · 本周涨幅：+5.3% · GitHub Star：36,300
- 能干啥：可扩展的 React 组件组合模式：解决布尔属性泛滥、构建灵活组件库、设计可复用 API，含复合组件、渲染属性、上下文提供者。用在组件越写越僵时。
- 痛点：组件加一个需求多一个布尔开关，最后没人敢动。
- 为什么火：Vercel 官方的组合模式，React 组件架构的教科书级参考。
- 实际场景：把臃肿的弹窗组件重构成复合组件，调用方自由拼装头部和底部。
- 适合谁：写 React 组件库的前端开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；面向 React 项目，含 React 19 模式。
- 链接：[skills.sh](https://skills.sh/vercel-labs/agent-skills/vercel-composition-patterns) · [GitHub](https://github.com/vercel-labs/agent-skills)

## 114. lark-drive

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：52.4万 · 本周新增：5,283 · 本周涨幅：-14.9% · GitHub Star：18,500
- 能干啥：飞书云空间管理：上传下载、建文件夹、复制移动删除、权限与评论、版本、密级标签，导入 Word/Markdown/Excel/CSV/PPTX 为在线文档。用在整理云盘和导入文件时。
- 痛点：云盘文件越堆越乱，找文件、改权限、导格式全是手工活。
- 为什么火：飞书官方云盘技能，文件治理一次到位。
- 实际场景：把本地一堆 Markdown 导入成飞书文档，并按项目归到对应文件夹。
- 适合谁：用飞书云盘管文件的团队
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 lark-cli 与飞书账号授权，授权范围涉及云盘文件与权限。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-drive) · [GitHub](https://github.com/larksuite/cli)

## 115. lark-im

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：52.4万 · 本周新增：5,251 · 本周涨幅：-15.0% · GitHub Star：18,500
- 能干啥：飞书即时通讯：收发和回复消息、搜索聊天记录、管理群成员、传文件、表情回复、加急、交互卡片及按钮回调。用在要通过飞书消息办事时。
- 痛点：重要信息埋在群聊里，找记录、发通知、盯卡片回调全靠人盯。
- 为什么火：飞书官方 IM 技能，消息自动化是办公提效的富矿。
- 实际场景：把日报汇总发到项目群，附一张带按钮的卡片，成员点确认自动回收。
- 适合谁：用飞书沟通、想自动化消息流程的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 lark-cli 与飞书账号授权，授权范围涉及消息与群聊。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-im) · [GitHub](https://github.com/larksuite/cli)

## 116. faceless-explainer

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：52.3万 · 本周新增：129 · 本周涨幅：+2.4% · GitHub Star：113,200
- 能干啥：把任意文本变成无出镜讲解视频：文章、笔记、选题或简报，画面按场景发明，排版、抽象图形、图表和数据可视化。用在做概念讲解、教程和榜单视频时。
- 痛点：想做讲解视频但不想出镜，画面从哪来成了最大障碍。
- 为什么火：无出镜讲解是知识类视频的主流形态，它把画面生成全包了。
- 实际场景：把一篇讲复利的文章变成三分钟讲解视频，每幕配图表和排版动画。
- 适合谁：做知识讲解视频又不想出镜的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；配合 HyperFrames 渲染。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/faceless-explainer) · [GitHub](https://github.com/heygen-com/hyperframes)

## 117. lark-sheets

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：52.3万 · 本周新增：5,242 · 本周涨幅：-15.2% · GitHub Star：18,500
- 能干啥：飞书电子表格操作：工作表结构、单元格读写、公式样式批注、图表透视表、条件格式、筛选、下拉列表，含 Excel 导入导出和财务建模。用在表格里算数和做报表时。
- 痛点：表格公式和格式手工维护，汇总一次要半天，还容易改错一格全表崩。
- 为什么火：飞书官方表格技能覆盖从日常汇总到 DCF 建模，财务和运营都用得上。
- 实际场景：月底把各部门数据汇总成一张表，公式、透视和图表一次配好。
- 适合谁：用飞书表格做报表和建模的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 lark-cli 与飞书账号授权，授权范围涉及电子表格。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-sheets) · [GitHub](https://github.com/larksuite/cli)

## 118. lark-wiki

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：52.3万 · 本周新增：5,272 · 本周涨幅：-15.1% · GitHub Star：18,500
- 能干啥：飞书知识库管理：知识空间、成员和文档节点，建空间、管层级、组织文档与快捷方式。用在知识库里找文档或搭结构时。
- 痛点：知识库越建越乱，文档找不到、层级没人管，新人入职先迷路。
- 为什么火：飞书官方知识库技能，文档治理的正规工具。
- 实际场景：给新团队建知识空间，把入职文档按层级挂好并设成员权限。
- 适合谁：维护飞书知识库的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 lark-cli 与飞书账号授权，授权范围涉及知识空间。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-wiki) · [GitHub](https://github.com/larksuite/cli)

## 119. lark-whiteboard

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：52.1万 · 本周新增：5,222 · 本周涨幅：-15.1% · GitHub Star：18,500
- 能干啥：飞书画板操作：查询和编辑云文档中的画板，导出预览图和原始节点结构，用多种格式更新内容。用在要看或改画板时。
- 痛点：画板内容锁在文档里，导出和批量修改都没有顺手办法。
- 为什么火：飞书官方画板技能，补上文档生态里的一块空白。
- 实际场景：把架构画板导出成图片放进汇报，再按新方案更新节点。
- 适合谁：用飞书画板做图的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 lark-cli 与飞书账号授权，授权范围涉及文档内画板。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-whiteboard) · [GitHub](https://github.com/larksuite/cli)

## 120. lark-task

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：52.1万 · 本周新增：5,193 · 本周涨幅：-15.6% · GitHub Star：18,500
- 能干啥：飞书任务管理：创建待办、拆子任务、组织清单、分配成员、传附件，含任务智能体的注册与记录。用在派活和跟进度时。
- 痛点：待办散在聊天和文档里，谁负责、到哪一步了全靠问。
- 为什么火：飞书官方任务技能，把派活跟进收进一个系统。
- 实际场景：周会后把决议拆成任务分给各人，截止日期和附件一次配齐。
- 适合谁：用飞书派活跟进度的团队
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 lark-cli 与飞书账号授权，授权范围涉及任务与清单。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-task) · [GitHub](https://github.com/larksuite/cli)

## 121. lark-calendar

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：52万 · 本周新增：5,191 · 本周涨幅：-15.3% · GitHub Star：18,500
- 能干啥：飞书日历管理：查看搜索日程、创建修改会议、管理参会人、查忙闲推荐时段、预定会议室。用在排会和查档期时。
- 痛点：排个会要来回问档期，会议室还要单独抢，十分钟的事耗半小时。
- 为什么火：飞书官方日历技能，排会这种高频小事自动化收益最大。
- 实际场景：约五个人开评审会，它查忙闲推荐时段并订好会议室。
- 适合谁：用飞书排日程的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 lark-cli 与飞书账号授权，授权范围涉及日历与会议室。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-calendar) · [GitHub](https://github.com/larksuite/cli)

## 122. lark-mail

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：51.8万 · 本周新增：5,190 · 本周涨幅：-15.3% · GitHub Star：18,500
- 能干啥：飞书邮箱操作：起草、发送、回复、转发、查阅搜索邮件，管文件夹、标签、联系人和收信规则。用在邮箱里处理往来邮件时。
- 痛点：邮件量大时分类和回复全靠手工，重要邮件容易被淹没。
- 为什么火：飞书官方邮箱技能，把收件箱处理自动化。
- 实际场景：把一周的客户邮件按项目归类，草拟回复等你确认再发。
- 适合谁：用飞书邮箱处理大量往来的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 lark-cli 与飞书账号授权，授权范围涉及邮箱。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-mail) · [GitHub](https://github.com/larksuite/cli)

## 123. lark-event

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：51.8万 · 本周新增：5,190 · 本周涨幅：-15.3% · GitHub Star：18,500
- 能干啥：飞书实时事件监听：以 NDJSON 流消费事件，覆盖 IM 消息、审批状态、任务更新、会议开始结束、纪要生成、画板更新等。用在要实时响应飞书里发生的事时。
- 痛点：想在审批通过或会议结束时自动触发动作，却没有事件入口只能轮询。
- 为什么火：官方事件流是飞书自动化的神经系统，做集成的人必装。
- 实际场景：监听审批事件，报销一通过就自动通知财务并更新台账。
- 适合谁：做飞书集成和自动化的开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 lark-cli 长连接与飞书应用权限，需要事件订阅权限。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-event) · [GitHub](https://github.com/larksuite/cli)

## 124. lark-contact

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：51.7万 · 本周新增：5,203 · 本周涨幅：-15.1% · GitHub Star：18,500
- 能干啥：飞书通讯录解析：按姓名或邮箱查 open_id，或反查姓名、部门、邮箱和状态，也能搜机器人。用在拿到名字要发消息排日程前。
- 痛点：飞书 API 只认 open_id，人只记得名字，中间这层转换处处卡人。
- 为什么火：它补上姓名到 ID 的最后一公里，所有飞书自动化都用得上。
- 实际场景：要给张三排会，先把名字解析成 open_id，再接日历技能。
- 适合谁：做飞书自动化、常被 ID 卡住的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 lark-cli 与飞书账号授权，授权范围涉及通讯录查询。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-contact) · [GitHub](https://github.com/larksuite/cli)

## 125. lark-workflow-meeting-summary

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：51.6万 · 本周新增：5,177 · 本周涨幅：-15.3% · GitHub Star：18,500
- 能干啥：会议纪要整理工作流：汇总指定时间范围的会议纪要，生成结构化报告。用在做会议周报或回顾一段时间讨论时。
- 痛点：一周开了十个会，纪要散在各处，回顾时拼不出全貌。
- 为什么火：把纪要汇总做成工作流，管理者周报直接能用。
- 实际场景：周五生成本周会议报告，决定、待办和未决事项分开列清。
- 适合谁：会议多、要定期回顾的管理者和项目经理
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 lark-cli 与飞书会议纪要读取权限。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-workflow-meeting-summary) · [GitHub](https://github.com/larksuite/cli)

## 126. lark-workflow-standup-report

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：51.6万 · 本周新增：5,174 · 本周涨幅：-15.4% · GitHub Star：18,500
- 能干啥：日程待办摘要：编排日历议程和我的任务，生成指定日期的日程与未完成任务摘要。用在想一眼看清今天或本周安排时。
- 痛点：日程在日历、待办在任务，早上要打开两个地方拼全天安排。
- 为什么火：一句话拿到全天摘要，站会前扫一眼就够。
- 实际场景：早上让它生成今日摘要：三个会、五件待办，按时间排好。
- 适合谁：用飞书管理日程和任务的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 lark-cli 与飞书账号授权，需要日历与任务读取权限。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-workflow-standup-report) · [GitHub](https://github.com/larksuite/cli)

## 127. motion-graphics

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：51.5万 · 本周新增：124 · 本周涨幅：+5.1% · GitHub Star：113,200
- 能干啥：短小精悍的动态图形：动态排版、数字滚动、图表命中、Logo 定格、下三分之一标题、社交叠加层、动画地图。用在动效本身就是信息时。
- 痛点：一个数字增长或 Logo 出场的小动画，在剪辑软件里做要半天。
- 为什么火：它专攻短平快的动效件，社媒和品牌内容的高频需求。
- 实际场景：给产品数据做数字滚动动画，配上品牌定格，五秒讲清增长。
- 适合谁：做品牌和社媒动效的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；配合 HyperFrames 渲染，渲染走 HyperFrames 本地管线。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/motion-graphics) · [GitHub](https://github.com/heygen-com/hyperframes)

## 128. lark-openapi-explorer

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：51.5万 · 本周新增：5,195 · 本周涨幅：-15.2% · GitHub Star：18,500
- 能干啥：飞书原生 OpenAPI 探索：从官方文档库挖掘未被 CLI 封装的接口。用在现有 lark 技能满足不了需求、要直连原生 API 时。
- 痛点：需要的接口 CLI 没封装，翻官方文档找参数像大海捞针。
- 为什么火：它是飞书技能的兜底探索器，冷门需求也有路可走。
- 实际场景：要调一个冷门的考勤接口，它从文档库挖出接口定义和调用方式。
- 适合谁：做飞书深度集成的开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 lark-cli 与飞书应用权限，需要飞书应用的 OpenAPI 权限。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-openapi-explorer) · [GitHub](https://github.com/larksuite/cli)

## 129. lark-skill-maker

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：51.5万 · 本周新增：5,174 · 本周涨幅：-15.3% · GitHub Star：18,500
- 能干啥：创建 lark-cli 自定义 Skill：把飞书 API 操作封装成可复用技能，包装原子 API 或编排多步流程。用在团队有重复飞书操作要沉淀时。
- 痛点：同样的飞书操作每次都要重新交代步骤，经验沉淀不下来。
- 为什么火：用技能造技能，团队的飞书自动化越攒越厚。
- 实际场景：把每周发周报的五步操作封装成一个技能，下次一句话触发。
- 适合谁：想沉淀飞书自动化流程的团队
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；产出本地 Skill 文件，需要 lark-cli 环境，产出的是 lark-cli 自定义技能。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-skill-maker) · [GitHub](https://github.com/larksuite/cli)

## 130. setup-ts-deep-modules

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：51.4万 · 本周新增：1.6万 · 本周涨幅：+4.5% · GitHub Star：356,600
- 能干啥：给 TypeScript 仓库接 dependency-cruiser，让每个包成为深模块：实现藏在子文件夹，只能经入口文件访问。用在想用工具强制模块边界时。
- 痛点：模块边界靠自觉，跨包乱引实现细节，架构慢慢烂掉。
- 为什么火：把深模块原则变成 lint 级别的强制检查，架构治理落到实处。
- 实际场景：给单仓多包项目接上检查，绕过入口的引用提交时就被拦。
- 适合谁：维护 TypeScript 大型仓库的团队
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要在仓库安装 dependency-cruiser。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/setup-ts-deep-modules) · [GitHub](https://github.com/mattpocock/skills)

## 131. impeccable

- 来源：pbakaus/impeccable · 分类：设计 / 前端
- 累计安装：51.1万 · 本周新增：1.8万 · 本周涨幅：+6.2% · GitHub Star：130,600
- 能干啥：前端界面改进全能手：设计、改版、塑形、批判、审计、打磨、简化、加固、加动画，覆盖网站、落地页、仪表盘、表单和移动端界面。用在界面要全面提升时。
- 痛点：界面问题散在层级、间距、状态、动效各处，自己审总漏项。
- 为什么火：它把设计评审的整套动作收进一件，独立开发者等于多了个设计搭档。
- 实际场景：给仪表盘做一轮改进，先批判找问题，再逐项打磨到能见客户。
- 适合谁：做产品界面又没有专职设计师的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；面向前端代码项目，无外部服务依赖。
- 链接：[skills.sh](https://skills.sh/pbakaus/impeccable/impeccable) · [GitHub](https://github.com/pbakaus/impeccable)

## 132. prisma-client-api

- 来源：prisma/skills · 分类：编码工作流
- 累计安装：50万 · 本周新增：1.2万 · 本周涨幅：-12.9% · GitHub Star：87
- 能干啥：Prisma Client API 参考：模型查询、过滤、运算符和客户端方法。用在写数据库查询、做 CRUD、配 Prisma Client 时。
- 痛点：Prisma 查询语法细节多，过滤和关联写法记不全，写错还不报错只查不到。
- 为什么火：官方 API 参考装进 Agent，写查询不用反复翻文档。
- 实际场景：写一个带条件过滤和分页的订单查询，它给出准确的 findMany 写法。
- 适合谁：用 Prisma 写数据访问层的开发者
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；面向 Prisma ORM 项目。
- 链接：[skills.sh](https://skills.sh/prisma/skills/prisma-client-api) · [GitHub](https://github.com/prisma/skills)

## 133. prisma-database-setup

- 来源：prisma/skills · 分类：编码工作流
- 累计安装：49.6万 · 本周新增：1.2万 · 本周涨幅：-13.1% · GitHub Star：87
- 能干啥：已弃用的兼容名，指向 prisma-orm-setup。仅当用户或已有集成明确点名它时才用，否则应选 prisma-orm-setup。用在老集成还引用旧名时。
- 痛点：技能改名后老脚本和文档还指着旧名，直接删掉会断链。
- 为什么火：保留兼容名是为了不 breaking 已有集成，官方的体贴之举。
- 实际场景：老项目的自动化还在调用旧名，它正确转接到新技能完成设置。
- 适合谁：维护引用旧技能名的集成的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；实际工作由 prisma-orm-setup 完成。
- 链接：[skills.sh](https://skills.sh/prisma/skills/prisma-database-setup) · [GitHub](https://github.com/prisma/skills)

## 134. prisma-cli

- 来源：prisma/skills · 分类：编码工作流
- 累计安装：49.6万 · 本周新增：1.2万 · 本周涨幅：-13.1% · GitHub Star：87
- 能干啥：Prisma ORM 7 CLI 参考：init、generate、migrate、db、dev、studio 和 mcp 命令。用在已有 Prisma 7 应用里操作命令行时。
- 痛点：CLI 命令和参数记不全，迁移命令用错可能动到生产数据。
- 为什么火：官方 CLI 参考，命令查证不用离开 Agent。
- 实际场景：改完 schema 后它给出正确的 migrate 命令序列并提醒注意事项。
- 适合谁：用 Prisma 7 的开发者
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要本地 Prisma 7 项目。
- 链接：[skills.sh](https://skills.sh/prisma/skills/prisma-cli) · [GitHub](https://github.com/prisma/skills)

## 135. ui-ux-pro-max

- 来源：nextlevelbuilder/ui-ux-pro-max-skill · 分类：设计 / 前端
- 累计安装：49.3万 · 本周新增：1.4万 · 本周涨幅：+11.2% · GitHub Star：170,000
- 能干啥：UI/UX 设计的加强包：成套的设计规范、配色字体方案和界面模式库。用在想让 AI 做的界面一次到位、少返工时。
- 痛点：每次做界面都要从头交代规范，出来的质量还飘忽
- 为什么火：成套的设计规范、配色字体方案打包给 AI，是做界面的人最想要的「一次到位」；它走的是大而全的路线，独立开发者装得最多。
- 适配工具：全平台通用：Claude Code、Codex、Cursor、Windsurf、Copilot、Gemini CLI、OpenCode 等都能装。
- 链接：[skills.sh](https://skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max) · [GitHub](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)

## 136. lark-approval

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：49.1万 · 本周新增：5,192 · 本周涨幅：-15.1% · GitHub Star：18,500
- 能干啥：飞书审批操作：查询处理审批待办和已办、搜索可发起的审批定义、查看详情并发起原生审批。用在处理报销请假等审批时。
- 痛点：审批待办堆在飞书里，逐个点开处理耗时，发起审批还要找对表单。
- 为什么火：飞书官方审批技能，行政流程自动化的关键一环。
- 实际场景：把待我审批的五单列出来，逐单看详情后批量处理。
- 适合谁：用飞书走审批流程的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 lark-cli 与飞书账号授权，授权范围涉及审批实例。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-approval) · [GitHub](https://github.com/larksuite/cli)

## 137. retro

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：49.1万 · 本周新增：2.5万 · 本周涨幅：+5.3% · GitHub Star：356,600
- 能干啥：对一次编码会话做复盘。用在长任务结束后想总结经验教训时。
- 痛点：会话里踩的坑和好决策不记录，下次原样再踩一遍。
- 为什么火：把复盘做成习惯动作，Agent 协作越用越顺。
- 实际场景：大重构结束后复盘：哪些决策对了、哪次返工本可避免，写进项目笔记。
- 适合谁：经常和 Agent 长时间结对编程的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；纯对话与文档产出。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/retro) · [GitHub](https://github.com/mattpocock/skills)

## 138. python-appservice-deploy

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：48.8万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：把 Python 应用（Flask/Django/FastAPI）部署到 Azure App Service Linux。用在 Python Web 应用要上 Azure 时。
- 痛点：Python 应用上 App Service 的启动命令和依赖配置坑多，部署失败难定位。
- 为什么火：微软官方的 Python 专用部署路径，比通用流程少走弯路。
- 实际场景：把 FastAPI 服务发到 App Service，启动命令和环境变量一次配对。
- 适合谁：用 Python 写 Web 服务、部署到 Azure 的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Azure 订阅与 App Service 权限。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/python-appservice-deploy) · [GitHub](https://github.com/microsoft/azure-skills)

## 139. prisma-postgres

- 来源：prisma/skills · 分类：编码工作流
- 累计安装：48.8万 · 本周新增：1.2万 · 本周涨幅：-13.1% · GitHub Star：87
- 能干啥：已弃用的兼容名，指向 prisma-postgres-setup。仅当明确点名时才用。用在老集成引用旧名时。
- 痛点：改名断链是生态常见病，旧引用需要有人接住。
- 为什么火：兼容名保留让老集成无痛过渡。
- 实际场景：旧文档里的调用被正确转接到新的 Postgres 设置技能。
- 适合谁：维护旧集成的开发者
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；实际工作由 prisma-postgres-setup 完成。
- 链接：[skills.sh](https://skills.sh/prisma/skills/prisma-postgres) · [GitHub](https://github.com/prisma/skills)

## 140. implement-spec

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：48.7万 · 本周新增：2.3万 · 本周涨幅：+3.4% · GitHub Star：356,600
- 能干啥：把 /to-spec 和 /to-tickets 的成果在代码里实现出来。用在规格和工单都定稿、进入执行阶段时。
- 痛点：规格拆票做得再好，执行时脱节就前功尽弃。
- 为什么火：它是 Matt Pocock 流程的最后一棒，和前面的技能严丝合缝。
- 实际场景：按拆好的工单逐张实现，每张对照规格验收，最后整体交付。
- 适合谁：用 to-spec 流程推进项目的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要在本地仓库写代码跑测试。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/implement-spec) · [GitHub](https://github.com/mattpocock/skills)

## 141. prisma-postgres-setup

- 来源：prisma/skills · 分类：编码工作流
- 累计安装：48.3万 · 本周新增：1.2万 · 本周涨幅：-13.3% · GitHub Star：87
- 能干啥：获取或复用一个 Prisma Postgres 数据库并连接应用。用在应用还没有数据库、或要部署分享却没托管库时。
- 痛点：应用写好了卡在没数据库，选型、开通、连接串一堆事。
- 为什么火：官方把开库到接通做成一条线，独立开发者上线少一关。
- 实际场景：给待部署的应用开通 Prisma Postgres，连接串配好直接能跑。
- 适合谁：需要快速给应用配数据库的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 Prisma 账号，数据库为托管服务。
- 链接：[skills.sh](https://skills.sh/prisma/skills/prisma-postgres-setup) · [GitHub](https://github.com/prisma/skills)

## 142. prisma-driver-adapter-implementation

- 来源：prisma/skills · 分类：文档办公
- 累计安装：48.2万 · 本周新增：1.2万 · 本周涨幅：-13.2% · GitHub Star：87
- 能干啥：Prisma ORM 7 SQL 驱动适配器实现的必备参考：适配器、数据库驱动、SqlDriverAdapter、事务、保存点和错误映射。用在写或改适配器时。
- 痛点：适配器接口细节多，事务生命周期写错就是数据事故。
- 为什么火：官方内部级参考，写适配器的人没有平替。
- 实际场景：给新数据库写适配器，按参考实现事务和错误映射并通过测试。
- 适合谁：为 Prisma 写驱动适配器的开发者
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；面向 Prisma ORM 7 源码级工作。
- 链接：[skills.sh](https://skills.sh/prisma/skills/prisma-driver-adapter-implementation) · [GitHub](https://github.com/prisma/skills)

## 143. prisma-upgrade-v7

- 来源：prisma/skills · 分类：编码工作流
- 累计安装：48.2万 · 本周新增：1.2万 · 本周涨幅：-13.3% · GitHub Star：87
- 能干啥：Prisma ORM v6 到 v7 的完整迁移指南，覆盖全部 breaking change。用在升级版本或遇到 v7 报错时。
- 痛点：大版本升级的 breaking change 散在各处，漏改一处应用就起不来。
- 为什么火：官方迁移指南打包成技能，升级照着清单走。
- 实际场景：把项目从 v6 升 v7，它逐项改生成器和驱动适配器配置并验证。
- 适合谁：要升级 Prisma 大版本的团队
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要在本地项目改依赖与配置。
- 链接：[skills.sh](https://skills.sh/prisma/skills/prisma-upgrade-v7) · [GitHub](https://github.com/prisma/skills)

## 144. lark-minutes

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：47.9万 · 本周新增：48 · 本周涨幅：+92.0% · GitHub Star：18,500
- 能干啥：兼容入口：仅当用户或上游配置明确指定 lark-minutes 时使用，相关请求统一转交 lark-meeting 技能处理。用在老配置还引用妙记旧名时。
- 痛点：技能整合后旧名引用会断，需要兼容层接住。
- 为什么火：官方整合会议相关技能，旧入口保留过渡。
- 实际场景：旧自动化调用 lark-minutes，被正确转到会议技能拿到纪要。
- 适合谁：维护旧飞书自动化的团队
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；实际工作由 lark-meeting 完成，需飞书授权。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-minutes) · [GitHub](https://github.com/larksuite/cli)

## 145. lark-vc

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：47.9万 · 本周新增：48 · 本周涨幅：+92.0% · GitHub Star：18,500
- 能干啥：兼容入口：仅当明确指定 lark-vc 时使用，视频会议相关请求转交 lark-meeting 处理。用在老配置还引用视频会议旧名时。
- 痛点：会议技能整合后，旧的视频会议入口引用会断链。
- 为什么火：保留旧名入口，老流程在过渡期不用改。
- 实际场景：旧脚本查上周会议记录，经它转到会议技能正常返回。
- 适合谁：维护旧视频会议集成的团队
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；实际工作由 lark-meeting 完成，需飞书授权。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-vc) · [GitHub](https://github.com/larksuite/cli)

## 146. caveman-compress

- 来源：juliusbrussee/caveman · 分类：编码工作流
- 累计安装：47.9万 · 本周新增：9,984 · 本周涨幅：+5.5% · GitHub Star：128,600
- 能干啥：把记忆文件如 CLAUDE.md 或待办清单压缩成 caveman 格式省输入 token，并保留可读备份。用在指令文件太长、每次会话都烧钱时。
- 痛点：CLAUDE.md 越写越长，每次会话先烧掉一大截上下文和费用。
- 为什么火：压缩指令文件是实打实的省钱动作，caveman 家族的实用件。
- 实际场景：把两千字的项目指令压到一半，关键规则一条不少，备份留底。
- 适合谁：维护长指令文件的 Agent 重度用户
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；压缩会把文件文本发给配置的模型服务，注意内容敏感性。
- 链接：[skills.sh](https://skills.sh/juliusbrussee/caveman/caveman-compress) · [GitHub](https://github.com/juliusbrussee/caveman)

## 147. brainstorming

- 来源：obra/superpowers · 分类：编码工作流
- 累计安装：47.7万 · 本周新增：8,850 · 本周涨幅：+3.3% · GitHub Star：343,300
- 能干啥：任何创意工作前必须先用的头脑风暴：做功能、建组件、改行为或规划新事物，软件内外都适用，含演讲、生意和装修。用在想法刚冒头时。
- 痛点：一有想法就动手，做到一半发现方向错了，沉没成本最高。
- 为什么火：Superpowers 流程的起点，强制先想后做，改变了很多人用 AI 的习惯。
- 实际场景：想给应用加社交功能，先风暴出三种形态和取舍，再决定做哪种。
- 适合谁：经常从零做东西的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；纯对话流程。
- 链接：[skills.sh](https://skills.sh/obra/superpowers/brainstorming) · [GitHub](https://github.com/obra/superpowers)

## 148. prisma-compute

- 来源：prisma/skills · 分类：编码工作流
- 累计安装：47.7万 · 本周新增：1.2万 · 本周涨幅：-13.3% · GitHub Star：87
- 能干啥：用 Prisma 8 CLI 在 Prisma Compute 上部署和运维应用：prisma deploy、service 配置、prisma dev 和 Composer 应用。用在要把应用部署到 Prisma 平台时。
- 痛点：应用部署到新平台，配置和命令全要重新学。
- 为什么火：官方部署技能，Prisma 平台用户的上线通道。
- 实际场景：把全栈应用发到 Prisma Compute，服务配置和环境变量一次配好。
- 适合谁：用 Prisma 平台托管应用的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Prisma 账号与 Prisma 8 CLI。
- 链接：[skills.sh](https://skills.sh/prisma/skills/prisma-compute) · [GitHub](https://github.com/prisma/skills)

## 149. caveman-commit

- 来源：juliusbrussee/caveman · 分类：编码工作流
- 累计安装：47.5万 · 本周新增：7,060 · 本周涨幅：-5.1% · GitHub Star：128,600
- 能干啥：写压缩到只剩意图的 Conventional Commits 提交信息。用在要写 commit message 时。
- 痛点：提交信息要么太长没人看，要么写个 update 等于没写。
- 为什么火：规范格式加极简表达，团队提交历史立刻清爽。
- 实际场景：改完支付重试逻辑，它生成一行说清意图的规范提交信息。
- 适合谁：在意提交历史质量的开发者
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；配合本地 git 使用。
- 链接：[skills.sh](https://skills.sh/juliusbrussee/caveman/caveman-commit) · [GitHub](https://github.com/juliusbrussee/caveman)

## 150. prisma-mongodb-upgrade

- 来源：prisma/skills · 分类：编码工作流
- 累计安装：47.5万 · 本周新增：1.2万 · 本周涨幅：-13.1% · GitHub Star：87
- 能干啥：Prisma ORM MongoDB 项目的决策与迁移指南：v6 的 MongoDB 项目没有到 v7 的升级路径，评估迁 Prisma 8。用在 MongoDB 项目问升级时。
- 痛点：MongoDB 项目升 v7 是死胡同，盲目升级会把项目带进沟里。
- 为什么火：官方把这条特殊路径讲清，省掉一次注定失败的升级尝试。
- 实际场景：MongoDB 项目评估未来，它给出留在 v6 或迁 v8 的利弊清单。
- 适合谁：用 Prisma 加 MongoDB 的团队
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；面向 Prisma MongoDB 项目评估。
- 链接：[skills.sh](https://skills.sh/prisma/skills/prisma-mongodb-upgrade) · [GitHub](https://github.com/prisma/skills)

## 151. skill-creator

- 来源：anthropics/skills · 分类：编码工作流
- 累计安装：47.3万 · 本周新增：6,595 · 本周涨幅：+2.6% · GitHub Star：211,600
- 能干啥：Anthropic 官方的技能创作工具：从零创建新技能、修改优化已有技能、跑评测测性能、做方差分析基准、优化技能描述触发率。用在写或打磨 Skill 时。
- 痛点：技能写完不知道触发准不准、效果好不好，全靠感觉。
- 为什么火：官方出品且带评测方法论，写技能的人人手一份。
- 实际场景：新技能触发率不稳，它跑评测集找漏触发案例，改描述后复测达标。
- 适合谁：创建和打磨 Agent Skill 的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；评测环节需要模型调用额度。
- 链接：[skills.sh](https://skills.sh/anthropics/skills/skill-creator) · [GitHub](https://github.com/anthropics/skills)

## 152. lark-slides

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：47.2万 · 本周新增：5,199 · 本周涨幅：-15.2% · GitHub Star：18,500
- 能干啥：飞书幻灯片操作：创建演示文稿、读取内容、管理页面增删改。用在要做或改飞书幻灯片时。
- 痛点：幻灯片在网页里逐页改，批量生成和套模板全靠手工。
- 为什么火：飞书官方幻灯片技能，汇报材料自动化的一环。
- 实际场景：把季度数据生成一套汇报幻灯，页面结构和标题一次排好。
- 适合谁：用飞书做汇报材料的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 lark-cli 与飞书账号授权，授权范围涉及幻灯片。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-slides) · [GitHub](https://github.com/larksuite/cli)

## 153. caveman-review

- 来源：juliusbrussee/caveman · 分类：编码工作流
- 累计安装：47.1万 · 本周新增：7,098 · 本周涨幅：-4.6% · GitHub Star：128,600
- 能干啥：压缩版代码审查：每条发现一行，含位置、问题和修法。用在审 PR 或 diff 又不想看长篇大论时。
- 痛点：审查意见写成小作文，作者看完不知道先改哪条。
- 为什么火：一行一条的审查格式，信息密度拉满。
- 实际场景：审一个 PR，它输出六行发现，每行定位到文件和修法。
- 适合谁：经常审 PR 的开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要能读本地 diff。
- 链接：[skills.sh](https://skills.sh/juliusbrussee/caveman/caveman-review) · [GitHub](https://github.com/juliusbrussee/caveman)

## 154. lark-attendance

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：46.9万 · 本周新增：5,173 · 本周涨幅：-15.4% · GitHub Star：18,500
- 能干啥：查询自己的飞书考勤打卡记录。用在核对出勤、补卡前查记录时。
- 痛点：考勤记录在飞书里逐月翻，核对一次费半天。
- 为什么火：官方考勤查询，小而刚需。
- 实际场景：月底核对打卡，它列出迟到和缺卡日期，补卡申请心里有数。
- 适合谁：用飞书打卡的上班族
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 lark-cli 与飞书账号授权，只能查自己记录，只能查自己的考勤。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-attendance) · [GitHub](https://github.com/larksuite/cli)

## 155. caveman-help

- 来源：juliusbrussee/caveman · 分类：编码工作流
- 累计安装：46.1万 · 本周新增：6,808 · 本周涨幅：-5.1% · GitHub Star：128,600
- 能干啥：caveman 三个技能和命令的速查卡。用在忘了 caveman 命令怎么用时。
- 痛点：命令记不住，每次都要去翻文档。
- 为什么火：速查卡小而实用，caveman 用户的配套件。
- 实际场景：忘了压缩命令的触发词，调出速查卡一眼看到。
- 适合谁：使用 caveman 家族技能的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；纯参考卡片。
- 链接：[skills.sh](https://skills.sh/juliusbrussee/caveman/caveman-help) · [GitHub](https://github.com/juliusbrussee/caveman)

## 156. high-end-visual-design

- 来源：leonxlnx/taste-skill · 分类：设计 / 前端
- 累计安装：45.9万 · 本周新增：10 · 本周涨幅：-28.6% · GitHub Star：133,300
- 能干啥：经典风格技能，仅点名时运行：冷静精致的外观，柔和对比、宽裕留白和弹性动效。用在想要高级感界面时。
- 痛点：想要高级感却说不清参数，AI 给的总是差一口气。
- 为什么火：taste-skill 的经典风格之一，气质拿捏有口碑。
- 实际场景：给律所官网定风格，柔和对比加宽留白，页面立刻显贵。
- 适合谁：做高端品牌和专业服务网站的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；仅点名触发，适用于主流前端栈。
- 链接：[skills.sh](https://skills.sh/leonxlnx/taste-skill/high-end-visual-design) · [GitHub](https://github.com/leonxlnx/taste-skill)

## 157. redesign-existing-projects

- 来源：leonxlnx/taste-skill · 分类：设计 / 前端
- 累计安装：45.9万 · 本周新增：12 · 本周涨幅：-20.0% · GitHub Star：133,300
- 能干啥：已退役：改版、重塑和设计评审已并入 design-taste-frontend，仅点名时运行。用在老项目还引用它时。
- 痛点：技能退役后旧引用断链，需要有人指路。
- 为什么火：退役说明写清去向，老用户不迷路。
- 实际场景：老项目点名它，它提示改用 design-taste-frontend 并继续改版。
- 适合谁：维护旧 taste-skill 项目的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；新工作建议用 design-taste-frontend。
- 链接：[skills.sh](https://skills.sh/leonxlnx/taste-skill/redesign-existing-projects) · [GitHub](https://github.com/leonxlnx/taste-skill)

## 158. embedded-captions

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：45.5万 · 本周新增：124 · 本周涨幅：+5.1% · GitHub Star：113,200
- 能干啥：给已有的单人出镜视频加字幕，不动原片：直白逐字字幕、藏在人物后的电影感字幕、特效字幕，35 种风格目录可选。用在口播视频要上字幕时。
- 痛点：口播视频没字幕完播率差，手工加字幕又慢又丑。
- 为什么火：35 种字幕风格现成可选，口播创作者的刚需件。
- 实际场景：给三分钟口播加上人物后方的大字字幕，风格和账号调性统一。
- 适合谁：做口播和知识视频的创作者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要原视频文件，配合 HyperFrames 渲染。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/embedded-captions) · [GitHub](https://github.com/heygen-com/hyperframes)

## 159. lark-okr

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：45.5万 · 本周新增：5,177 · 本周涨幅：-15.4% · GitHub Star：18,500
- 能干啥：飞书 OKR 管理：查看编辑周期、目标、关键结果、对齐关系、量化指标和进展记录。用在定目标和跟进度时。
- 痛点：OKR 写在文档里没人更新，季度末才发现对齐关系全乱。
- 为什么火：飞书官方 OKR 技能，目标管理正规化。
- 实际场景：季度初把团队目标和关键结果录入并对齐到部门目标。
- 适合谁：用飞书 OKR 的团队
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 lark-cli 与飞书账号授权，授权范围涉及 OKR 数据。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-okr) · [GitHub](https://github.com/larksuite/cli)

## 160. hyperframes-studio

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：45.2万 · 本周新增：125 · 本周涨幅：+7.8% · GitHub Star：113,200
- 能干啥：在 Studio 里和真人协作做 HyperFrames 项目：先判断消息是要改动还是只提问，新片则走计划、分镜和构建顺序。用在边聊边做视频时。
- 痛点：协作做视频时，提问被误当改动指令，片子越改越乱。
- 为什么火：它把协作礼仪写进流程，提问只答不改，改动先有计划。
- 实际场景：你问一句节奏能不能快点，它先给方案不动手，你确认后才改。
- 适合谁：在 Studio 里协作做视频的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 HyperFrames Studio 环境。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/hyperframes-studio) · [GitHub](https://github.com/heygen-com/hyperframes)

## 161. pr-to-video

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：45万 · 本周新增：120 · 本周涨幅：+4.3% · GitHub Star：113,200
- 能干啥：把 GitHub PR 变成代码变更讲解视频：更新日志、功能揭晓、修复或重构走查，素材来自 diff、提交和文件。用在要向团队或用户讲清一次变更时。
- 痛点：PR 合并了没人看，变更价值传不出去，写更新日志又干巴巴。
- 为什么火：代码变更变视频是独一份的传播方式，开源项目尤其爱。
- 实际场景：大功能 PR 合并后生成讲解视频，发到社群讲清改了什么。
- 适合谁：维护开源项目和做开发者传播的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 PR 链接或本地仓库，配合 HyperFrames 渲染。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/pr-to-video) · [GitHub](https://github.com/heygen-com/hyperframes)

## 162. lark-markdown

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：43.7万 · 本周新增：5,212 · 本周涨幅：-15.3% · GitHub Star：18,500
- 能干啥：飞书原生 Markdown 文件操作：查看、创建、上传、编辑和比较版本。用在飞书里管 Markdown 文件时。
- 痛点：Markdown 在本地和飞书之间来回搬，版本对不上。
- 为什么火：官方 Markdown 技能，文档型团队的日常件。
- 实际场景：把本地草稿和飞书版本做比较，差异逐段列清再合并。
- 适合谁：在飞书里用 Markdown 写作的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 lark-cli 与飞书账号授权，授权范围涉及飞书 Markdown 文件。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-markdown) · [GitHub](https://github.com/larksuite/cli)

## 163. minimalist-ui

- 来源：leonxlnx/taste-skill · 分类：设计 / 前端
- 累计安装：42.5万 · 本周新增：10 · 本周涨幅：-28.6% · GitHub Star：133,300
- 能干啥：经典风格技能，仅点名运行：编辑风产品界面，暖单色调、字体对比、扁平 bento 网格。用在想要克制高级的界面时。
- 痛点：界面元素堆太多显得廉价，克制感最难拿捏。
- 为什么火：taste-skill 经典风格，极简风有稳定受众。
- 实际场景：给笔记应用定极简风，暖灰底加字体层级，界面立刻安静下来。
- 适合谁：偏爱极简编辑风的产品团队
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；仅点名触发，适用于主流前端栈。
- 链接：[skills.sh](https://skills.sh/leonxlnx/taste-skill/minimalist-ui) · [GitHub](https://github.com/leonxlnx/taste-skill)

## 164. caveman-stats

- 来源：juliusbrussee/caveman · 分类：编码工作流
- 累计安装：42.2万 · 本周新增：9,582 · 本周涨幅：+5.3% · GitHub Star：128,600
- 能干啥：显示当前 Claude Code 会话记录的输出与缓存读取 token 用量和模式归因，或定位宿主原生用量报告。用在想知道 caveman 省了多少时。
- 痛点：说省 token 却没有账，效果全靠感觉。
- 为什么火：用量可视化让省钱看得见，caveman 用户的账本。
- 实际场景：跑完长会话查用量，caveman 模式省下的 token 一目了然。
- 适合谁：关心 token 成本的 Claude Code 用户
- 适配工具：面向 Claude Code 会话数据，其他 Agent 不适用。
- 链接：[skills.sh](https://skills.sh/juliusbrussee/caveman/caveman-stats) · [GitHub](https://github.com/juliusbrussee/caveman)

## 165. music-to-video

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：42万 · 本周新增：122 · 本周涨幅：+4.3% · GitHub Star：113,200
- 能干啥：把一首音乐变成节拍同步的视频：歌词视频、幻灯或动态宣传，音乐驱动全部节奏，图片视频都切在节拍网格上。用在有歌要配画面时。
- 痛点：给音乐配画面，剪辑点对不齐节拍，观感立刻垮掉。
- 为什么火：节拍驱动是它的核心本事，音乐类视频的对口工具。
- 实际场景：把新歌做成歌词视频，每句歌词踩着节拍入场。
- 适合谁：做音乐视频和歌词视频的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要音频文件，配合 HyperFrames 渲染。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/music-to-video) · [GitHub](https://github.com/heygen-com/hyperframes)

## 166. discover-azure-skills

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：41.9万 · 本周新增：2.2万 · 本周涨幅：-58.6% · GitHub Star：1,700
- 能干啥：搜索 Azure 技能目录，按任务匹配元数据并推荐可安装的技能，含插件安装指导。用在做任何 Azure 任务前、且没有现成技能加载时。
- 痛点：Azure 技能几十件，任务来了不知道该装哪件。
- 为什么火：官方目录检索，Azure 任务的问路口。
- 实际场景：要做成本优化，它推荐 azure-cost 并给出安装命令。
- 适合谁：在 Azure 上干活、常选技能的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要联网查技能目录。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/discover-azure-skills) · [GitHub](https://github.com/microsoft/azure-skills)

## 167. cavecrew

- 来源：juliusbrussee/caveman · 分类：编码工作流
- 累计安装：41.6万 · 本周新增：6,695 · 本周涨幅：-5.6% · GitHub Star：128,600
- 能干啥：判断何时把活分派给 cavecrew 三个子 Agent：调查员定位代码、构建者改一两个文件、审查者审 diff，输出压缩省主上下文。用在主会话上下文吃紧时。
- 痛点：所有活都在主会话干，上下文很快爆掉，长任务做不完。
- 为什么火：分派加压缩输出，让主上下文撑得更久，重度用户刚需。
- 实际场景：定位一个 bug 时派调查员去查，主会话只收结论继续推进。
- 适合谁：长会话重度使用 Agent 的开发者
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要宿主支持子 Agent 分派。
- 链接：[skills.sh](https://skills.sh/juliusbrussee/caveman/cavecrew) · [GitHub](https://github.com/juliusbrussee/caveman)

## 168. talking-head-recut

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：40.9万 · 本周新增：122 · 本周涨幅：+5.2% · GitHub Star：113,200
- 能干啥：给已有口播、访谈或播客视频包装动态图形叠加卡：动态标题、下三分之一、数据标注、引言、侧栏和画中画，与字幕稿同步。用在口播视频要提升信息密度时。
- 痛点：口播原片干巴巴，关键数据和金句没有视觉强调，完播率低。
- 为什么火：不动原片加信息层，口播创作者的增效件。
- 实际场景：访谈视频里提到增长数字时，数据卡同步弹出强调。
- 适合谁：做访谈和播客视频的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要原视频与字幕稿，配合 HyperFrames 渲染。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/talking-head-recut) · [GitHub](https://github.com/heygen-com/hyperframes)

## 169. review-animations

- 来源：emilkowalski/skills · 分类：视频 / 内容创作
- 累计安装：40.3万 · 本周新增：1.9万 · 本周涨幅：+8.5% · GitHub Star：67,900
- 能干啥：按 Emil Kowalski 的高标准审查动画和动效代码，默认挑刺，认可要挣来。用在动效上线前把关时。
- 痛点：动画能动但手感差，自己审不出问题在哪。
- 为什么火：Emil 的标准是动效圈的标尺，审查结论有分量。
- 实际场景：审弹窗动画，它指出缓动和时长问题并给出具体数值改法。
- 适合谁：做界面动效、想过高标准审查的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；审查对象是本地动效代码。
- 链接：[skills.sh](https://skills.sh/emilkowalski/skills/review-animations) · [GitHub](https://github.com/emilkowalski/skills)

## 170. full-output-enforcement

- 来源：leonxlnx/taste-skill · 分类：编码工作流
- 累计安装：40.1万 · 本周新增：6 · 本周涨幅：-33.3% · GitHub Star：133,300
- 能干啥：覆盖 LLM 默认截断行为：强制完整代码生成、禁用占位符模式、干净处理 token 上限拆分。用在要求穷尽无删减输出时。
- 痛点：AI 写长代码总爱省略号和占位符，交付物不能直接用。
- 为什么火：专治输出偷懒，长文件生成场景的刚需。
- 实际场景：生成完整配置文件时它保证不截断，超长就干净拆分续写。
- 适合谁：需要完整无删减输出的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；纯输出纪律，无外部依赖。
- 链接：[skills.sh](https://skills.sh/leonxlnx/taste-skill/full-output-enforcement) · [GitHub](https://github.com/leonxlnx/taste-skill)

## 171. apple-design

- 来源：emilkowalski/skills · 分类：设计 / 前端
- 累计安装：40.1万 · 本周新增：2万 · 本周涨幅：+6.7% · GitHub Star：67,900
- 能干啥：苹果的界面设计与流体物理动效，翻译到 Web：手势驱动 UI、弹簧动画、拖拽滑动、动量与可中断过渡、半透明材质、光学字号。用在做手势交互界面时。
- 痛点：Web 上的拖拽和滑动总差一口气，没有原生应用的物理感。
- 为什么火：把苹果的设计语言系统化搬到 Web，手势界面的人如获至宝。
- 实际场景：给移动端 Web 做底部抽屉，弹簧和动量调到接近原生手感。
- 适合谁：做手势驱动 Web 界面的前端和设计师
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；面向 Web 前端实现。
- 链接：[skills.sh](https://skills.sh/emilkowalski/skills/apple-design) · [GitHub](https://github.com/emilkowalski/skills)

## 172. gpt-taste

- 来源：leonxlnx/taste-skill · 分类：设计 / 前端
- 累计安装：40万 · 本周新增：11 · 本周涨幅：-8.3% · GitHub Star：133,300
- 能干啥：为 GPT 和 Codex 的经典技能，仅点名运行：布局方差、严格 AIDA 页面结构和 GSAP 滚动动效。用在用 GPT 系模型做落地页时。
- 痛点：不同模型的审美脾气不同，通用提示词喂不饱。
- 为什么火：针对 GPT/Codex 调校的风格件，用对模型效果翻倍。
- 实际场景：用 Codex 做产品页，它按 AIDA 结构排版并加滚动动效。
- 适合谁：用 GPT 或 Codex 做页面的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；仅点名触发，面向 GPT/Codex 工作流。
- 链接：[skills.sh](https://skills.sh/leonxlnx/taste-skill/gpt-taste) · [GitHub](https://github.com/leonxlnx/taste-skill)

## 173. supabase

- 来源：supabase/agent-skills · 分类：编码工作流
- 累计安装：39.9万 · 本周新增：5,753 · 本周涨幅：-6.9% · GitHub Star：3,300
- 能干啥：做任何 Supabase 相关任务的总入口：数据库、Auth、Edge Functions、Realtime、Storage、Vectors、Cron、Queues，及各框架客户端与 SSR 集成。用在项目用 Supabase 时。
- 痛点：Supabase 产品线长，Auth 和 RLS 的坑尤其多，文档翻不完。
- 为什么火：官方总入口技能，用 Supabase 的人第一件。
- 实际场景：登录态在 SSR 下丢失，它按官方姿势修好 cookie 处理。
- 适合谁：用 Supabase 做后端的开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Supabase 项目与密钥配置。
- 链接：[skills.sh](https://skills.sh/supabase/agent-skills/supabase) · [GitHub](https://github.com/supabase/agent-skills)

## 174. industrial-brutalist-ui

- 来源：leonxlnx/taste-skill · 分类：设计 / 前端
- 累计安装：39.7万 · 本周新增：8 · 本周涨幅：-11.1% · GitHub Star：133,300
- 能干啥：经典风格技能，仅点名运行：硬朗机械感，瑞士字体、刚性网格、极端尺度对比和实用主义配色。用在想要粗野主义界面时。
- 痛点：粗野风做不好就成了真粗糙，尺度和网格的火候难拿。
- 为什么火：taste-skill 经典风格，粗野主义有忠实受众。
- 实际场景：给独立音乐厂牌做站，刚性网格加大字标题，气质立刻立住。
- 适合谁：做粗野主义风格网站的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；仅点名触发。
- 链接：[skills.sh](https://skills.sh/leonxlnx/taste-skill/industrial-brutalist-ui) · [GitHub](https://github.com/leonxlnx/taste-skill)

## 175. azure-rbac

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：39.7万 · 本周新增：0 · 本周涨幅：+0.0% · GitHub Star：1,700
- 能干啥：帮你为某个身份找到最小权限的 Azure RBAC 角色，并生成分配用的 CLI 命令和 Bicep 代码，也讲清授角色本身需要什么权限。用在拿不准该给哪个角色时。
- 痛点：角色给大了是安全隐患，给小了干不了活，几百个内置角色挑花眼。
- 为什么火：最小权限原则落到具体角色和代码，安全与效率不用二选一。
- 实际场景：托管身份要读 Blob，它推荐刚够用的角色并生成 Bicep 分配代码。
- 适合谁：管 Azure 权限分配的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 Azure 订阅权限查角色定义。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-rbac) · [GitHub](https://github.com/microsoft/azure-skills)

## 176. stitch-design-taste

- 来源：leonxlnx/taste-skill · 分类：设计 / 前端
- 累计安装：39.5万 · 本周新增：6 · 本周涨幅：-33.3% · GitHub Star：133,300
- 能干啥：为 Google Stitch 的经典技能，仅点名运行：写一份 Agent 友好的 DESIGN.md，含严格的字体、配色和布局规则。用在用 Stitch 生成设计时。
- 痛点：Stitch 生成的设计风格飘忽，没有规格文件约束。
- 为什么火：把品味写成规格喂给 Stitch，出图稳定性大增。
- 实际场景：先写好 DESIGN.md 再让 Stitch 出页面，风格不再抽卡。
- 适合谁：用 Google Stitch 做设计的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；仅点名触发，产出 DESIGN.md。
- 链接：[skills.sh](https://skills.sh/leonxlnx/taste-skill/stitch-design-taste) · [GitHub](https://github.com/leonxlnx/taste-skill)

## 177. brandkit

- 来源：leonxlnx/taste-skill · 分类：视频 / 内容创作
- 累计安装：39.1万 · 本周新增：17 · 本周涨幅：-26.1% · GitHub Star：133,300
- 能干啥：已迁移到 Leonxlnx/imagegen-skills 仓库，仅点名时运行，负责指路到新家。用在老项目还引用品牌套件旧名时。
- 痛点：技能搬家后旧引用断链，用户找不到新位置。
- 为什么火：迁移指路牌，保住老用户不断线。
- 实际场景：点名 brandkit，它提示新仓库位置并说明安装方式。
- 适合谁：之前用 brandkit 的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；新版在 imagegen-skills 仓库。
- 链接：[skills.sh](https://skills.sh/leonxlnx/taste-skill/brandkit) · [GitHub](https://github.com/leonxlnx/taste-skill)

## 178. remotion-license

- 来源：remotion-dev/skills · 分类：视频 / 内容创作
- 累计安装：39万 · 本周新增：5.8万 · 本周涨幅：+7.3% · GitHub Star：10,200
- 能干啥：了解 Remotion 许可证并购买公司许可证。用在公司要用 Remotion、要确认授权合规时。
- 痛点：Remotion 对公司使用有授权要求，不清楚就用有法务风险。
- 为什么火：官方授权说明，合规问题一次讲清。
- 实际场景：公司立项前查授权，它说明免费与公司版的边界和购买路径。
- 适合谁：在公司使用 Remotion 的团队
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；购买走 Remotion 官方渠道。
- 链接：[skills.sh](https://skills.sh/remotion-dev/skills/remotion-license) · [GitHub](https://github.com/remotion-dev/skills)

## 179. systematic-debugging

- 来源：obra/superpowers · 分类：编码工作流
- 累计安装：36.3万 · 本周新增：9,838 · 本周涨幅：+7.9% · GitHub Star：343,300
- 能干啥：先定位根因再改代码的调试流程，避免东一榔头西一棒子地试错。
- 痛点：AI 调 bug 靠猜，改一处坏一处，越修越乱
- 为什么火：查 bug 是最耗时的活，这个流程逼 AI 先找根因再动手，和大家平时「越改越乱」的体验反差太大，用过的人基本都会推荐。
- 实际场景：线上偶发一个「支付成功但订单没生成」的 bug，日志里看不出规律。它会先要求稳定复现，再沿调用链逐层验证假设，最后定位到是回调超时而不是数据库问题——改一行配置解决，而不是乱改支付代码。
- 适合谁：经常要查疑难杂症、线上偶发 bug 的开发者
- 你可以这样对 Agent 说：你可以这样对 Agent 说：「用 systematic-debugging 帮我查这个 bug，先找根因别急着改」
- 步骤：
  1. 把报错现象和日志丢给它
  2. 它先构造最小复现，而不是直接猜原因
  3. 逐个验证假设并标注证据，排除掉的写明为什么排除
  4. 确认根因后才动手改，并补一个回归测试防复发
- 主场：主场：Claude Code（其他主流 Agent 也能装）
- 适配工具：最早在 Claude Code 社区走红的编码工作流；通过 skills CLI 也能装进 Codex、Cursor、Windsurf 等其他 Agent。
- 链接：[skills.sh](https://skills.sh/obra/superpowers/systematic-debugging) · [GitHub](https://github.com/obra/superpowers)

## 180. image-to-code

- 来源：leonxlnx/taste-skill · 分类：视频 / 内容创作
- 累计安装：38.6万 · 本周新增：10 · 本周涨幅：-54.5% · GitHub Star：133,300
- 能干啥：已迁移到 Leonxlnx/imagegen-skills，仅点名运行并指路。用在老引用找图转代码功能时。
- 痛点：搬家断链让老用户找不到功能。
- 为什么火：指路牌保住入口。
- 实际场景：点名后它给出新仓库的安装方式。
- 适合谁：之前用 image-to-code 的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；新版在 imagegen-skills 仓库。
- 链接：[skills.sh](https://skills.sh/leonxlnx/taste-skill/image-to-code) · [GitHub](https://github.com/leonxlnx/taste-skill)

## 181. imagegen-frontend-web

- 来源：leonxlnx/taste-skill · 分类：视频 / 内容创作
- 累计安装：38万 · 本周新增：7 · 本周涨幅：-12.5% · GitHub Star：133,300
- 能干啥：已迁移到 Leonxlnx/imagegen-skills，仅点名运行并指路到新仓库。用在老引用找 Web 前端生图功能时。
- 痛点：功能搬到新仓库，旧入口成了空壳。
- 为什么火：指路牌让老用户一跳找到新家。
- 实际场景：点名后按提示去新仓库安装 Web 生图技能。
- 适合谁：之前用 Web 前端生图技能的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；新版在 imagegen-skills 仓库。
- 链接：[skills.sh](https://skills.sh/leonxlnx/taste-skill/imagegen-frontend-web) · [GitHub](https://github.com/leonxlnx/taste-skill)

## 182. pr

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：37.5万 · 本周新增：2.3万 · 本周涨幅：+4.6% · GitHub Star：356,600
- 能干啥：写 PR 正文时使用：把变更整理成评审友好的描述。用在提交拉取请求时。
- 痛点：PR 正文写个标题就交，评审者要自己猜变更意图。
- 为什么火：小而高频，评审效率直接受益。
- 实际场景：大改动 PR 它写清背景、变更点和测试方式，评审一次过。
- 适合谁：经常提 PR 的开发者
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；配合本地 git 与 GitHub 使用。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/pr) · [GitHub](https://github.com/mattpocock/skills)

## 183. imagegen-frontend-mobile

- 来源：leonxlnx/taste-skill · 分类：视频 / 内容创作
- 累计安装：37.4万 · 本周新增：8 · 本周涨幅：-11.1% · GitHub Star：133,300
- 能干啥：已迁移到 Leonxlnx/imagegen-skills，仅点名运行并指路到新仓库。用在老引用找移动端生图功能时。
- 痛点：移动端生图搬家后，旧引用失效。
- 为什么火：保留指路入口，迁移不断线。
- 实际场景：点名后按提示安装移动端生图新版。
- 适合谁：之前用移动端生图技能的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；新版在 imagegen-skills 仓库。
- 链接：[skills.sh](https://skills.sh/leonxlnx/taste-skill/imagegen-frontend-mobile) · [GitHub](https://github.com/leonxlnx/taste-skill)

## 184. orca-cli

- 来源：stablyai/orca · 分类：编码工作流
- 累计安装：37.2万 · 本周新增：2,729 · 本周涨幅：+17.1% · GitHub Star：211,100
- 能干啥：通过 orca CLI 操作 Orca 管理的工作树、文件夹上下文、终端、仓库、自动化、工作树评论和内嵌浏览器。用在用 Orca 多工作树并行开发时。
- 痛点：多工作树并行时，终端和上下文切换全靠手工记。
- 为什么火：Orca 官方 CLI 技能，并行开发者的控制台。
- 实际场景：为新功能开子工作树并在里面启动 Agent，主工作区不受影响。
- 适合谁：用 Orca 并行开发的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要本机装 Orca 与 orca CLI。
- 链接：[skills.sh](https://skills.sh/stablyai/orca/orca-cli) · [GitHub](https://github.com/stablyai/orca)

## 185. animation-vocabulary

- 来源：emilkowalski/skills · 分类：视频 / 内容创作
- 累计安装：37.1万 · 本周新增：1.7万 · 本周涨幅：+8.1% · GitHub Star：67,900
- 能干啥：动效术语反查词典：把模糊描述翻译成准确术语，如弹出层弹跳叫 Pop in、iOS 橡皮筋滚动叫 Rubber-banding。用在知道效果却叫不出名字时。
- 痛点：和设计师沟通动效全靠比划，名字对不上就做不对。
- 为什么火：术语对齐是协作地基，这本词典小而不可替代。
- 实际场景：描述想要的回弹效果，它给出准确术语和实现要点。
- 适合谁：做动效但术语不熟的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；纯参考词典。
- 链接：[skills.sh](https://skills.sh/emilkowalski/skills/animation-vocabulary) · [GitHub](https://github.com/emilkowalski/skills)

## 186. lark-vc-agent

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：36.7万 · 本周新增：48 · 本周涨幅：+92.0% · GitHub Star：18,500
- 能干啥：兼容入口：仅当明确指定 lark-vc-agent 时使用，会议智能体相关请求转交 lark-meeting。用在老配置引用会议智能体旧名时。
- 痛点：智能体入口整合后，旧引用找不到落点。
- 为什么火：旧名保留接住存量调用，迁移不用一刀切。
- 实际场景：旧自动化调会议智能体，经它转交后照常执行。
- 适合谁：维护会议智能体旧集成的团队
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；实际工作由 lark-meeting 完成。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-vc-agent) · [GitHub](https://github.com/larksuite/cli)

## 187. lark-apps

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：36.7万 · 本周新增：5,199 · 本周涨幅：-15.1% · GitHub Star：18,500
- 能干啥：飞书妙搭应用开发与托管：创建应用、本地全栈开发、云端生成迭代、UI 原型与落地页设计、飞书与外部能力集成、日志监控、环境变量、协作者权限和自动化触发器。用在要在飞书生态里做并上线一个应用时。
- 痛点：内部工具想上线，开发、托管、权限、分享链接每步都要自己搭。
- 为什么火：飞书官方妙搭技能，从想法到可分享应用一条龙。
- 实际场景：给运营做一个活动报名工具，开发完直接部署，分享链接发群里就能用。
- 适合谁：在飞书生态做内部应用的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要飞书账号与妙搭权限，需要妙搭应用权限。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-apps) · [GitHub](https://github.com/larksuite/cli)

## 188. orchestration

- 来源：stablyai/orca · 分类：编码工作流
- 累计安装：36.5万 · 本周新增：1,139 · 本周涨幅：-10.3% · GitHub Star：211,100
- 能干啥：在独立的 Orca 工作 Agent 里跑活并回收结果：监督、任务 DAG、提问回答、决策门，把代码变更拆分并行到多个 Agent、工作树或分支。用在活大到要并行推进时。
- 痛点：大活串行干太慢，拆给多个 Agent 又怕结果对不齐。
- 为什么火：Orca 的并行编排是它的招牌能力，大任务提速明显。
- 实际场景：把重构拆成四个并行任务分给工作 Agent，汇总后统一审查合并。
- 适合谁：用 Orca 并行推进大任务的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Orca 环境与多工作树。
- 链接：[skills.sh](https://skills.sh/stablyai/orca/orchestration) · [GitHub](https://github.com/stablyai/orca)

## 189. azure-cost

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：36.3万 · 本周新增：0 · 本周涨幅：+0.0% · GitHub Star：1,700
- 能干啥：Azure 成本管理：查询成本、预测支出、优化浪费，含孤儿资源、VM 规格优化、成本突增排查。用在账单涨了要查原因时。
- 痛点：云账单月月涨，却说不清钱花在哪、哪些资源在空转。
- 为什么火：官方成本技能，省钱效果直接体现在账单上。
- 实际场景：账单突增，它定位到一台忘关的 GPU 虚拟机和一批孤儿磁盘。
- 适合谁：负责 Azure 账单的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 Azure 订阅的成本读取权限。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-cost) · [GitHub](https://github.com/microsoft/azure-skills)

## 190. improve-animations

- 来源：emilkowalski/skills · 分类：视频 / 内容创作
- 累计安装：36.3万 · 本周新增：1.8万 · 本周涨幅：+8.5% · GitHub Star：67,900
- 能干啥：以资深动效顾问身份巡查代码库的动画代码，产出优先级审计和自包含的实施计划给其他 Agent 执行，只读不改源码。用在动效要系统提升时。
- 痛点：动效问题散落各处，没有全景图，改哪先改哪全凭感觉。
- 为什么火：审计加计划的分离让便宜模型也能执行，性价比高。
- 实际场景：巡查后它列出十处动效问题并排好优先级，每处附实施计划。
- 适合谁：想系统提升产品动效的团队
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；只读分析本地代码。
- 链接：[skills.sh](https://skills.sh/emilkowalski/skills/improve-animations) · [GitHub](https://github.com/emilkowalski/skills)

## 191. azure-hosted-copilot-sdk

- 来源：microsoft/azure-skills · 分类：编码工作流
- 累计安装：35.5万 · 本周新增：0 · 本周涨幅：+0.0% · GitHub Star：1,700
- 能干啥：在 Azure 上构建、部署和修改 GitHub Copilot SDK 应用，代码含 @github/copilot-sdk 时强制使用。用在做 Copilot 驱动的应用时。
- 痛点：Copilot SDK 应用上 Azure 的配法特殊，通用部署流程不适用。
- 为什么火：微软官方专用路径，检测到 SDK 标记就自动接管。
- 实际场景：把 Copilot 驱动的助手部署到 Azure，托管配置一次配对。
- 适合谁：用 Copilot SDK 做应用的开发者
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 Azure 订阅与 Copilot SDK 项目。
- 链接：[skills.sh](https://skills.sh/microsoft/azure-skills/azure-hosted-copilot-sdk) · [GitHub](https://github.com/microsoft/azure-skills)

## 192. to-prd

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：35.2万 · 本周新增：0 · 本周涨幅：-100.0% · GitHub Star：356,600
- 能干啥：把当前对话整理成 PRD 并发布到项目 issue 跟踪器，不追问，只综合已聊清的内容。用在需求聊透要落成产品文档时。
- 痛点：需求聊完没文档，开发和测试各记一版。
- 为什么火：对话直达 PRD，产品经理的高频省时件。
- 实际场景：聊完导出功能，它生成 PRD 发到 issue，含验收标准。
- 适合谁：经常在对话里定需求的产品人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 issue 跟踪器发布。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/to-prd) · [GitHub](https://github.com/mattpocock/skills)

## 193. writing-plans

- 来源：obra/superpowers · 分类：文档办公
- 累计安装：34.7万 · 本周新增：7,967 · 本周涨幅：+5.0% · GitHub Star：343,300
- 能干啥：有规格或多步任务需求时，在动代码前先写实施计划。用在任务步骤多、怕中途迷路时。
- 痛点：大任务直接开写，做到一半发现顺序错了要返工。
- 为什么火：Superpowers 流程的计划段，先想后做的纪律。
- 实际场景：给支付改造写计划，步骤、文件和验证方式逐项列清再开工。
- 适合谁：接手多步开发任务的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；产出本地计划文档。
- 链接：[skills.sh](https://skills.sh/obra/superpowers/writing-plans) · [GitHub](https://github.com/obra/superpowers)

## 194. neon-postgres

- 来源：neondatabase/agent-skills · 分类：编码工作流
- 累计安装：34.3万 · 本周新增：5,419 · 本周涨幅：-5.9% · GitHub Star：131
- 能干啥：Neon 上的 Lakebase Postgres：连接与池化、模式迁移、分支与重置、自动扩缩与缩容到零、即时恢复、只读副本、IP 白名单、逻辑复制。用在用 Neon 数据库时。
- 痛点：Neon 的分支和池化概念与传统 Postgres 不同，用错姿势连接就爆。
- 为什么火：Neon 官方技能，分支工作流是它的招牌。
- 实际场景：给功能开发开一个数据库分支，测完合并，生产数据不受影响。
- 适合谁：用 Neon Postgres 的开发者
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 Neon 项目与连接权限。
- 链接：[skills.sh](https://skills.sh/neondatabase/agent-skills/neon-postgres) · [GitHub](https://github.com/neondatabase/agent-skills)

## 195. find-animation-opportunities

- 来源：emilkowalski/skills · 分类：视频 / 内容创作
- 累计安装：34.2万 · 本周新增：1.7万 · 本周涨幅：+8.7% · GitHub Star：67,900
- 能干啥：在代码库或界面里找该动却没动的地方，并否决不该动的，只提议不实现，给出精确数值。用在想让界面活起来时。
- 痛点：想加动效却不知道加哪，加错地方反而廉价。
- 为什么火：它连否决都做，提议可信度高，动效顾问式服务。
- 实际场景：巡查设置页，它建议两处加过渡、否决五处不必要的动画。
- 适合谁：想给产品加动效又怕过头的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；只读分析界面代码。
- 链接：[skills.sh](https://skills.sh/emilkowalski/skills/find-animation-opportunities) · [GitHub](https://github.com/emilkowalski/skills)

## 196. to-issues

- 来源：mattpocock/skills · 分类：编码工作流
- 累计安装：33.9万 · 本周新增：1 · 本周涨幅：-50.0% · GitHub Star：356,600
- 能干啥：把计划、规格或 PRD 拆成可独立领取的 issue，用曳光弹纵向切片。用在活要分给多人并行时。
- 痛点：大需求整块挂着没人敢领，拆分质量决定并行效率。
- 为什么火：纵向切片让每张票都能独立交付价值，团队排活利器。
- 实际场景：把报表功能拆成五张纵向票，每张都能单独上线验证。
- 适合谁：要拆活分工的团队
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 issue 跟踪器。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/to-issues) · [GitHub](https://github.com/mattpocock/skills)

## 197. design-taste-frontend-v1

- 来源：leonxlnx/taste-skill · 分类：设计 / 前端
- 累计安装：33万 · 本周新增：8 · 本周涨幅：+0.0% · GitHub Star：133,300
- 能干啥：taste-skill 的原始 v1 版，为依赖其确切行为的项目保留，仅点名运行。用在老项目锁定 v1 效果时。
- 痛点：升级到 v2 后老项目风格漂移，需要回退到确切旧行为。
- 为什么火：保留旧版是对存量项目的尊重，锁定行为不漂移。
- 实际场景：老落地页点名 v1 复刻当年的排版效果。
- 适合谁：依赖 taste-skill v1 的老项目
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；仅点名触发。
- 链接：[skills.sh](https://skills.sh/leonxlnx/taste-skill/design-taste-frontend-v1) · [GitHub](https://github.com/leonxlnx/taste-skill)

## 198. verification-before-completion

- 来源：obra/superpowers · 分类：编码工作流
- 累计安装：32.8万 · 本周新增：8,983 · 本周涨幅：+5.9% · GitHub Star：343,300
- 能干啥：宣称工作完成、修复或通过之前，必须跑验证命令并确认输出，证据先于断言。用在提交或提 PR 前。
- 痛点：AI 说修好了其实没跑测试，这种假完成最坑人。
- 为什么火：Superpowers 的证据纪律，专治口头完成。
- 实际场景：修复后它跑完测试套件贴出结果，才允许宣称完成。
- 适合谁：被假完成坑过的开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要在本地跑验证命令。
- 链接：[skills.sh](https://skills.sh/obra/superpowers/verification-before-completion) · [GitHub](https://github.com/obra/superpowers)

## 199. using-superpowers

- 来源：obra/superpowers · 分类：编码工作流
- 累计安装：30.8万 · 本周新增：6,844 · 本周涨幅：+4.5% · GitHub Star：343,300
- 能干啥：Superpowers 的总入口：把开发变成强制流程——先澄清需求、再写计划、做 TDD、系统化调试、最后代码审查，不让 Agent 上来就瞎写。
- 痛点：AI 上来就写、写完才发现需求没想清，返工比自己写还慢
- 为什么火：它戳中了所有用 AI 写代码的人的共同经历：AI 写得快但经常跑偏。把资深工程师的工作流程做成强制步骤，口碑在开发者社区滚雪球。
- 实际场景：独立开发者小陈要给自己的 SaaS 加一个「团队邀请」功能。以前他直接让 AI 写，写完才发现权限边界没想清，返工两遍。装上 Superpowers 后，AI 先反问他邀请链接过期时间、重复邀请怎么处理，确认完才出计划、写测试、最后交付。
- 适合谁：用 AI 写正经项目、受够了返工的开发者
- 你可以这样对 Agent 说：你可以这样对 Agent 说：「用 Superpowers 的流程做这个功能：先跟我澄清需求，再出计划」
- 步骤：
  1. 你说一句「给产品加团队邀请功能」
  2. 它先追问边界：链接有效期、权限角色、重复邀请怎么办
  3. 你确认后它写出分步计划和失败测试，再逐个实现到测试变绿
  4. 最后自动做一轮代码审查，把风险点列给你确认
- 主场：主场：Claude Code（其他主流 Agent 也能装）
- 适配工具：最早在 Claude Code 社区走红的编码工作流；通过 skills CLI 也能装进 Codex、Cursor、Windsurf 等其他 Agent。
- 链接：[skills.sh](https://skills.sh/obra/superpowers/using-superpowers) · [GitHub](https://github.com/obra/superpowers)

## 200. test-driven-development

- 来源：obra/superpowers · 分类：文档办公
- 累计安装：32.4万 · 本周新增：8,002 · 本周涨幅：+5.8% · GitHub Star：343,300
- 能干啥：实现任何功能或修 bug 前，先写测试再写实现代码。用在想用 TDD 纪律约束 Agent 时。
- 痛点：先写实现后补测试，测试往往只是复述实现，抓不住真 bug。
- 为什么火：Superpowers 版 TDD，红绿循环的纪律保障。
- 实际场景：加优惠券逻辑前先写失败测试，再实现到变绿。
- 适合谁：想用测试先行开发的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要项目测试框架。
- 链接：[skills.sh](https://skills.sh/obra/superpowers/test-driven-development) · [GitHub](https://github.com/obra/superpowers)

## 201. requesting-code-review

- 来源：obra/superpowers · 分类：编码工作流
- 累计安装：32.2万 · 本周新增：7,503 · 本周涨幅：+7.1% · GitHub Star：343,300
- 能干啥：完成任务、实现大功能或合并前，请求代码审查以验证工作符合要求。用在交付前想被挑一遍错时。
- 痛点：自己写的代码自己看不出问题，合并后才爆。
- 为什么火：把请求审查做成流程节点，质量关口前置。
- 实际场景：大功能完成后它整理变更请求审查，问题在合并前被指出。
- 适合谁：想在合并前把关的开发者
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；配合本地 git 变更使用。
- 链接：[skills.sh](https://skills.sh/obra/superpowers/requesting-code-review) · [GitHub](https://github.com/obra/superpowers)

## 202. vercel-react-native-skills

- 来源：vercel-labs/agent-skills · 分类：编码工作流
- 累计安装：32.2万 · 本周新增：7,823 · 本周涨幅：-2.6% · GitHub Star：36,300
- 能干啥：React Native 与 Expo 最佳实践：高性能移动应用、列表性能、动画和原生模块。用在写 RN 组件或优化移动端性能时。
- 痛点：RN 列表一长就掉帧，动画和原生模块的坑层出不穷。
- 为什么火：Vercel 官方 RN 规范，移动端性能的参考答案。
- 实际场景：商品列表滑动掉帧，它按规范改渲染方式后恢复流畅。
- 适合谁：写 React Native 和 Expo 应用的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；面向 RN/Expo 项目。
- 链接：[skills.sh](https://skills.sh/vercel-labs/agent-skills/vercel-react-native-skills) · [GitHub](https://github.com/vercel-labs/agent-skills)

## 203. animate

- 来源：emilkowalski/skills · 分类：设计 / 前端
- 累计安装：31.8万 · 本周新增：1.9万 · 本周涨幅：+9.3% · GitHub Star：67,900
- 能干啥：从零构建一个动画，按决定手感的顺序做决策：该不该动、目的、工具、属性、曲线时长、如何打断、如何退出，并写出实现。用在要给界面加动画时。
- 痛点：动画随手加，手感总不对，还说不清为什么。
- 为什么火：Emil 的决策顺序把手感拆成可执行的步骤。
- 实际场景：给抽屉加滑出动画，它先定目的和曲线，再写实现并调打断行为。
- 适合谁：给界面加动画的前端开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；面向 Web 前端代码。
- 链接：[skills.sh](https://skills.sh/emilkowalski/skills/animate) · [GitHub](https://github.com/emilkowalski/skills)

## 204. higgsfield-generate

- 来源：higgsfield-ai/skills · 分类：视频 / 内容创作
- 累计安装：31.5万 · 本周新增：1.3万 · 本周涨幅：+9.4% · GitHub Star：2,300
- 能干啥：通过 Higgsfield AI 生成图片、视频、3D 资产和音频，按任务选默认模型：图片、GIF、SVG、视频、卡通角色、广告和音频各有对口模型。用在要生成视觉或音频素材时。
- 痛点：生成模型一堆，不知道哪种素材该用哪个，试错成本高。
- 为什么火：它按素材类型预选模型，生成这件事不用再做功课。
- 实际场景：给新品生成主图和一条展示视频，模型选择它自动配好。
- 适合谁：需要 AI 生成素材的创作者和商家
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 Higgsfield 账号与生成额度。
- 链接：[skills.sh](https://skills.sh/higgsfield-ai/skills/higgsfield-generate) · [GitHub](https://github.com/higgsfield-ai/skills)

## 205. pick-ui-library

- 来源：emilkowalski/skills · 分类：设计 / 前端
- 累计安装：31.3万 · 本周新增：1.6万 · 本周涨幅：+8.7% · GitHub Star：67,900
- 能干啥：从精选清单为前端任务挑库：基础组件、toast、抽屉、命令菜单、OTP、图表、虚拟化、拖拽、状态和样式。用在选型纠结时。
- 痛点：前端库生态爆炸，每个需求都有十个选择，选错迁移成本高。
- 为什么火：Emil 的精选清单，选型有据可依。
- 实际场景：要做命令菜单，它从清单推荐对口库并说明理由。
- 适合谁：做前端选型的开发者
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；推荐结果需在项目里安装对应库。
- 链接：[skills.sh](https://skills.sh/emilkowalski/skills/pick-ui-library) · [GitHub](https://github.com/emilkowalski/skills)

## 206. writing-great-skills

- 来源：mattpocock/skills · 分类：文档办公
- 累计安装：30.7万 · 本周新增：100 · 本周涨幅：+900.0% · GitHub Star：356,600
- 能干啥：写好技能的参考：让技能可预测的词汇和原则。用在创建或编辑 Skill 时。
- 痛点：技能写得含糊，触发和执行都飘，维护起来像玄学。
- 为什么火：Matt Pocock 的技能写作心法，写技能的人来取经。
- 实际场景：重写一个触发不稳的技能描述，按原则收紧措辞后稳定触发。
- 适合谁：创建和维护 Skill 的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；产出和修改本地技能文件。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/writing-great-skills) · [GitHub](https://github.com/mattpocock/skills)

## 207. executing-plans

- 来源：obra/superpowers · 分类：编码工作流
- 累计安装：30.2万 · 本周新增：7,220 · 本周涨幅：+5.1% · GitHub Star：343,300
- 能干啥：在当前会话里亲自执行实施计划，当人类伙伴选择内联执行或没有子 Agent 工具时。用在计划定稿进入执行时。
- 痛点：计划写得好，执行时跳步漏项，成果和计划对不上。
- 为什么火：Superpowers 的执行纪律，计划到交付不断线。
- 实际场景：按计划逐步实现支付改造，每步验证后再进下一步。
- 适合谁：用计划驱动开发的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要在本地仓库执行与验证。
- 链接：[skills.sh](https://skills.sh/obra/superpowers/executing-plans) · [GitHub](https://github.com/obra/superpowers)

## 208. copywriting

- 来源：coreyhaines31/marketingskills · 分类：文档办公
- 累计安装：29.9万 · 本周新增：7,876 · 本周涨幅：+0.3% · GitHub Star：68,300
- 能干啥：写或重写页面文案：首页、落地页、定价页、功能页，先诊断输入类型再只改该改的，论断必须可支撑。用在文案要转化又怕夸大时。
- 痛点：页面文案自说自话，卖点和用户关心的问题对不上。
- 为什么火：它先诊断再下笔，论断要可支撑，营销文案难得的克制。
- 实际场景：重写定价页标题，把功能罗列换成用户收益，夸大的说法逐条删掉。
- 适合谁：做产品营销页面的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；纯文案工作，无外部依赖。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/copywriting) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 209. neon

- 来源：neondatabase/agent-skills · 分类：编码工作流
- 累计安装：29.6万 · 本周新增：5,407 · 本周涨幅：-6.1% · GitHub Star：131
- 能干啥：Neon 云后端总览：围绕 Lakebase Postgres 的 Auth、对象存储、Functions、AI 网关和 Realtime，含 CLI/MCP 设置与分支优先工作流。用在登录、文件、API、LLM 调用还没选型时。
- 痛点：后端原语散在多家服务，拼起来账号和计费一团乱。
- 为什么火：一个平台收齐后端原语，分支工作流是 Neon 的招牌。
- 实际场景：新应用选型，它帮你定登录、文件和数据库都走 Neon 并接好 CLI。
- 适合谁：在 Neon 上建应用后端的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 Neon 账号，子技能处理具体数据库与鉴权。
- 链接：[skills.sh](https://skills.sh/neondatabase/agent-skills/neon) · [GitHub](https://github.com/neondatabase/agent-skills)

## 210. seo-audit

- 来源：coreyhaines31/marketingskills · 分类：文档办公
- 累计安装：29.5万 · 本周新增：7,343 · 本周涨幅：-1.1% · GitHub Star：68,300
- 能干啥：审计和诊断 SEO：流量为什么掉、页面为什么排不上、canonical/hreflang/重定向对不对，含技术 SEO、索引、页面优化、Core Web Vitals 和本地 SEO。用在搜索流量出问题时。
- 痛点：流量掉了不知道是算法、索引还是页面问题，乱改一通更糟。
- 为什么火：它把 SEO 诊断做成系统排查，营销技能包的入口件。
- 实际场景：博客流量腰斩，它查出 canonical 配错导致页面被合并。
- 适合谁：负责网站搜索流量的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要能访问站点与搜索数据。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/seo-audit) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 211. subagent-driven-development

- 来源：obra/superpowers · 分类：文档办公
- 累计安装：29.5万 · 本周新增：7,055 · 本周涨幅：+4.8% · GitHub Star：343,300
- 能干啥：用独立任务的子 Agent 执行实施计划，在当前会话内并行推进。用在计划任务可拆分并行时。
- 痛点：大计划串行执行太慢，上下文还越堆越长。
- 为什么火：Superpowers 的并行执行模式，大任务提速明显。
- 实际场景：把重构计划拆给三个子 Agent 并行，主会话负责审查合并。
- 适合谁：执行大型实施计划的开发者
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要宿主支持子 Agent。
- 链接：[skills.sh](https://skills.sh/obra/superpowers/subagent-driven-development) · [GitHub](https://github.com/obra/superpowers)

## 212. lark-note

- 来源：larksuite/cli · 分类：文档办公
- 累计安装：29.3万 · 本周新增：5,181 · 本周涨幅：-15.2% · GitHub Star：18,500
- 能干啥：兼容入口：仅当明确指定 lark-note 时使用，会议笔记相关请求转交 lark-meeting。用在老配置引用笔记旧名时。
- 痛点：笔记入口并入会议技能后，旧引用会失效。
- 为什么火：兼容层让存量流程平滑过渡。
- 实际场景：旧调用取会议笔记，经它转交后拿到内容。
- 适合谁：维护会议笔记旧流程的团队
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；实际工作由 lark-meeting 完成。
- 链接：[skills.sh](https://skills.sh/larksuite/cli/lark-note) · [GitHub](https://github.com/larksuite/cli)

## 213. higgsfield-product-photoshoot

- 来源：higgsfield-ai/skills · 分类：视频 / 内容创作
- 累计安装：29万 · 本周新增：1.3万 · 本周涨幅：+9.6% · GitHub Star：2,300
- 能干啥：通过 Higgsfield 产品摄影提示词增强生成品牌级产品图：棚拍、生活方式图、Pinterest 图、主视觉、轮播和广告素材。用在产品图要上档次时。
- 痛点：产品实拍贵且慢，自己拍的图又显廉价，转化率受影响。
- 为什么火：品牌级产品图生成，电商和营销的高频刚需。
- 实际场景：给香水新品生成棚拍风主图和生活方式场景图，一套出齐。
- 适合谁：做电商和品牌视觉的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Higgsfield 账号与生成额度。
- 链接：[skills.sh](https://skills.sh/higgsfield-ai/skills/higgsfield-product-photoshoot) · [GitHub](https://github.com/higgsfield-ai/skills)

## 214. wind-mcp-skill

- 来源：wind-alice/alicemarket · 分类：编码工作流
- 累计安装：28.8万 · 本周新增：8,266 · 本周涨幅：-0.6% · GitHub Star：284
- 能干啥：万得面向 AI Agent 的专业金融数据入口：A股、港股、美股及全球市场，股票基金指数债券期货期权外汇，含行情、财务估值、盈利预测、股东持仓、公告研报和宏观研究。用在需要可验证金融数据时。
- 痛点：模型凭记忆报金融数据，数字过时还编造，投资决策不敢用。
- 为什么火：万得是国内金融数据权威，数据可验证是它不可替代的理由。
- 实际场景：查一家公司的财务与估值，它调万得数据给出带出处的分析。
- 适合谁：做金融研究和投资分析的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要万得 MCP 服务权限。
- 链接：[skills.sh](https://skills.sh/wind-alice/alicemarket/wind-mcp-skill) · [GitHub](https://github.com/wind-alice/alicemarket)

## 215. pptx

- 来源：anthropics/skills · 分类：文档办公
- 累计安装：28.5万 · 本周新增：5,382 · 本周涨幅：-0.1% · GitHub Star：211,600
- 能干啥：Anthropic 官方幻灯片技能：创建、读取、解析和提取 .pptx/.potx 内容，做演示文稿和路演材料。用在任何涉及 PPT 文件时。
- 痛点：PPT 手工排版耗时，批量改内容和提取文字更痛苦。
- 为什么火：官方文件技能，办公场景的刚需件。
- 实际场景：把季度数据生成一套汇报 PPT，版式统一可直接讲。
- 适合谁：经常做演示文稿的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；处理本地 .pptx 文件。
- 链接：[skills.sh](https://skills.sh/anthropics/skills/pptx) · [GitHub](https://github.com/anthropics/skills)

## 216. receiving-code-review

- 来源：obra/superpowers · 分类：编码工作流
- 累计安装：27.8万 · 本周新增：7,144 · 本周涨幅：+6.3% · GitHub Star：343,300
- 能干啥：接收代码审查反馈时使用，实施建议前先做技术核实，尤其反馈含糊或可疑时，不做表演式同意。用在收到评审意见时。
- 痛点：评审意见照单全收可能改错，顶回去又怕得罪人。
- 为什么火：它教的是有理有据地处理反馈，工程文化的好示范。
- 实际场景：评审建议换实现方式，它先验证可行性再决定采纳与否。
- 适合谁：经常收到代码评审的开发者
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；配合本地代码与评审意见使用。
- 链接：[skills.sh](https://skills.sh/obra/superpowers/receiving-code-review) · [GitHub](https://github.com/obra/superpowers)

## 217. dispatching-parallel-agents

- 来源：obra/superpowers · 分类：编码工作流
- 累计安装：27.3万 · 本周新增：6,879 · 本周涨幅：+5.4% · GitHub Star：343,300
- 能干啥：面对两个以上无共享状态、无顺序依赖的独立任务时，并行分派 Agent 处理。用在活可拆分并行时。
- 痛点：独立任务串行干，时间白白浪费，上下文还互相污染。
- 为什么火：Superpowers 的并行分派纪律，提速不添乱。
- 实际场景：三个模块的测试修复互不相关，分派并行后汇总结果。
- 适合谁：手里有多件独立任务的开发者
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要宿主支持子 Agent。
- 链接：[skills.sh](https://skills.sh/obra/superpowers/dispatching-parallel-agents) · [GitHub](https://github.com/obra/superpowers)

## 218. writing-skills

- 来源：obra/superpowers · 分类：文档办公
- 累计安装：27.3万 · 本周新增：6,737 · 本周涨幅：+5.2% · GitHub Star：343,300
- 能干啥：创建新技能、编辑已有技能或验证技能能否正常工作。用在写 Skill 并要确保它靠谱时。
- 痛点：技能写完没验证，触发不了或执行跑偏都不知道。
- 为什么火：Superpowers 的技能写作流程，含验证环节。
- 实际场景：新技能写完先跑验证，确认触发和执行都符合预期再发布。
- 适合谁：维护团队技能库的开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；产出本地技能文件。
- 链接：[skills.sh](https://skills.sh/obra/superpowers/writing-skills) · [GitHub](https://github.com/obra/superpowers)

## 219. using-git-worktrees

- 来源：obra/superpowers · 分类：编码工作流
- 累计安装：27.2万 · 本周新增：6,858 · 本周涨幅：+4.5% · GitHub Star：343,300
- 能干啥：开始需要隔离的功能工作或执行实施计划前，确保有隔离工作区，优先原生工具否则用 git worktree。用在不想污染当前工作区时。
- 痛点：在主工作区直接改大功能，切分支时未提交改动到处打架。
- 为什么火：隔离工作区是并行开发的地基，Superpowers 把它流程化。
- 实际场景：开新功能前建 worktree，主区修 bug 和新功能互不干扰。
- 适合谁：并行推进多个功能的开发者
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要本地 git 仓库。
- 链接：[skills.sh](https://skills.sh/obra/superpowers/using-git-worktrees) · [GitHub](https://github.com/obra/superpowers)

## 220. shadcn

- 来源：shadcn/ui · 分类：设计 / 前端
- 累计安装：27.1万 · 本周新增：0 · 本周涨幅：+0.0% · GitHub Star：131,500
- 能干啥：管理 shadcn 组件和项目：添加、搜索、修复、调试、样式和组合 UI，含聊天界面，提供项目上下文和组件文档。用在项目用 shadcn/ui 时。
- 痛点：shadcn 组件是复制进项目的，版本和定制容易失控。
- 为什么火：官方技能懂项目上下文，组件管理不再靠记忆。
- 实际场景：给项目加一个数据表格组件，它按现有主题和别名正确接入。
- 适合谁：用 shadcn/ui 的前端开发者
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；面向含 shadcn 配置的项目。
- 链接：[skills.sh](https://skills.sh/shadcn/ui/shadcn) · [GitHub](https://github.com/shadcn/ui)

## 221. finishing-a-development-branch

- 来源：obra/superpowers · 分类：编码工作流
- 累计安装：26.9万 · 本周新增：6,772 · 本周涨幅：+4.9% · GitHub Star：343,300
- 能干啥：实现完成、测试全过后，决定如何整合这条开发分支。用在功能做完要收尾合并时。
- 痛点：分支做完悬在那，合并、提 PR 还是清理，没人拍板。
- 为什么火：Superpowers 的收尾流程，让分支有始有终。
- 实际场景：功能分支测试全绿，它给出合并选项并完成整合清理。
- 适合谁：用分支开发的团队
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要本地 git 仓库。
- 链接：[skills.sh](https://skills.sh/obra/superpowers/finishing-a-development-branch) · [GitHub](https://github.com/obra/superpowers)

## 222. ask-sonner

- 来源：emilkowalski/skills · 分类：编码工作流
- 累计安装：26.1万 · 本周新增：1.6万 · 本周涨幅：+9.5% · GitHub Star：67,900
- 能干啥：Sonner React toast 库指南：安装接线 Toaster、选对 toast 调用、promise 与加载 toast、更新关闭持久化、样式主题图标和定位。用在用 Sonner 做提示时。
- 痛点：toast 细节多，加载到成功的状态转换容易写错。
- 为什么火：Emil 本人的库加本人的指南，答案最权威。
- 实际场景：给保存操作加 promise toast，加载中到成功状态自动切换。
- 适合谁：用 Sonner 的 React 开发者
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；项目需装 sonner 库。
- 链接：[skills.sh](https://skills.sh/emilkowalski/skills/ask-sonner) · [GitHub](https://github.com/emilkowalski/skills)

## 223. animate-expo

- 来源：emilkowalski/skills · 分类：设计 / 前端
- 累计安装：26万 · 本周新增：1.6万 · 本周涨幅：+9.3% · GitHub Star：67,900
- 能干啥：在 React Native 和 Expo 里构建动画：该不该动、哪个线程、属性、弹簧或时序、手势交接和降级，用 Reanimated 与 Gesture Handler 实现。用在移动端加动画时。
- 痛点：RN 动画跑在 JS 线程就掉帧，手势和动画交接更是坑。
- 为什么火：Emil 的动画决策顺序移植到移动端，手感有保障。
- 实际场景：给卡片加滑动手势动画，弹簧参数调到跟手不飘。
- 适合谁：写 React Native 应用的开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Expo 与 Reanimated 环境。
- 链接：[skills.sh](https://skills.sh/emilkowalski/skills/animate-expo) · [GitHub](https://github.com/emilkowalski/skills)

## 224. higgsfield-soul-id

- 来源：higgsfield-ai/skills · 分类：视频 / 内容创作
- 累计安装：25.9万 · 本周新增：1.3万 · 本周涨幅：+9.9% · GitHub Star：2,300
- 能干啥：在 Higgsfield 里训练一个专属的「Soul 角色」：拿一个人的照片训出他的数字分身模型，之后再生成图片和视频，这个人的脸和身份都能保持是同一个人。用在想让自己出镜、或让一个固定代言人反复出现在 AI 生成的画面里时。
- 痛点：直接生成的脸每次都不一样：同一批图、同一条视频里，一个人能长出好几张脸，想固定一个出镜形象根本固定不住
- 为什么火：AI 生成的人像最难的是「同一个人」：换一张图就换一张脸，内容没法连着做。Soul 是 Higgsfield 的招牌能力之一，把训一个数字分身做成一次性的事；想让本人或固定角色反复出镜的人，都会先把这一件装上。
- 适配工具：全平台通用：Claude Code、Codex、Cursor、Windsurf、Copilot、Gemini CLI、OpenCode 等都能装。
- 链接：[skills.sh](https://skills.sh/higgsfield-ai/skills/higgsfield-soul-id) · [GitHub](https://github.com/higgsfield-ai/skills)

## 225. higgsfield-marketplace-cards

- 来源：higgsfield-ai/skills · 分类：设计 / 前端
- 累计安装：25.7万 · 本周新增：1.2万 · 本周涨幅：+9.9% · GitHub Star：2,300
- 能干啥：用 Higgsfield 给电商平台生成整套商品图卡：合规的主图、副图（细节图、卖点信息图、场景图）和 A+ 风格的内容模块一次配齐。用在给亚马逊这类平台上架商品、要成套出 listing 图片时。
- 痛点：上架一套图要主图、副图、卖点图、场景图逐张拍逐张修，还要一条条对平台的尺寸和合规要求，一款产品先耗掉大半天
- 为什么火：电商上新最耗时的就是整套 listing 图，它把主图、副图和 A+ 模块连同平台合规要求一起生成；频繁上新的跨境卖家，是它最明确的人群。
- 适配工具：全平台通用：Claude Code、Codex、Cursor、Windsurf、Copilot、Gemini CLI、OpenCode 等都能装。
- 链接：[skills.sh](https://skills.sh/higgsfield-ai/skills/higgsfield-marketplace-cards) · [GitHub](https://github.com/higgsfield-ai/skills)

## 226. playwright-cli

- 来源：microsoft/playwright-cli · 分类：浏览器 / 自动化
- 累计安装：25.2万 · 本周新增：7,543 · 本周涨幅：+10.4% · GitHub Star：16,200
- 能干啥：微软官方的 Playwright 命令行技能：自动化浏览器交互、测试网页、处理 Playwright 测试。用在要驱动浏览器或写测试时。
- 痛点：浏览器自动化脚本配置繁琐，测试和探索要两套工具。
- 为什么火：微软官方出品，Playwright 生态的正规入口。
- 实际场景：打开后台页面完成登录和表单提交，并截图留证。
- 适合谁：做 Web 测试和浏览器自动化的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 Playwright CLI 环境。
- 链接：[skills.sh](https://skills.sh/microsoft/playwright-cli/playwright-cli) · [GitHub](https://github.com/microsoft/playwright-cli)

## 227. pdf

- 来源：anthropics/skills · 分类：文档办公
- 累计安装：24.5万 · 本周新增：5,126 · 本周涨幅：+0.1% · GitHub Star：211,600
- 能干啥：Anthropic 官方 PDF 技能：读取提取文本表格、合并拆分、旋转、水印、创建、填表单、加密解密。用在任何 PDF 处理时。
- 痛点：PDF 批量处理全靠手工打开复制，发票合同汇总最痛苦。
- 为什么火：官方文件技能，办公高频刚需。
- 实际场景：30 份发票 PDF 逐份提取金额日期，汇总成报销表。
- 适合谁：经常和 PDF 打交道的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；处理本地 PDF 文件。
- 链接：[skills.sh](https://skills.sh/anthropics/skills/pdf) · [GitHub](https://github.com/anthropics/skills)

## 228. docx

- 来源：anthropics/skills · 分类：文档办公
- 累计安装：24.5万 · 本周新增：4,712 · 本周涨幅：-0.1% · GitHub Star：211,600
- 能干啥：Anthropic 官方 Word 技能：创建、读取、编辑 .docx 文档和 .dotx 模板，含目录、标题、页码等专业排版。用在涉及 Word 文档时。
- 痛点：Word 排版细节多，批量生成和修改全靠手工点。
- 为什么火：官方文件技能，正式文档场景的标配。
- 实际场景：按公司模板生成一份带目录和页码的项目报告。
- 适合谁：经常产出 Word 文档的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；处理本地 .docx 文件。
- 链接：[skills.sh](https://skills.sh/anthropics/skills/docx) · [GitHub](https://github.com/anthropics/skills)

## 229. computer-use

- 来源：stablyai/orca · 分类：编码工作流
- 累计安装：24.2万 · 本周新增：52 · 本周涨幅：+4.0% · GitHub Star：211,100
- 能干啥：通过 orca computer 驱动可见的本地应用窗口：无障碍树、点击、输入、菜单、对话框和截图，覆盖原生应用和外部浏览器。用在必须操作桌面 GUI 时。
- 痛点：有些桌面应用没有 API，只能像人一样点界面。
- 为什么火：Orca 的桌面操控能力，补齐自动化最后一块。
- 实际场景：打开本地财务软件，逐项填表并截图确认结果。
- 适合谁：要自动化桌面应用的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 Orca 环境与本地桌面权限。
- 链接：[skills.sh](https://skills.sh/stablyai/orca/computer-use) · [GitHub](https://github.com/stablyai/orca)

## 230. webapp-testing

- 来源：anthropics/skills · 分类：编码工作流
- 累计安装：24.2万 · 本周新增：5,981 · 本周涨幅：+3.0% · GitHub Star：211,600
- 能干啥：用 Playwright 与本地 Web 应用交互测试：验证前端功能、调试 UI 行为、截浏览器图、看浏览器日志。用在开发本地应用要自测时。
- 痛点：前端改完靠手动点点看，回归问题漏检是常态。
- 为什么火：Anthropic 官方测试工具包，本地应用自测正规化。
- 实际场景：改完结账页它自动走一遍下单流程并截图，控制台错误一并报出。
- 适合谁：开发 Web 应用的前端和全栈
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要本地应用与 Playwright 环境。
- 链接：[skills.sh](https://skills.sh/anthropics/skills/webapp-testing) · [GitHub](https://github.com/anthropics/skills)

## 231. deploy-to-vercel

- 来源：vercel-labs/agent-skills · 分类：编码工作流
- 累计安装：23.9万 · 本周新增：7,687 · 本周涨幅：-1.9% · GitHub Star：36,300
- 能干啥：把应用和网站部署到 Vercel：正式部署、预览部署、拿到链接。用在要把项目发上线时。
- 痛点：部署命令和项目关联配置记不全，每次上线都要查。
- 为什么火：Vercel 官方部署技能，上线一句话的事。
- 实际场景：功能做完部署预览环境，链接发给团队验收。
- 适合谁：用 Vercel 托管项目的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 Vercel 账号与项目权限。
- 链接：[skills.sh](https://skills.sh/vercel-labs/agent-skills/deploy-to-vercel) · [GitHub](https://github.com/vercel-labs/agent-skills)

## 232. remotion-elements

- 来源：remotion-dev/skills · 分类：视频 / 内容创作
- 累计安装：23.2万 · 本周新增：4.3万 · 本周涨幅：-9.9% · GitHub Star：10,200
- 能干啥：查找并导入别人分享的 Remotion 元素。用在想复用现成视频组件时。
- 痛点：每个元素都自己写，重复劳动多。
- 为什么火：社区元素复用，站在别人肩膀上出片。
- 实际场景：找一个现成的字幕条元素导入项目，改配色就能用。
- 适合谁：用 Remotion 做视频的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 Remotion 项目与网络。
- 链接：[skills.sh](https://skills.sh/remotion-dev/skills/remotion-elements) · [GitHub](https://github.com/remotion-dev/skills)

## 233. xlsx

- 来源：anthropics/skills · 分类：文档办公
- 累计安装：22.4万 · 本周新增：4,617 · 本周涨幅：+2.8% · GitHub Star：211,600
- 能干啥：Anthropic 官方电子表格技能：打开读取编辑修复 .xlsx/.xlsm/.xltx/.csv/.tsv，加列、公式、格式化、图表、清洗数据，及创建新表。用在表格是主要输入输出时。
- 痛点：表格数据脏、公式错、格式乱，手工清洗半天。
- 为什么火：官方文件技能，数据办公的刚需。
- 实际场景：把销售导出表清洗去重、补公式和图表，生成月报。
- 适合谁：天天和表格打交道的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；处理本地表格文件。
- 链接：[skills.sh](https://skills.sh/anthropics/skills/xlsx) · [GitHub](https://github.com/anthropics/skills)

## 234. content-strategy

- 来源：coreyhaines31/marketingskills · 分类：视频 / 内容创作
- 累计安装：21万 · 本周新增：5,834 · 本周涨幅：-2.3% · GitHub Star：68,300
- 能干啥：规划内容：选题簇、编辑日历、与客户和搜索挂钩的路线图，判断先做哪篇、为什么发了没客户。用在内容没规划时。
- 痛点：发内容全靠灵感，篇篇孤立，流量和客户都不来。
- 为什么火：它把内容做成有簇有日历的系统，营销包的规划件。
- 实际场景：给 B2B 产品排一季度选题簇，每篇对应一个客户问题。
- 适合谁：负责内容营销的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；纯策略规划。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/content-strategy) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 235. design-an-interface

- 来源：mattpocock/skills · 分类：设计 / 前端
- 累计安装：20.9万 · 本周新增：104 · 本周涨幅：+642.9% · GitHub Star：356,600
- 能干啥：用并行子 Agent 生成多个截然不同的模块接口设计，比较形状优劣。用在设计 API、探索接口选项时。
- 痛点：接口设计只有一个方案时，看不出取舍，定错了改起来贵。
- 为什么火：一次出多个激进方案对比，设计决策质量完全不同。
- 实际场景：给支付模块出三种接口形状，对比易用性和扩展性再定。
- 适合谁：做 API 和模块设计的开发者
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要宿主支持子 Agent 并行。
- 链接：[skills.sh](https://skills.sh/mattpocock/skills/design-an-interface) · [GitHub](https://github.com/mattpocock/skills)

## 236. marketing-psychology

- 来源：coreyhaines31/marketingskills · 分类：文档办公
- 累计安装：20.9万 · 本周新增：5,533 · 本周涨幅：-1.4% · GitHub Star：68,300
- 能干啥：把心理学用于营销：认知偏差、心智模型、锚定、社会证明、稀缺、损失厌恶、框架效应，并判断说服手法是否诚实。用在想理解买家行为时。
- 痛点：营销手法知其然不知其所以然，用过头还伤品牌。
- 为什么火：它连诚实边界都讲，营销心理学的正派用法。
- 实际场景：定价页用锚定效应前，先评估对目标用户是否成立且诚实。
- 适合谁：做营销和定价的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；纯策略分析。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/marketing-psychology) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 237. higgsfield-websites

- 来源：higgsfield-ai/skills · 分类：编码工作流
- 累计安装：19.8万 · 本周新增：1.2万 · 本周涨幅：+10.0% · GitHub Star：2,300
- 能干啥：用 Higgsfield 做带动态视觉的网站：第一眼就抓人的视频感网页。用在想让官网区别于普通模板站时。
- 痛点：官网长得像模板，访客三秒就走，记不住品牌
- 为什么火：Higgsfield 把建站也做成了技能：用它的 CLI 直接建、改、上线全栈网站和应用，页面天生带动态视觉；做影像的人顺手把官网也交给同一个工具，是它这套技能里跨界最远的一件。
- 适配工具：全平台通用：Claude Code、Codex、Cursor、Windsurf、Copilot、Gemini CLI、OpenCode 等都能装。
- 链接：[skills.sh](https://skills.sh/higgsfield-ai/skills/higgsfield-websites) · [GitHub](https://github.com/higgsfield-ai/skills)

## 238. ai-seo

- 来源：coreyhaines31/marketingskills · 分类：文档办公
- 累计安装：19.8万 · 本周新增：5,990 · 本周涨幅：-1.6% · GitHub Star：68,300
- 能干啥：让内容被 AI 回答引用和推荐：ChatGPT、Perplexity、AI Overviews 的引用机制，AEO/GEO、AI 可见性、llms.txt 是否值得。用在想在 AI 答案里出现时。
- 痛点：用户开始问 AI 而不是搜网页，品牌在 AI 答案里查无此人。
- 为什么火：AI 搜索是新战场，先入场的人吃红利。
- 实际场景：分析竞品为什么被 AI 引用，调整内容结构争取被推荐。
- 适合谁：负责品牌搜索可见性的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；分析需联网查 AI 回答表现。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/ai-seo) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 239. copy-editing

- 来源：coreyhaines31/marketingskills · 分类：文档办公
- 累计安装：19.1万 · 本周新增：5,203 · 本周涨幅：-0.7% · GitHub Star：68,300
- 能干啥：编辑、收紧、校对和刷新现有文案，不重写：删掉 AI 腔的标志句式和拖沓从句。用在文案有了但读着像 AI 写的时。
- 痛点：AI 文案有固定腔调，读者一眼识破，信任打折。
- 为什么火：专删 AI 痕迹的编辑技能，文案立刻像人写的。
- 实际场景：把落地页文案过一遍，删掉不是 X 而是 Y 的句式，收紧每段。
- 适合谁：手里有文案要打磨的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；纯文案编辑。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/copy-editing) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 240. programmatic-seo

- 来源：coreyhaines31/marketingskills · 分类：文档办公
- 累计安装：18.8万 · 本周新增：4,577 · 本周涨幅：-3.3% · GitHub Star：68,300
- 能干啥：用模板和数据规模化做 SEO 页面：地点页、集成页、对比页、目录页和 X for Y 页，每页要有真价值不单薄。用在要批量做落地页时。
- 痛点：批量页面容易被判单薄内容，做了几百页全不收录。
- 为什么火：它讲清规模化与质量的平衡，增长团队的利器。
- 实际场景：给每个城市做服务页，数据和内容各有真材实料。
- 适合谁：做规模化 SEO 的增长团队
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要站点与数据源。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/programmatic-seo) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 241. higgsfield-video-explainer

- 来源：higgsfield-ai/skills · 分类：视频 / 内容创作
- 累计安装：18.7万 · 本周新增：1.3万 · 本周涨幅：+10.0% · GitHub Star：2,300
- 能干啥：用 Higgsfield 做解说类视频：画面加解说的成片流程。用在做产品讲解、知识解说视频时。
- 痛点：解说视频要写稿、配音、配画面、剪辑，一条龙全靠人
- 为什么火：产品讲解、知识解说这类视频需求稳定，它把画面加解说的成片流程打包了；Higgsfield 的产品用户是它的第一批装机人群。
- 适配工具：全平台通用：Claude Code、Codex、Cursor、Windsurf、Copilot、Gemini CLI、OpenCode 等都能装。
- 链接：[skills.sh](https://skills.sh/higgsfield-ai/skills/higgsfield-video-explainer) · [GitHub](https://github.com/higgsfield-ai/skills)

## 242. marketing-ideas

- 来源：coreyhaines31/marketingskills · 分类：文档办公
- 累计安装：18.3万 · 本周新增：4,479 · 本周涨幅：-3.4% · GitHub Star：68,300
- 能干啥：为软件产品找营销点子和增长打法，139 个点子的库，适合时间和预算有限或常规渠道用尽时。用在不知道下一步试什么时。
- 痛点：增长卡住时脑子空白，常规渠道都试过了。
- 为什么火：139 个实战点子库，灵感枯竭时的弹药库。
- 实际场景：产品冷启动没预算，从库里挑三个低成本打法排进本月计划。
- 适合谁：做软件产品增长的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；纯策略参考。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/marketing-ideas) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 243. browser-fingerprint-audit

- 来源：liarjsdev/liarjs-skills · 分类：浏览器 / 自动化
- 累计安装：17.1万 · 本周新增：7,974 · 本周涨幅：-0.2% · GitHub Star：7
- 能干啥：用 liarjs CLI 审计浏览器指纹的内部矛盾：canvas、WebGL、WebGPU、音频、220 种字体、WebRTC 和时区探针，与 TLS/HTTP/ASN 视角对照打分。用在查指纹一致性时。
- 痛点：指纹各维度自相矛盾，网站一眼识破自动化或伪装。
- 为什么火：它把指纹矛盾量化打分，做反检测的人必备。
- 实际场景：审计自己的浏览器环境，它指出时区和 IP 地理不一致。
- 适合谁：研究浏览器指纹和反检测的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 liarjs CLI 环境。
- 链接：[skills.sh](https://skills.sh/liarjsdev/liarjs-skills/browser-fingerprint-audit) · [GitHub](https://github.com/liarjsdev/liarjs-skills)

## 244. animation-performance

- 来源：emilkowalski/skills · 分类：视频 / 内容创作
- 累计安装：17.1万 · 本周新增：1.7万 · 本周涨幅：+8.8% · GitHub Star：67,900
- 能干啥：让 Web 动画守住帧预算：只动合成层属性、繁忙时把动效移出主线程、定位掉帧原因。用在动画卡顿掉帧时。
- 痛点：动画一卡就显廉价，原因却藏在属性选择和主线程里。
- 为什么火：Emil 的性能纪律，动效流畅度的保障。
- 实际场景：列表动画掉帧，它定位到在动布局属性，换成变换后流畅。
- 适合谁：做 Web 动效的前端开发者
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；面向 Web 前端代码。
- 链接：[skills.sh](https://skills.sh/emilkowalski/skills/animation-performance) · [GitHub](https://github.com/emilkowalski/skills)

## 245. playwright-stealth-verify

- 来源：liarjsdev/liarjs-skills · 分类：浏览器 / 自动化
- 累计安装：17万 · 本周新增：7,971 · 本周涨幅：-0.2% · GitHub Star：7
- 能干啥：检查 Playwright、Puppeteer、Selenium 或 CDP 驱动的浏览器指纹是否自洽：webdriver 标记、HeadlessChrome 特征、worker 与主线程身份、WebGL 与 WebGPU 身份。用在自动化被网站识破时。
- 痛点：自动化浏览器特征明显，网站直接拦截，脚本白跑。
- 为什么火：它逐项核查指纹自洽，自动化稳定性的体检。
- 实际场景：爬虫被拦，它查出 webdriver 标记和 GPU 身份矛盾并给出修法。
- 适合谁：做浏览器自动化和数据采集的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 liarjs 库与浏览器页面。
- 链接：[skills.sh](https://skills.sh/liarjsdev/liarjs-skills/playwright-stealth-verify) · [GitHub](https://github.com/liarjsdev/liarjs-skills)

## 246. writing-guidelines

- 来源：vercel-labs/agent-skills · 分类：文档办公
- 累计安装：16.9万 · 本周新增：7,306 · 本周涨幅：-1.2% · GitHub Star：36,300
- 能干啥：按 Vercel 写作规范审查文档和散文：风格、语气和手册合规。用在文档要统一口径时。
- 痛点：团队文档风格各异，读者体验割裂。
- 为什么火：Vercel 官方写作规范，文档质量有标尺。
- 实际场景：审一遍产品文档，它指出语气不一致和术语漂移的段落。
- 适合谁：写产品文档的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；审查本地文档文本。
- 链接：[skills.sh](https://skills.sh/vercel-labs/agent-skills/writing-guidelines) · [GitHub](https://github.com/vercel-labs/agent-skills)

## 247. higgsfield-youtube-thumbnail

- 来源：higgsfield-ai/skills · 分类：视频 / 内容创作
- 累计安装：16.6万 · 本周新增：1.3万 · 本周涨幅：+9.9% · GitHub Star：2,300
- 能干啥：做视频封面图：按平台跑量的封面规律排版大字、主体和对比色，让人刷到时愿意点进来。用在 YouTube、B站、抖音发视频前做封面时。
- 痛点：视频做完了却卡在封面：不会设计、随便截一帧当封面，在推荐流里根本没人点
- 为什么火：封面决定点击率是视频行业的常识，它按跑量封面的规律排版大字和主体；做 YouTube 和 B 站的人，对封面工具的需求一直很硬。
- 适配工具：全平台通用：Claude Code、Codex、Cursor、Windsurf、Copilot、Gemini CLI、OpenCode 等都能装。
- 链接：[skills.sh](https://skills.sh/higgsfield-ai/skills/higgsfield-youtube-thumbnail) · [GitHub](https://github.com/higgsfield-ai/skills)

## 248. firebase-security-rules-auditor

- 来源：firebase/agent-skills · 分类：安全 / 记忆进化
- 累计安装：16.6万 · 本周新增：3,264 · 本周涨幅：-5.2% · GitHub Star：560
- 能干啥：审计 Firebase 安全规则（Firestore、Cloud Storage）：权限提升、角色绕过、创建与更新不一致、资源耗尽、类型安全、大小限制和所有权检查。用在规则上线前把关时。
- 痛点：安全规则写错一处，用户数据就可能被越权读写。
- 为什么火：专攻 Firebase 规则漏洞，红队视角的审计。
- 实际场景：上线前审计规则，它发现更新路径漏了所有权检查并给出修法。
- 适合谁：用 Firebase 的开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；审查本地规则文件。
- 链接：[skills.sh](https://skills.sh/firebase/agent-skills/firebase-security-rules-auditor) · [GitHub](https://github.com/firebase/agent-skills)

## 249. higgsfield-brandkit

- 来源：higgsfield-ai/skills · 分类：设计 / 前端
- 累计安装：16.5万 · 本周新增：1.3万 · 本周涨幅：+10.1% · GitHub Star：2,300
- 能干啥：用 Higgsfield 做品牌视觉包：统一风格的品牌素材成套生成。用在品牌要批量出视觉物料时。
- 痛点：品牌物料每次外包风格都飘，凑不成一套
- 为什么火：品牌物料要成套出、风格还得统一，它把这件事做成一键生成；Higgsfield 的技能集里，用它的主要是品牌和营销团队。
- 适配工具：全平台通用：Claude Code、Codex、Cursor、Windsurf、Copilot、Gemini CLI、OpenCode 等都能装。
- 链接：[skills.sh](https://skills.sh/higgsfield-ai/skills/higgsfield-brandkit) · [GitHub](https://github.com/higgsfield-ai/skills)

## 250. cold-email

- 来源：coreyhaines31/marketingskills · 分类：文档办公
- 累计安装：16.5万 · 本周新增：4,596 · 本周涨幅：-3.3% · GitHub Star：68,300
- 能干啥：写和跑 B2B 冷邮件外联：开场、联系理由、跟进、发送域名、送达率、LinkedIn 和节奏。用在冷邮件没人回复时。
- 痛点：冷邮件发出去石沉大海，还可能烧掉主域名信誉。
- 为什么火：它把送达率和话术一起管，B2B 获客的正规打法。
- 实际场景：给目标客户写三封跟进序列，用副域名发送并先验名单。
- 适合谁：做 B2B 外联获客的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；发送需自备邮箱与域名配置。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/cold-email) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 251. canvas-design

- 来源：anthropics/skills · 分类：设计 / 前端
- 累计安装：16万 · 本周新增：4,873 · 本周涨幅：+3.9% · GitHub Star：211,600
- 能干啥：用设计哲学创作 .png 和 .pdf 视觉艺术：海报、艺术作品和静态设计，坚持原创不抄在世艺术家。用在要做海报或视觉作品时。
- 痛点：想要有设计感的海报，模板站的图千篇一律还有版权风险。
- 为什么火：Anthropic 官方的视觉创作技能，原创有保障。
- 实际场景：给音乐会做一张海报，先定设计哲学再落成 PNG 和 PDF。
- 适合谁：需要海报和视觉作品的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；产出本地图片与 PDF 文件。
- 链接：[skills.sh](https://skills.sh/anthropics/skills/canvas-design) · [GitHub](https://github.com/anthropics/skills)

## 252. security-audit

- 来源：cloudflare/security-audit-skill · 分类：安全 / 记忆进化
- 累计安装：16万 · 本周新增：1.1万 · 本周涨幅：-10.7% · GitHub Star：90,000
- 能干啥：Cloudflare 出品的安全指导与漏洞审查：代码库、API、服务、CLI 工具、库和守护进程，含渗透测试和单次变更审查。用在做安全审计时。
- 痛点：安全问题藏在输入处理和权限里，上线前没人系统查过。
- 为什么火：Cloudflare 的安全视角，审查深度有口碑。
- 实际场景：给 API 做一轮审查，它指出两处注入风险和一处权限绕过。
- 适合谁：负责代码安全的团队
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；审查本地代码与变更。
- 链接：[skills.sh](https://skills.sh/cloudflare/security-audit-skill/security-audit) · [GitHub](https://github.com/cloudflare/security-audit-skill)

## 253. cloudflare-email-service

- 来源：cloudflare/skills · 分类：文档办公
- 累计安装：15.6万 · 本周新增：6,360 · 本周涨幅：+4.8% · GitHub Star：3,800
- 能干啥：实现和排查 Cloudflare Email Sending 与 Email Routing 集成及投递配置。用在用 Cloudflare 发收邮件时。
- 痛点：邮件投递配置繁琐，SPF DKIM 配错就进垃圾箱。
- 为什么火：Cloudflare 官方邮件技能，配置排查一条线。
- 实际场景：应用通知邮件进垃圾箱，它查出 DKIM 记录没对齐并修复。
- 适合谁：用 Cloudflare 邮件服务的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Cloudflare 账号与域名权限。
- 链接：[skills.sh](https://skills.sh/cloudflare/skills/cloudflare-email-service) · [GitHub](https://github.com/cloudflare/skills)

## 254. churn-prevention

- 来源：coreyhaines31/marketingskills · 分类：文档办公
- 累计安装：15.4万 · 本周新增：4,117 · 本周涨幅：-3.8% · GitHub Star：68,300
- 能干啥：降低客户流失：取消流程、退出问卷、挽留优惠、催缴和失败付款恢复，判断该不该给折扣或暂停。用在流失率上升时。
- 痛点：客户悄悄取消，原因不知道，挽留全靠临时降价。
- 为什么火：它把流失防治做成系统，订阅生意的命门。
- 实际场景：分析取消数据后重做取消流程，加入暂停选项挽回一批用户。
- 适合谁：做订阅制产品的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；纯策略与流程设计。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/churn-prevention) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 255. customer-research

- 来源：coreyhaines31/marketingskills · 分类：研究 / 信息抓取
- 累计安装：15.3万 · 本周新增：4,729 · 本周涨幅：-1.6% · GitHub Star：68,300
- 能干啥：做和综合客户研究：访谈、问卷、用户原话、画像、JTBD，挖掘 Reddit 和评论，判断结论是否站得住。用在想真正懂客户时。
- 痛点：客户反馈一堆，却提炼不出可信结论，产品决策靠猜。
- 为什么火：它强调结论的可信边界，研究不自欺。
- 实际场景：综合二十份访谈和评论数据，提炼出三个真实需求并标注证据强度。
- 适合谁：做产品和营销研究的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；分析你提供的研究材料。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/customer-research) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 256. hyperframes-media

- 来源：heygen-com/hyperframes · 分类：视频 / 内容创作
- 累计安装：14.2万 · 本周新增：0 · 本周涨幅：-100.0% · GitHub Star：113,200
- 能干啥：HyperFrames 合成的音频与媒体资产，由共享音频引擎产出：多供应商 TTS、背景音乐与音效，含本地生成路线。用在视频缺音频素材时。
- 痛点：配音音乐音效各找各的工具，风格和音量还对不齐。
- 为什么火：一个引擎管全部音频资产，和 HyperFrames 无缝配合。
- 实际场景：讲解片需要旁白加背景音乐，它一次生成并混好音量。
- 适合谁：做 HyperFrames 视频的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；部分生成走 HeyGen/ElevenLabs 需额度，也有本地路线。
- 链接：[skills.sh](https://skills.sh/heygen-com/hyperframes/hyperframes-media) · [GitHub](https://github.com/heygen-com/hyperframes)

## 257. extract-design-system

- 来源：arvindrk/extract-design-system · 分类：设计 / 前端
- 累计安装：13.4万 · 本周新增：390 · 本周涨幅：+24.2% · GitHub Star：424
- 能干啥：从公开网站提取设计原语，生成项目可用的令牌文件。用在想借鉴某站设计系统时。
- 痛点：喜欢某站的配色字体，却只能截图目测参数。
- 为什么火：把网站设计变成可用的令牌文件，借鉴效率翻倍。
- 实际场景：提取一个参考站的色彩和间距令牌，生成自己项目的起始文件。
- 适合谁：做界面设计和前端的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要联网访问目标网站。
- 链接：[skills.sh](https://skills.sh/arvindrk/extract-design-system/extract-design-system) · [GitHub](https://github.com/arvindrk/extract-design-system)

## 258. competitor-profiling

- 来源：coreyhaines31/marketingskills · 分类：研究 / 信息抓取
- 累计安装：13.1万 · 本周新增：4,557 · 本周涨幅：-2.8% · GitHub Star：68,300
- 能干啥：把竞品研究成带日期的档案：定位、定价、功能、评价、SEO，观察事实与推断分开。用在要摸清对手时。
- 痛点：竞品信息散落各处，结论和猜测混在一起，决策被误导。
- 为什么火：事实与推断分离的档案法，竞品研究的可信做法。
- 实际场景：给三个竞品建档案，定价和定位变化带日期可追溯。
- 适合谁：做产品和市场策略的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要联网查竞品公开信息。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/competitor-profiling) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 259. product-marketing

- 来源：coreyhaines31/marketingskills · 分类：文档办公
- 累计安装：12.6万 · 本周新增：5,094 · 本周涨幅：-2.6% · GitHub Star：68,300
- 能干啥：创建或更新产品营销上下文文档：产品、ICP、定位、竞品、客户语言和品牌语气。用在其他营销技能开工前先建地基时。
- 痛点：每个营销任务都要重新交代产品背景，口径还不一致。
- 为什么火：它是营销技能包的地基文件，先建它后面全受益。
- 实际场景：新产品先写好营销上下文，后续文案和 SEO 都引用同一份。
- 适合谁：负责产品营销的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；产出仓库里的上下文文档。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/product-marketing) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 260. design-doc-mermaid

- 来源：spillwavesolutions/design-doc-mermaid · 分类：设计 / 前端
- 累计安装：12.5万 · 本周新增：5,429 · 本周涨幅：-26.9% · GitHub Star：198
- 能干啥：从文本或源码创建 Mermaid 图：流程图、时序图、类图、ER 图、状态图、C4 和架构图，默认适配 GitHub Wiki。用在要画技术图时。
- 痛点：画架构图在绘图软件里拖半天，改一次重画一次。
- 为什么火：文本即图，可版本管理，工程师画图的最优解。
- 实际场景：把订单流程写成时序图，贴进 GitHub Wiki 直接渲染。
- 适合谁：写技术文档的工程师
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；产出 Mermaid 文本。
- 链接：[skills.sh](https://skills.sh/spillwavesolutions/design-doc-mermaid/design-doc-mermaid) · [GitHub](https://github.com/spillwavesolutions/design-doc-mermaid)

## 261. playwright-best-practices

- 来源：currents-dev/playwright-best-practices-skill · 分类：浏览器 / 自动化
- 累计安装：12.5万 · 本周新增：3,160 · 本周涨幅：-0.7% · GitHub Star：462
- 能干啥：Playwright 测试最佳实践：写测试、修 flaky 测试、调试失败、页面对象模型、CI 配置、性能、API mock、鉴权、a11y、文件上传下载、时间 mock、WebSocket 和地理定位。用在 E2E 测试不稳定时。
- 痛点：E2E 测试时好时坏，团队慢慢就不信任它了。
- 为什么火：它把 flaky 治理和最佳实践成套打包，测试团队刚需。
- 实际场景：修一个偶发失败的登录测试，它定位到等待策略问题并根治。
- 适合谁：写 Playwright 测试的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；面向 Playwright 项目。
- 链接：[skills.sh](https://skills.sh/currents-dev/playwright-best-practices-skill/playwright-best-practices) · [GitHub](https://github.com/currents-dev/playwright-best-practices-skill)

## 262. community-marketing

- 来源：coreyhaines31/marketingskills · 分类：文档办公
- 累计安装：12.3万 · 本周新增：4,200 · 本周涨幅：-2.9% · GitHub Star：68,300
- 能干啥：构建和运营在线社区：Discord、Slack、论坛、参与度、社区驱动增长和拥护者，判断社区值不值得做、放哪、为什么没人说话。用在想靠社区增长时。
- 痛点：社区建了没人说话，运营投入看不到回报。
- 为什么火：它先回答值不值得，再讲怎么运营，顺序对。
- 实际场景：评估要不要建 Discord 社区，给出冷启动和激活打法。
- 适合谁：做社区和开发者关系的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；纯策略规划。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/community-marketing) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 263. analytics

- 来源：coreyhaines31/marketingskills · 分类：研究 / 信息抓取
- 累计安装：12.2万 · 本周新增：4,598 · 本周涨幅：-3.4% · GitHub Star：68,300
- 能干啥：设置或审计数据分析：埋点计划、GA4、GTM、Mixpanel、PostHog、UTM，核对指标算法和事件命名。用在数据口径混乱时。
- 痛点：埋点各埋各的，指标算出来没人信，决策靠拍脑袋。
- 为什么火：它连比率指标的窗口算法都讲，数据可信度有保障。
- 实际场景：审计埋点计划，统一事件命名并修好转化率算法。
- 适合谁：负责产品数据的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要分析工具访问权限。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/analytics) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 264. ads

- 来源：coreyhaines31/marketingskills · 分类：文档办公
- 累计安装：12.1万 · 本周新增：4,702 · 本周涨幅：-2.5% · GitHub Star：68,300
- 能干啥：规划、运行和修复 Google、Meta、LinkedIn 付费广告：渠道预算分配、CPA 上升原因、活动去留判断，结论分事实假设和缺失数据。用在广告效果下滑时。
- 痛点：广告费在烧，CPA 涨了不知道是素材、受众还是落地页的问题。
- 为什么火：它强制区分事实与假设，广告决策不再靠感觉。
- 实际场景：CPA 一周涨三成，它拆解数据定位到受众疲劳并给出调整。
- 适合谁：负责付费投放的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要广告账户数据。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/ads) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 265. pricing

- 来源：coreyhaines31/marketingskills · 分类：文档办公
- 累计安装：12万 · 本周新增：5,268 · 本周涨幅：-0.3% · GitHub Star：68,300
- 能干啥：定价与包装：层级、价值指标、按席位还是按用量、免费增值与试用、支付意愿和定价页，含涨价与老客户迁移。用在不知道收多少钱时。
- 痛点：定价拍脑袋，收低了亏、收高了没人买，涨价更怕流失。
- 为什么火：它把定价做成有框架的决策，SaaS 团队必修课。
- 实际场景：给新产品定三档价格，价值指标选对后定价页一起改。
- 适合谁：负责产品定价的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；纯策略分析。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/pricing) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 266. launch

- 来源：coreyhaines31/marketingskills · 分类：文档办公
- 累计安装：11.5万 · 本周新增：4,497 · 本周涨幅：-4.3% · GitHub Star：68,300
- 能干啥：规划产品或功能发布：Product Hunt、内测与抢先体验、候补名单、发布 GTM、检查清单和更新日志。用在要上线造势时。
- 痛点：产品做完了发布却悄无声息，首发流量白白浪费。
- 为什么火：发布打法成套打包，上线周有章可循。
- 实际场景：给新产品排两周发布计划，候补名单到 PH 首发逐项落实。
- 适合谁：要发布产品的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；纯发布规划。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/launch) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 267. competitors

- 来源：coreyhaines31/marketingskills · 分类：研究 / 信息抓取
- 累计安装：11.3万 · 本周新增：4,290 · 本周涨幅：-2.8% · GitHub Star：68,300
- 能干啥：创建或审计对比与替代品页面：X vs Y、X 替代品、最佳替代品榜，判断公开页面能说什么。用在做竞品对比页抢搜索流量时。
- 痛点：对比页写不好既没流量又容易惹法务麻烦。
- 为什么火：它把页面格式和公平论断一起管，SEO 与合规兼得。
- 实际场景：做一页与竞品的对比，论断逐条核实可公开。
- 适合谁：做 SEO 和产品营销的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要竞品公开信息。
- 链接：[skills.sh](https://skills.sh/coreyhaines31/marketingskills/competitors) · [GitHub](https://github.com/coreyhaines31/marketingskills)

## 268. browser-act

- 来源：browser-act/skills · 分类：浏览器 / 自动化
- 累计安装：10.9万 · 本周新增：59 · 本周涨幅：-14.5% · GitHub Star：6,500
- 能干啥：BrowserAct 浏览器自动化 CLI：抓取查看提取渲染后内容、操作网页，必须先调用本技能而非直接跑命令。用在点名 BrowserAct 或要抓动态页面时。
- 痛点：动态页面抓不到内容，直接跑 CLI 又容易用错姿势。
- 为什么火：它把 BrowserAct 的正确用法封装好，抓渲染页面的人省心。
- 实际场景：抓一个需要登录的后台页面数据，按技能流程操作并提取成表。
- 适合谁：用 BrowserAct 做网页自动化的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 BrowserAct CLI 环境。
- 链接：[skills.sh](https://skills.sh/browser-act/skills/browser-act) · [GitHub](https://github.com/browser-act/skills)

## 269. firecrawl

- 来源：firecrawl/cli · 分类：浏览器 / 自动化
- 累计安装：10.7万 · 本周新增：364 · 本周涨幅：+3.7% · GitHub Star：720
- 能干啥：通过 Firecrawl CLI 做一切实时网页任务：搜索、读取提取页面、收集来源、发现站点 URL、批量提取、下载站点、变更提醒、需点击登录的页面。用在要上网找资料时。
- 痛点：网页抓取要处理渲染、反爬和格式清洗，自己写爬虫维护成本高。
- 为什么火：Firecrawl 是抓取领域的名牌，一个 CLI 包办搜索到提取。
- 实际场景：调研竞品定价，它搜索并提取五家页面，整理成对比表。
- 适合谁：做网络调研和数据采集的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 Firecrawl CLI 与 API 额度。
- 链接：[skills.sh](https://skills.sh/firecrawl/cli/firecrawl) · [GitHub](https://github.com/firecrawl/cli)

## 270. frontend-ui-engineering

- 来源：addyosmani/agent-skills · 分类：设计 / 前端
- 累计安装：10.4万 · 本周新增：4,308 · 本周涨幅：-5.1% · GitHub Star：126,600
- 能干啥：构建生产级、可访问、响应式的用户界面：组件、布局、WCAG 无障碍、状态管理，让产出不像 AI 生成的。用在做正式产品界面时。
- 痛点：AI 做的界面能看不能用，无障碍和响应式全是窟窿。
- 为什么火：Addy Osmani 的前端工程标准，生产级界面的参考答案。
- 实际场景：重做设置页，键盘导航、焦点状态和移动端布局一次达标。
- 适合谁：做生产级前端的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；面向主流前端栈。
- 链接：[skills.sh](https://skills.sh/addyosmani/agent-skills/frontend-ui-engineering) · [GitHub](https://github.com/addyosmani/agent-skills)

## 271. browser-use

- 来源：browser-use/browser-use · 分类：浏览器 / 自动化
- 累计安装：10.2万 · 本周新增：365 · 本周涨幅：-11.4% · GitHub Star：124,300
- 能干啥：通过 CDP 直接控制浏览器做网页交互：自动化、抓取、测试、截图和站点操作，也覆盖云端托管浏览器，支持 browser-use Python 库、Playwright、Puppeteer 等 CDP 客户端。用在要程序化操作网页时。
- 痛点：网页操作靠手工点，自动化脚本又容易因页面变化失效。
- 为什么火：CDP 直连加云浏览器选项，浏览器自动化的主流选择之一。
- 实际场景：登录后台批量导出报表，它驱动浏览器完成操作并截图留证。
- 适合谁：做浏览器自动化和抓取的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要本地浏览器或云浏览器服务。
- 链接：[skills.sh](https://skills.sh/browser-use/browser-use/browser-use) · [GitHub](https://github.com/browser-use/browser-use)

## 272. api-and-interface-design

- 来源：addyosmani/agent-skills · 分类：设计 / 前端
- 累计安装：9.8万 · 本周新增：4,064 · 本周涨幅：-6.7% · GitHub Star：126,600
- 能干啥：指导稳定的 API 与接口设计：REST/GraphQL 端点、模块间类型契约、前后端边界。用在设计公开接口时。
- 痛点：接口随手定，改一次前后端一起返工，版本管理一团乱。
- 为什么火：Addy Osmani 的接口设计原则，契约先行少返工。
- 实际场景：设计订单 API 时先定契约和错误格式，前后端并行开发。
- 适合谁：设计 API 和模块边界的开发者
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；纯设计指导。
- 链接：[skills.sh](https://skills.sh/addyosmani/agent-skills/api-and-interface-design) · [GitHub](https://github.com/addyosmani/agent-skills)

## 273. security-and-hardening

- 来源：addyosmani/agent-skills · 分类：安全 / 记忆进化
- 累计安装：9.7万 · 本周新增：4,605 · 本周涨幅：-4.7% · GitHub Star：126,600
- 能干啥：把代码加固防漏洞：审计输入处理、鉴权、数据存储和外部集成，对照 OWASP Top Ten 检查登录流程。用在处理不可信数据时。
- 痛点：输入没校验、鉴权有绕过，上线后就是事故。
- 为什么火：OWASP 对照加固，安全基本功一次补齐。
- 实际场景：上线前审登录流程，它指出一处会话固定风险并给出修法。
- 适合谁：写处理用户输入功能的开发者
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；审查本地代码。
- 链接：[skills.sh](https://skills.sh/addyosmani/agent-skills/security-and-hardening) · [GitHub](https://github.com/addyosmani/agent-skills)

## 274. browser-testing-with-devtools

- 来源：addyosmani/agent-skills · 分类：浏览器 / 自动化
- 累计安装：9万 · 本周新增：3,715 · 本周涨幅：-8.6% · GitHub Star：126,600
- 能干啥：用 Chrome DevTools MCP 在真实浏览器里测试：查 DOM、控制台错误、网络请求、性能分析和视觉验证。用在调试浏览器里的问题时。
- 痛点：页面问题靠猜，控制台和网络面板的信息 Agent 看不到。
- 为什么火：它让 Agent 直接用 DevTools 数据说话，调试效率翻倍。
- 实际场景：页面白屏，它查控制台定位到资源 404 并确认修复。
- 适合谁：调试 Web 应用的前端开发者
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 Chrome DevTools MCP 配置。
- 链接：[skills.sh](https://skills.sh/addyosmani/agent-skills/browser-testing-with-devtools) · [GitHub](https://github.com/addyosmani/agent-skills)

## 275. interview-me

- 来源：addyosmani/agent-skills · 分类：研究 / 信息抓取
- 累计安装：9万 · 本周新增：3,877 · 本周涨幅：-7.9% · GitHub Star：126,600
- 能干啥：通过一问一答的访谈挖出用户真正想要的，而非他们以为想要的，直到约 95% 确信真实意图。用在需求含糊、只说做个 X 时。
- 痛点：需求一句话，做完才发现不是想要的，返工最贵。
- 为什么火：它把需求访谈做成纪律，含糊需求的克星。
- 实际场景：用户说做个报表工具，它逐问用途、受众和频率，需求立刻具体。
- 适合谁：经常接到含糊需求的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；纯对话访谈。
- 链接：[skills.sh](https://skills.sh/addyosmani/agent-skills/interview-me) · [GitHub](https://github.com/addyosmani/agent-skills)

## 276. ci-cd-and-automation

- 来源：addyosmani/agent-skills · 分类：浏览器 / 自动化
- 累计安装：9万 · 本周新增：3,710 · 本周涨幅：-8.8% · GitHub Star：126,600
- 能干啥：自动化 CI/CD 流水线设置：构建部署流水线、质量门禁、测试运行器和部署策略。用在搭或改流水线时。
- 痛点：流水线手工维护，质量门禁形同虚设，部署靠人盯。
- 为什么火：Addy Osmani 的流水线实践，工程效能地基。
- 实际场景：给项目搭 CI，测试、类型检查和预览部署自动跑。
- 适合谁：维护构建部署流水线的团队
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 CI 平台配置权限。
- 链接：[skills.sh](https://skills.sh/addyosmani/agent-skills/ci-cd-and-automation) · [GitHub](https://github.com/addyosmani/agent-skills)

## 277. firecrawl-search

- 来源：firecrawl/cli · 分类：浏览器 / 自动化
- 累计安装：8.7万 · 本周新增：223 · 本周涨幅：+8.3% · GitHub Star：720
- 能干啥：用 Firecrawl 搜索网络来源，返回与查询相关的页面摘录和可选全文，也能发现工作流、数据 API 和索引。用在做网络研究找结构化记录时。
- 痛点：普通搜索结果噪音多，摘录和全文还要自己再抓。
- 为什么火：搜索加摘录一步到位，研究效率高。
- 实际场景：查某行业的市场数据，它返回相关页面摘录并标注来源。
- 适合谁：做网络研究的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 Firecrawl API 额度。
- 链接：[skills.sh](https://skills.sh/firecrawl/cli/firecrawl-search) · [GitHub](https://github.com/firecrawl/cli)

## 278. firecrawl-scrape

- 来源：firecrawl/cli · 分类：浏览器 / 自动化
- 累计安装：8.6万 · 本周新增：220 · 本周涨幅：+10.6% · GitHub Star：720
- 能干啥：读取已知网页，或执行已发现的工作流与数据服务能力，拿到页面内容或结构化结果。用在 URL 已确定要抓内容时。
- 痛点：已知页面抓下来全是导航和广告，正文淹没其中。
- 为什么火：它把页面清洗成可用内容，单页抓取的正规军。
- 实际场景：把一篇长文抓成干净 Markdown 存进笔记库。
- 适合谁：要提取单页内容的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Firecrawl API 额度，按单页抓取计费。
- 链接：[skills.sh](https://skills.sh/firecrawl/cli/firecrawl-scrape) · [GitHub](https://github.com/firecrawl/cli)

## 279. learn-taste

- 来源：emilkowalski/skills · 分类：设计 / 前端
- 累计安装：8.6万 · 本周新增：1.6万 · 本周涨幅：+8.5% · GitHub Star：67,900
- 能干啥：把一次会话里的设计修正变成规则，连同理由写进 DESIGN.md、项目技能或 lint 检查。用在设计反馈总要重复说时。
- 痛点：同样的设计修正每次都要重说，Agent 记不住你的品味。
- 为什么火：它把品味沉淀成规则，越用越懂你。
- 实际场景：你纠正了三次间距问题，它把规则写进 DESIGN.md 以后自动遵守。
- 适合谁：想让 Agent 记住设计偏好的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；产出本地规则文件。
- 链接：[skills.sh](https://skills.sh/emilkowalski/skills/learn-taste) · [GitHub](https://github.com/emilkowalski/skills)

## 280. add-analytics-instrumentation

- 来源：amplitude/mcp-marketplace · 分类：研究 / 信息抓取
- 累计安装：8.5万 · 本周新增：5,270 · 本周涨幅：-27.5% · GitHub Star：51
- 能干啥：为 PR、分支、文件或功能做端到端埋点：读代码、发现该追踪的事件、产出具体埋点计划。用在功能上线要加数据追踪时。
- 痛点：功能上线了没埋点，效果如何全靠猜，补埋点又要发版。
- 为什么火：它读代码给埋点计划，Amplitude 官方工作流。
- 实际场景：给结账功能加埋点，它列出关键事件和属性并给出实现位置。
- 适合谁：负责产品数据埋点的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；分析本地代码，落地需分析平台。
- 链接：[skills.sh](https://skills.sh/amplitude/mcp-marketplace/add-analytics-instrumentation) · [GitHub](https://github.com/amplitude/mcp-marketplace)

## 281. browser-act-skill-forge

- 来源：browser-act/skills · 分类：浏览器 / 自动化
- 累计安装：8.5万 · 本周新增：18 · 本周涨幅：+28.6% · GitHub Star：6,500
- 能干啥：从网站探索锻造可复用的 Skill 包（SKILL.md 加脚本），以后不用重新探索；也能摸清站点内部 API 或复刻已有抓取产品。用在想把某网站操作沉淀成技能时。
- 痛点：每次操作同一网站都要重新摸索页面结构，经验留不住。
- 为什么火：探索一次锻造成技能，复用价值极高。
- 实际场景：探索一个数据站点后锻造成技能，下次一句话抓最新数据。
- 适合谁：想沉淀网站自动化的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 BrowserAct 环境，产出本地技能包。
- 链接：[skills.sh](https://skills.sh/browser-act/skills/browser-act-skill-forge) · [GitHub](https://github.com/browser-act/skills)

## 282. polish

- 来源：pbakaus/impeccable · 分类：设计 / 前端
- 累计安装：8.5万 · 本周新增：0 · 本周涨幅：-100.0% · GitHub Star：130,600
- 能干啥：上线前最后一遍质量打磨：对齐、间距、一致性和微细节。用在界面看着有点不对劲、要从好到极好时。
- 痛点：界面大体没问题，细节处处差一口气，自己又挑不出来。
- 为什么火：Impeccable 家族的收尾件，发布前扫一遍很安心。
- 实际场景：发布前打磨落地页，间距和对齐逐项修正，观感立刻整齐。
- 适合谁：界面要上线的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；面向前端代码。
- 链接：[skills.sh](https://skills.sh/pbakaus/impeccable/polish) · [GitHub](https://github.com/pbakaus/impeccable)

## 283. json-canvas

- 来源：obsidianmd/obsidian-skills · 分类：设计 / 前端
- 累计安装：8.5万 · 本周新增：1,625 · 本周涨幅：+54.0% · GitHub Star：59,800
- 能干啥：创建和编辑 JSON Canvas 文件：节点、边、分组和连接，用在 Obsidian Canvas、思维导图和流程图时。
- 痛点：Canvas 文件格式细节多，手写容易写坏。
- 为什么火：Obsidian 官方技能，画布文件操作正规化。
- 实际场景：把读书笔记整理成 Canvas 思维导图，节点分组一目了然。
- 适合谁：用 Obsidian Canvas 的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；处理本地 .canvas 文件。
- 链接：[skills.sh](https://skills.sh/obsidianmd/obsidian-skills/json-canvas) · [GitHub](https://github.com/obsidianmd/obsidian-skills)

## 284. firecrawl-agent

- 来源：firecrawl/cli · 分类：浏览器 / 自动化
- 累计安装：8.3万 · 本周新增：185 · 本周涨幅：+10.1% · GitHub Star：720
- 能干啥：自主导航网站并跨页提取结构化数据，用在任务需要导航、或没有现成工作流覆盖时。
- 痛点：数据散在多层页面里，单页抓取够不着，手工翻页太慢。
- 为什么火：它能自己逛站找数据，复杂采集的兜底方案。
- 实际场景：采集一个目录站的全部商家信息，它逐页导航提取成表。
- 适合谁：做复杂网页数据采集的人
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 Firecrawl API 额度。
- 链接：[skills.sh](https://skills.sh/firecrawl/cli/firecrawl-agent) · [GitHub](https://github.com/firecrawl/cli)

## 285. critique

- 来源：pbakaus/impeccable · 分类：设计 / 前端
- 累计安装：8.3万 · 本周新增：0 · 本周涨幅：-100.0% · GitHub Star：130,600
- 能干啥：从 UX 角度评估设计：视觉层级、信息架构、情感共鸣、认知负荷，含量化评分、画像测试和反模式检测。用在想听真话的设计评审时。
- 痛点：设计评审全是主观感受，改不改、改哪没有依据。
- 为什么火：量化评分加反模式检测，评审结论可执行。
- 实际场景：评审注册流程，它给出评分和三处认知负荷过高的问题。
- 适合谁：做产品设计评审的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；评估界面代码或截图。
- 链接：[skills.sh](https://skills.sh/pbakaus/impeccable/critique) · [GitHub](https://github.com/pbakaus/impeccable)

## 286. firecrawl-crawl

- 来源：firecrawl/cli · 分类：浏览器 / 自动化
- 累计安装：8.3万 · 本周新增：199 · 本周涨幅：+10.6% · GitHub Star：720
- 能干啥：批量提取一个站点或板块的许多页面，如抓整个文档区或跨页内容。用在要整站内容时。
- 痛点：整站内容逐页抓太慢，自己写爬虫又要处理限速和去重。
- 为什么火：批量爬取开箱即用，文档搬运的利器。
- 实际场景：把竞品帮助中心全部文章抓下来做内容分析。
- 适合谁：要批量获取站点内容的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；需要 Firecrawl API 额度。
- 链接：[skills.sh](https://skills.sh/firecrawl/cli/firecrawl-crawl) · [GitHub](https://github.com/firecrawl/cli)

## 287. firecrawl-map

- 来源：firecrawl/cli · 分类：浏览器 / 自动化
- 累计安装：8.2万 · 本周新增：196 · 本周涨幅：+12.6% · GitHub Star：720
- 能干啥：发现并列出站点的 URL，支持搜索过滤。用在找站点结构或某个页面地址时。
- 痛点：不知道目标页面在哪，站内搜索又不好用。
- 为什么火：先摸清站点地图再抓取，少走弯路。
- 实际场景：找某产品全部定价相关页面，它列出匹配的 URL 清单。
- 适合谁：做站点调研的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要 Firecrawl API 额度，按站点地图查询计费。
- 链接：[skills.sh](https://skills.sh/firecrawl/cli/firecrawl-map) · [GitHub](https://github.com/firecrawl/cli)

## 288. firecrawl-download

- 来源：firecrawl/cli · 分类：浏览器 / 自动化
- 累计安装：8.2万 · 本周新增：182 · 本周涨幅：+10.3% · GitHub Star：720
- 能干啥：把站点或板块保存为本地文件，含 Markdown 和截图。用在要离线文档或本地参考副本时。
- 痛点：在线文档断网就看不了，存档还要逐页另存。
- 为什么火：整站下载成本地文件，离线参考和存档都方便。
- 实际场景：把框架文档下载到本地，飞机上也能查。
- 适合谁：需要离线站点副本的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Firecrawl API 额度，文件存本地。
- 链接：[skills.sh](https://skills.sh/firecrawl/cli/firecrawl-download) · [GitHub](https://github.com/firecrawl/cli)

## 289. tailwind-design-system

- 来源：wshobson/agents · 分类：设计 / 前端
- 累计安装：8.1万 · 本周新增：1,367 · 本周涨幅：+5.9% · GitHub Star：44,100
- 能干啥：用 Tailwind CSS v4 构建可扩展设计系统：设计令牌、组件库和响应式模式。用在建组件库或标准化 UI 模式时。
- 痛点：Tailwind 类名满天飞，没有令牌体系，风格越写越散。
- 为什么火：它把 Tailwind 用出设计系统的秩序感。
- 实际场景：给产品建令牌和基础组件，新页面拼装即可风格统一。
- 适合谁：用 Tailwind 的前端团队
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；面向 Tailwind v4 项目。
- 链接：[skills.sh](https://skills.sh/wshobson/agents/tailwind-design-system) · [GitHub](https://github.com/wshobson/agents)

## 290. design-system

- 来源：nextlevelbuilder/ui-ux-pro-max-skill · 分类：设计 / 前端
- 累计安装：8万 · 本周新增：4,474 · 本周涨幅：+13.6% · GitHub Star：170,000
- 能干啥：令牌架构、组件规格和幻灯片生成：三层令牌、CSS 变量、间距字体阶梯、组件规格和战略演示。用在建设计系统时。
- 痛点：设计令牌没有层级，改一个颜色要改几十处。
- 为什么火：UI/UX Pro Max 家族的系统件，令牌架构讲得透。
- 实际场景：建三层令牌体系，品牌色一改全站跟随。
- 适合谁：负责设计系统的人
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；产出令牌与规格文件。
- 链接：[skills.sh](https://skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/design-system) · [GitHub](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)

## 291. design

- 来源：nextlevelbuilder/ui-ux-pro-max-skill · 分类：设计 / 前端
- 累计安装：7.6万 · 本周新增：4,232 · 本周涨幅：+12.5% · GitHub Star：170,000
- 能干啥：综合设计技能：品牌识别、设计令牌、UI 样式、Logo 生成（55 种风格）、企业识别全套、HTML 演示、横幅、图标和社媒图。用在设计需求五花八门时。
- 痛点：设计活儿太碎，每个需求都要找不同工具。
- 为什么火：一件包办大半设计需求，独立创作者的瑞士军刀。
- 实际场景：新品牌要 Logo、横幅和演示模板，它一站式产出。
- 适合谁：需要综合设计产出的人
- 适配工具：Claude Code、Codex、Cursor 等支持 Agent Skills 的工具都能装；部分生成需外部模型额度。
- 链接：[skills.sh](https://skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/design) · [GitHub](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)

## 292. last30days-skill

- 来源：mvanhorn/last30days-skill · 分类：研究 / 信息抓取
- 累计安装：7.3万 · 本周新增：4,402 · 本周涨幅：+13.2% · GitHub Star：0
- 能干啥：把近 30 天 Reddit、X、YouTube、Hacker News 上关于一个话题的讨论汇总成简报。用在做选题或买大件前看真实口碑时。
- 痛点：真实口碑散在各平台，刷几小时看到的还多半是旧帖和营销。
- 为什么火：跨平台近况汇总独一份，做选题和选购的人都用得上。
- 实际场景：买笔记本前查近 30 天讨论，风扇噪音和批次问题一次看清。
- 适合谁：做选题、选品和竞品分析的人
- 适配工具：装法是通用的 SKILL.md 文件夹，各主流 Agent 通用；需要联网查各平台公开讨论。
- 链接：[skills.sh](https://skills.sh/mvanhorn/last30days-skill/last30days-skill) · [GitHub](https://github.com/mvanhorn/last30days-skill)

## 293. firecrawl-interact

- 来源：firecrawl/cli · 分类：浏览器 / 自动化
- 累计安装：6.7万 · 本周新增：187 · 本周涨幅：+12.7% · GitHub Star：720
- 能干啥：在已抓取页面上驱动真实浏览器：点击、填表单、登录、翻页、无限滚动。用在内容需要交互才出现或抓取不完整时。
- 痛点：内容藏在点击和登录后面，静态抓取只能拿到空壳。
- 为什么火：抓取加交互合一，动态页面也能拿全。
- 实际场景：抓一个需要翻页加载的列表，它滚动加载到底再提取。
- 适合谁：抓动态交互页面的人
- 适配工具：不绑单一 Agent，Claude Code、Codex、Gemini CLI 等均可装；需要 Firecrawl API 额度，交互会话单独计费。
- 链接：[skills.sh](https://skills.sh/firecrawl/cli/firecrawl-interact) · [GitHub](https://github.com/firecrawl/cli)

## 294. firecrawl-build-scrape

- 来源：firecrawl/skills · 分类：浏览器 / 自动化
- 累计安装：6.5万 · 本周新增：454 · 本周涨幅：+20.4% · GitHub Star：211
- 能干啥：把 Firecrawl 的 /scrape 集成进产品代码做单页提取：已有 URL 时拿 Markdown、HTML、链接、截图和元数据。用在应用内要抓单页时。
- 痛点：产品里要抓网页，自己写抓取层维护成本高。
- 为什么火：官方集成指南，单页提取快速落地。
- 实际场景：给书签应用加链接预览，抓标题摘要和封面图。
- 适合谁：在产品里集成网页抓取的开发者
- 适配工具：同一份技能文件可放进各家 Agent 的技能目录；需要 Firecrawl API 密钥。
- 链接：[skills.sh](https://skills.sh/firecrawl/skills/firecrawl-build-scrape) · [GitHub](https://github.com/firecrawl/skills)

## 295. firecrawl-build-search

- 来源：firecrawl/skills · 分类：浏览器 / 自动化
- 累计安装：6.5万 · 本周新增：453 · 本周涨幅：+20.5% · GitHub Star：211
- 能干啥：把 Firecrawl 的 /search 集成进产品代码和 Agent 工作流：应用先有查询、需要发现再提取时。用在产品内要做网络搜索时。
- 痛点：产品里要联网搜索，自己接搜索 API 又要处理结果清洗。
- 为什么火：官方集成指南，搜索能力快速进产品。
- 实际场景：给研究助手加网络搜索，先发现来源再提取全文。
- 适合谁：在产品里集成搜索的开发者
- 适配工具：走 Agent Skills 通用格式，装进你用的 Agent 即可；需要 Firecrawl API 密钥。
- 链接：[skills.sh](https://skills.sh/firecrawl/skills/firecrawl-build-search) · [GitHub](https://github.com/firecrawl/skills)
