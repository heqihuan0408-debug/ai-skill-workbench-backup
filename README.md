# AI Skill 工作台（备份）

这是「AI Skill 工作台」的公开备份仓库，2026-12-25 备份。就算原账号出问题，
这里的源码和数据也能把工作台完整拿回来。

- 仓库：https://github.com/heqihuan0408-debug/ai-skill-workbench-backup
- 数据快照：2026 年 12 月 6 日 08:19（北京时间），共 295 个 Agent Skill
- 七个栏目：社媒专区 / 国内专区 / 本周趋势 / 场景实战 / 全部 Skill /
  工具适配图 / 总安装榜

## 数据在哪

- `data/skills.json`：295 个 Skill 的完整数据（名称、来源、分类、累计安装、
  本周新增、本周涨幅、GitHub Star、能干啥、痛点、为什么火、实际场景、
  适合谁、适配工具、skills.sh 与 GitHub 链接），不用跑代码也能直接用。
- `data/skills.md`：同一份数据的可读版，打开就能翻。
- `server/src/catalog.ts`：页面实际用的同一份数据（TypeScript 版）。
- `client/src/content.ts`：社媒专区、国内专区、场景实战、工具适配图的
  编辑内容（卡片文案、平台/环节组合、国内 31 条及原文链接）。
- `DATA-PLAN.md`：数据来源与口径说明（录屏复刻范围、skills.sh 抓取方式、
  国内专区原文链接的来历）。

## 源码结构

- `client/src/App.tsx`：页面主体（七栏目、搜索/排序/分类筛选、详情抽屉）。
- `client/src/theme.css`：主题与字号（米白底、深绿、金色点缀，衬线标题）。
- `client/src/Widget.tsx`、`client/src/widget-kit/`：桌面小组件视图。
- `server/src/actions.ts`：数据接口（`getState` 返回 295 条快照）。
- `server/src/schema.ts`、`drizzle/`：数据库结构（旧版收藏/需求表，
  现页面不依赖其中的数据）。
- `space.json`：Muse Space 元信息。

## 怎么恢复

1. 在 Muse 里新建一个 TypeScript Space，把本仓库的 `client/`、`server/`、
   `drizzle/` 和根目录配置文件放回去，即可重新构建出同一页面。
   `@hatch/space-sdk`（0.21.1）由 Muse 运行时提供；`lucide-react` 在备份里
   写的是公开版本号 0.545.0。
2. 不用 Muse 时，直接用 `data/skills.json` / `data/skills.md` 里的数据，
   任何工具都能读。

## 备份时做了什么处理

- 这是公开仓库，所以备份副本清理了只对本机有意义的本地路径：
  `DATA-PLAN.md` 里的录屏文件路径改为文字说明，`package.json` 里的本地
  依赖路径改为版本号，`space.json` 的描述改为工作台本身的说明。
  页面内容和 295 条数据未做任何改动。
- 未包含：`app.db`（页面数据都在源码里，数据库无必需内容）、图标图片、
  构建产物和审计截图（二进制文件，且可由源码重新生成）、`bun.lock`
  （含本机路径，依赖版本已写在 `package.json` 里）。
- 数据口径：安装量与周趋势来自 skills.sh，Star 来自 GitHub，
  录屏可见条目以录屏数字为准；快照之后的变化不会自动同步到这里。
