import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import { X } from "lucide-react";
import { api, type ApiResponse } from "./api";
import {
  SOCIAL_CARDS, PLATFORMS, STAGES, PIPELINE, CONFUSABLE,
  DOMESTIC, DOMESTIC_INTRO, DOMESTIC_SOURCES, SCENES, TOOLS, type SocialCard, type DomesticCard,
} from "./content";

type Skill = ApiResponse<typeof api, "getState">["skills"][number];

const SECTIONS = [
  { id: "social", label: "社媒专区" },
  { id: "domestic", label: "国内专区" },
  { id: "trend", label: "本周趋势" },
  { id: "scenes", label: "场景实战" },
  { id: "all", label: "全部 Skill" },
  { id: "tools", label: "工具适配图" },
  { id: "top", label: "总安装榜" },
];
const CATEGORIES = ["编码工作流", "设计 / 前端", "浏览器 / 自动化", "视频 / 内容创作", "文档办公", "研究 / 信息抓取", "安全 / 记忆进化"];
const TREND_ORDER = ["ui-ux-pro-max", "higgsfield-brandkit", "higgsfield-websites", "higgsfield-video-explainer", "higgsfield-soul-id", "higgsfield-marketplace-cards", "higgsfield-youtube-thumbnail", "figma"];

function fmtW(w: number): string {
  if (w >= 100) return `${Math.round(w)}万`;
  if (w >= 10) return `${(Math.round(w * 10) / 10).toString().replace(/\.0$/, "")}万`;
  if (w >= 1) return `${(Math.round(w * 10) / 10).toString().replace(/\.0$/, "")}万`;
  return `${Math.round(w * 10000).toLocaleString("zh-CN")}`;
}
function fmtWeekly(w: number): string {
  if (w >= 1) return `${(Math.round(w * 10) / 10).toString().replace(/\.0$/, "")}万`;
  return `${Math.round(w * 10000).toLocaleString("zh-CN")}`;
}
function Growth({ g }: { g: number }) {
  const up = g >= 0;
  return (
    <span className="font-semibold whitespace-nowrap" style={{ color: up ? "var(--red)" : "var(--dim)" }}>
      {up ? "▲" : "▼"} {Math.abs(g).toFixed(1)}%
    </span>
  );
}
function Sparkline({ series }: { series: number[] }) {
  if (series.length < 2) return null;
  const max = Math.max(...series), min = Math.min(...series), span = max - min || 1;
  const pts = series.map((v, i) => `${(i / (series.length - 1)) * 96},${22 - ((v - min) / span) * 18}`).join(" ");
  return (
    <svg viewBox="0 0 96 24" className="w-24 h-6 shrink-0" role="img" aria-label="周安装趋势小图">
      <polyline points={pts} fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
function Pill({ active, onClick, children, label, small }: { active: boolean; onClick: () => void; children: React.ReactNode; label?: string; small?: boolean }) {
  return (
    <button type="button" aria-label={label} aria-pressed={active} onClick={onClick}
      className="rounded-full px-3.5 py-1.5 text-sm font-medium shrink-0"
      style={active
        ? { background: "var(--accent)", color: "var(--on-accent)" }
        : { background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)" }}>
      {children}
    </button>
  );
}
function SocialCardView({ card }: { card: SocialCard }) {
  return (
    <article className="rounded-2xl p-4 sm:p-5 skill-card" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
      <h4 className="text-lg font-bold break-words leading-snug">{card.name} <span className="text-sm font-normal" style={{ color: "var(--dim)" }}>{card.sub}</span></h4>
      {card.meta && <p className="text-sm mt-1" style={{ color: "var(--dim)" }}>{card.meta}</p>}
      <Field label="能干啥" text={card.can} />
      <Field label="用在哪" text={card.where} />
      <Field label="解决的痛点" text={card.pain} />
      <Field label="为什么火" text={card.why} />
      <div className="flex flex-wrap gap-2 mt-4">
        <span className="rounded-full px-3 py-1 text-sm" style={{ background: "var(--chip)" }}>费用：{card.fee}</span>
        <span className="rounded-full px-3 py-1 text-sm" style={{ background: "var(--chip)" }}>上手：{card.level}</span>
      </div>
      {card.warns?.map((w) => (
        <p key={w} className="rounded-xl px-3 py-2 text-sm mt-2" style={{ background: "var(--warn-bg)" }}>{w}</p>
      ))}
      {card.note && <p className="text-sm mt-3 leading-relaxed" style={{ color: "var(--red)" }}>{card.note}</p>}
    </article>
  );
}
function DomesticField({ label, text }: { label: string; text: string }) {
  return (
    <div className="mt-3.5">
      <h5 className="text-sm font-bold" style={{ color: "var(--accent-deep)" }}>{label}</h5>
      <p className="text-sm leading-relaxed mt-0.5">{text}</p>
    </div>
  );
}
function DomesticCardView({ card }: { card: DomesticCard }) {
  return (
    <article className="rounded-2xl p-4 sm:p-5 skill-card" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
      <h4 className="text-lg font-bold break-words leading-snug">{card.name} <span className="text-sm font-normal" style={{ color: "var(--dim)" }}>{card.source}</span></h4>
      <DomesticField label="能干啥" text={card.can} />
      <DomesticField label="解决的痛点" text={card.pain} />
      <DomesticField label="为什么火" text={card.why} />
      <DomesticField label="用在哪" text={card.where} />
      <div className="flex flex-wrap gap-1.5 mt-4">
        {card.tags.map((t) => (
          <span key={t} className="rounded-full px-2.5 py-0.5 text-xs" style={{ background: "var(--chip)" }}>{t}</span>
        ))}
      </div>
      {card.note && <p className="text-sm leading-relaxed mt-3" style={{ color: "var(--red)" }}>{card.note}</p>}
      <p className="text-sm font-bold mt-3.5" style={{ color: "var(--accent-deep)" }}>
        来源：{card.source} ·{" "}
        <a href={card.url} target="_blank" rel="noreferrer" aria-label={`查看原文：${card.name}`} className="underline underline-offset-2">查看原文 ↗</a>
        {card.extraUrl && card.extraLabel && (
          <>{" "}<a href={card.extraUrl} target="_blank" rel="noreferrer" aria-label={`${card.extraLabel}：${card.name}`} className="underline underline-offset-2">{card.extraLabel} ↗</a></>
        )}
      </p>
      {card.foot && <p className="text-xs leading-relaxed mt-1.5" style={{ color: "var(--dim)" }}>{card.foot}</p>}
    </article>
  );
}
function Field({ label, text }: { label: string; text: string }) {
  return (
    <div className="mt-3.5">
      <h5 className="text-sm font-bold" style={{ color: "var(--accent-deep)" }}>{label}</h5>
      <p className="text-sm leading-relaxed mt-0.5">{text}</p>
    </div>
  );
}

export function App() {
  const state = useQuery({ queryKey: ["state"], queryFn: () => api.getState({}) });
  const skills = useMemo(() => state.data?.skills ?? [], [state.data]);
  const byName = useMemo(() => new Map(skills.map((s) => [s.name, s])), [skills]);
  const [active, setActive] = useState("social");
  const [selected, setSelected] = useState<Skill | null>(null);
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
  const [platform, setPlatform] = useState(PLATFORMS[0]!.name);
  const [stage, setStage] = useState(STAGES[0]!.name);
  const [domSource, setDomSource] = useState("全部");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("installs");
  const [category, setCategory] = useState("全部");
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => { for (const e of entries) if (e.isIntersecting) setActive(e.target.id); },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const s of SECTIONS) { const el = sectionRefs.current[s.id]; if (el) obs.observe(el); }
    return () => obs.disconnect();
  }, [skills.length]);

  const goto = (id: string) => {
    setActive(id);
    sectionRefs.current[id]?.scrollIntoView({ behavior: "auto", block: "start" });
  };
  const openByName = (name: string, title?: string) => { const s = byName.get(name); if (s) { setSelected(s); setSelectedTitle(title ?? null); } };
  const CHIP_SKILL: Record<string, { name: string; title: string }> = {
    "Matt Pocock · grill-me · 167万 装": { name: "grill-me", title: "Matt Pocock · grill-me" },
    "Superpowers · 入口 · 30.8万 装": { name: "using-superpowers", title: "Superpowers · 入口" },
    "Superpowers · 系统化调试 · 36.3万 装": { name: "systematic-debugging", title: "Superpowers · 系统化调试" },
    "Matt Pocock · code-review · 97.8万 装": { name: "code-review", title: "Matt Pocock · code-review" },
    "Matt Pocock · handoff · 122万 装": { name: "handoff", title: "Matt Pocock · handoff" },
    "frontend-design（Anthropic 官方） · 121万 装": { name: "frontend-design", title: "frontend-design（Anthropic 官方）" },
    "agent-browser（Vercel Labs） · 188万 装": { name: "agent-browser", title: "agent-browser（Vercel Labs）" },
    "ai-video-generation · 113万 装": { name: "ai-video-generation", title: "ai-video-generation" },
    "higgsfield-youtube-thumbnail · 16.6万 装": { name: "higgsfield-youtube-thumbnail", title: "higgsfield-youtube-thumbnail" },
    "pdf（Anthropic 官方） · 24.5万 装": { name: "pdf", title: "pdf（Anthropic 官方）" },
    "last30days-skill · 跨平台口碑调研": { name: "last30days-skill", title: "last30days-skill" },
  };

  const trend = TREND_ORDER.map((n) => byName.get(n)).filter((s): s is Skill => !!s);
  const top20 = skills.slice(0, 20);
  const socialGrowth = ["higgsfield-youtube-thumbnail", "ai-avatar-video", "ai-video-generation", "ai-image-generation", "twitter-automation"]
    .map((n) => byName.get(n)).filter((s): s is Skill => !!s);
  const socialTop = ["ai-video-generation", "ai-image-generation", "twitter-automation", "ai-avatar-video", "higgsfield-youtube-thumbnail"]
    .map((n) => byName.get(n)).filter((s): s is Skill => !!s);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = skills.filter((s) => {
      if (category !== "全部" && s.category !== category) return false;
      if (!q) return true;
      return `${s.name} ${s.display} ${s.source} ${s.desc} ${s.pain} ${s.category}`.toLowerCase().includes(q);
    });
    const sorted = [...list];
    if (sort === "installs") sorted.sort((a, b) => b.installsW - a.installsW);
    else if (sort === "weekly") sorted.sort((a, b) => b.weeklyW - a.weeklyW);
    else if (sort === "growth") sorted.sort((a, b) => b.growth - a.growth);
    else if (sort === "stars") sorted.sort((a, b) => b.stars - a.stars);
    return sorted;
  }, [skills, query, category, sort]);

  const catCount = (c: string) => skills.filter((s) => s.category === c).length;
  const platformObj = PLATFORMS.find((p) => p.name === platform) ?? PLATFORMS[0]!;
  const stageObj = STAGES.find((s) => s.name === stage) ?? STAGES[0]!;
  const domesticShown = domSource === "全部" ? DOMESTIC : DOMESTIC.filter((d) => d.source === domSource);

  const skillCard = (s: Skill, rank?: number) => (
    <button key={s.id} type="button" onClick={() => { setSelected(s); setSelectedTitle(null); }} aria-label={`查看 Skill 详情：${s.display}`}
      className="w-full text-left rounded-2xl p-4 sm:p-5 skill-card" style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)" }}>
      <span className="flex items-start gap-3">
        {rank !== undefined && <span className="font-serif-cn text-xl font-bold shrink-0 w-7" style={{ color: "var(--gold)" }}>{rank}</span>}
        <span className="flex-1 min-w-0">
          <span className="flex items-start justify-between gap-3">
            <span className="text-lg font-bold break-words leading-snug">{s.display}</span>
            <span className="text-right shrink-0">
              <span className="block text-lg font-bold">{fmtW(s.installsW)}</span>
              <span className="block text-sm" style={{ color: "var(--dim)" }}>累计安装</span>
            </span>
          </span>
          <span className="block text-sm mt-0.5" style={{ color: "var(--dim)" }}>{s.source}</span>
          {s.note && <span className="block text-sm mt-1 leading-relaxed" style={{ color: "var(--dim)" }}>{s.note}</span>}
          <span className="block text-sm leading-relaxed mt-3"><b style={{ color: "var(--accent-deep)" }}>能干啥</b> {s.desc}</span>
          <span className="block text-sm leading-relaxed mt-2"><b style={{ color: "var(--accent-deep)" }}>痛点</b> {s.pain}</span>
          <span className="block text-sm leading-relaxed mt-2"><b style={{ color: "var(--accent-deep)" }}>为什么火</b> {s.why}</span>
          <span className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-4">
            <span className="rounded-full px-3 py-1 text-sm font-medium" style={{ background: "var(--chip)" }}>{s.category}</span>
            {s.tag && <span className="rounded-full px-3 py-1 text-sm font-medium" style={{ background: "var(--warn-bg)" }}>{s.tag}</span>}
            <span className="text-sm" style={{ color: "var(--dim)" }}>本周新增 {fmtWeekly(s.weeklyW)}</span>
            <Growth g={s.growth} />
            <span className="ml-auto"><Sparkline series={s.series} /></span>
          </span>
        </span>
      </span>
    </button>
  );

  const miniCard = (s: Skill, right: React.ReactNode) => (
    <button key={s.id} type="button" onClick={() => { setSelected(s); setSelectedTitle(null); }} aria-label={`查看 Skill 详情：${s.display}`}
      className="w-full text-left rounded-2xl p-4 skill-card" style={{ background: "var(--card)", border: "1px solid var(--border)", color: "var(--text)" }}>
      <span className="flex items-start justify-between gap-3">
        <span className="text-base font-bold break-words">{s.name} <span className="text-sm font-normal" style={{ color: "var(--dim)" }}>· {s.source}{(s.miniNote ?? s.note) ? ` · ${s.miniNote ?? s.note}` : ""}</span></span>
        <span className="shrink-0 text-sm">{right}</span>
      </span>
      <span className="block text-sm leading-relaxed mt-2" style={{ color: "var(--dim)" }}>{s.desc}</span>
      <span className="block text-sm leading-relaxed mt-1" style={{ color: "var(--red)" }}>痛点 · {s.pain}</span>
    </button>
  );

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <nav aria-label="栏目" className="sticky top-0 z-40 pt-safe" style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-3xl mx-auto px-4 py-3 flex flex-wrap gap-x-2 gap-y-2">
          {SECTIONS.map((s) => (
            <button key={s.id} type="button" onClick={() => goto(s.id)} aria-pressed={active === s.id}
              className="rounded-full px-3.5 py-1.5 text-sm font-semibold"
              style={active === s.id
                ? { background: "var(--accent)", color: "var(--on-accent)" }
                : { color: "var(--dim)" }}>
              {s.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 pb-20">
        <header className="pt-10 pb-8">
          <p className="tracking-[0.25em] text-sm font-bold" style={{ color: "var(--gold)" }}>AGENT SKILLS · 数据快照</p>
          <h1 className="font-serif-cn text-3xl font-black leading-snug mt-4">现在大家都在给 AI 装什么 Skill?</h1>
          <p className="text-sm leading-relaxed mt-5" style={{ color: "var(--dim)" }}>
            Skill 是一个带 <code className="rounded px-1.5 py-0.5 text-sm" style={{ background: "var(--surface2)" }}>SKILL.md</code> 的文件夹，Agent 遇到对应任务时自动加载。安装量与周趋势来自 skills.sh，Star 来自 GitHub。
          </p>
          <p className="text-sm mt-6" style={{ color: "var(--dim)" }}>数据快照于 <b style={{ color: "var(--text)" }}>2026 年 12 月 6 日 08:19</b>（北京时间）</p>
          <p className="text-sm mt-1" style={{ color: "var(--dim)" }}>共收录 <b style={{ color: "var(--text)" }}>295</b> 个 Skill</p>
        </header>

        {state.isPending && <p className="py-16 text-center" style={{ color: "var(--dim)" }}>正在打开工作台…</p>}
        {state.error && (
          <div className="py-16 text-center">
            <p style={{ color: "var(--dim)" }}>{state.error instanceof Error ? state.error.message : "打开失败。"}</p>
            <button type="button" onClick={() => state.refetch()} className="mt-4 rounded-full px-5 py-2 font-medium"
              style={{ background: "var(--accent)", color: "var(--on-accent)" }}>重试</button>
          </div>
        )}

        {skills.length > 0 && (<>
        {/* 社媒专区 */}
        <section id="social" ref={(el) => { sectionRefs.current.social = el; }} aria-label="社媒专区" className="scroll-mt-36 rounded-3xl p-5 sm:p-7"
          style={{ border: "2px solid var(--gold-border)", background: "var(--surface)" }}>
          <p className="tracking-[0.25em] text-sm font-bold" style={{ color: "var(--gold)" }}>SOCIAL FIRST · 不写代码也能用</p>
          <h2 className="font-serif-cn text-2xl font-bold leading-snug mt-3">社媒专区：每个平台该用哪些 Skill</h2>

          <h3 className="font-serif-cn text-lg font-bold mt-8">本周社媒热门</h3>
          <h4 className="text-base font-bold mt-5" style={{ color: "var(--gold)" }}>社媒涨幅排名</h4>
          <p className="text-sm mt-1" style={{ color: "var(--dim)" }}>按本周涨幅排序</p>
          <div className="grid gap-3 mt-4">{socialGrowth.map((s) => miniCard(s, <Growth g={s.growth} />))}</div>
          <h4 className="text-base font-bold mt-8" style={{ color: "var(--gold)" }}>社媒累计安装最多</h4>
          <p className="text-sm mt-1" style={{ color: "var(--dim)" }}>按累计安装量排序</p>
          <div className="grid gap-3 mt-4">{socialTop.map((s) => miniCard(s, <span style={{ color: "var(--dim)" }}>累计 {fmtW(s.installsW)}</span>))}</div>

          <h3 className="font-serif-cn text-lg font-bold mt-10">按平台看</h3>
          <div className="flex flex-wrap gap-2 mt-4" role="group" aria-label="按平台筛选">
            {PLATFORMS.map((p) => <Pill key={p.name} active={platform === p.name} onClick={() => setPlatform(p.name)} label={`平台：${p.name}`}>{p.name}</Pill>)}
          </div>
          <p className="text-sm mt-5" style={{ color: "var(--dim)" }}>{platformObj.intro}</p>
          <div className="grid gap-4 mt-4">
            {platformObj.cards.map((k) => SOCIAL_CARDS[k] && <SocialCardView key={k} card={SOCIAL_CARDS[k]} />)}
          </div>

          <h3 className="font-serif-cn text-lg font-bold mt-10">按环节看</h3>
          <div className="flex flex-wrap gap-2 mt-4" role="group" aria-label="按环节筛选">
            {STAGES.map((s) => <Pill key={s.name} active={stage === s.name} onClick={() => setStage(s.name)} label={`环节：${s.name}`}>{s.name}</Pill>)}
          </div>
          <p className="text-sm mt-5" style={{ color: "var(--dim)" }}>{stageObj.intro}</p>
          <div className="grid gap-4 mt-4">
            {stageObj.cards.map((k) => SOCIAL_CARDS[k] && <SocialCardView key={k} card={SOCIAL_CARDS[k]} />)}
          </div>

          <h3 className="font-serif-cn text-lg font-bold mt-10">完整串联案例</h3>
          <article className="rounded-2xl p-5 mt-4" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <h4 className="text-lg font-bold leading-snug">{PIPELINE.title}</h4>
            <p className="text-sm font-bold mt-2" style={{ color: "var(--gold)" }}>{PIPELINE.sub}</p>
            <p className="text-sm leading-relaxed mt-3" style={{ color: "var(--dim)" }}>{PIPELINE.intro}</p>
            <ol className="mt-5 grid gap-6">
              {PIPELINE.steps.map((st, i) => (
                <li key={st.t} className="flex gap-4">
                  <span className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-base"
                    style={{ background: "var(--accent)", color: "var(--on-accent)" }}>{i + 1}</span>
                  <span>
                    <span className="block text-sm leading-relaxed"><b>{st.t}：</b>{st.body}</span>
                    <span className="block text-sm mt-1" style={{ color: "var(--dim)" }}>用到：{st.used}</span>
                  </span>
                </li>
              ))}
            </ol>
          </article>

          <h3 className="font-serif-cn text-lg font-bold mt-10">容易搞混的几组，一次说清</h3>
          {CONFUSABLE.map((g) => (
            <div key={g.title} className="mt-7">
              <h4 className="text-lg font-bold leading-snug">{g.title}</h4>
              <p className="text-sm mt-1" style={{ color: "var(--dim)" }}>{g.intro}</p>
              <div className="grid gap-3 mt-4">
                {g.items.map((it) => (
                  <article key={it.name} className="rounded-2xl p-4" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
                    <h5 className="text-base font-bold">{it.name}</h5>
                    <p className="text-sm mt-2" style={{ color: "var(--dim)" }}>主要干什么：{it.what}</p>
                    <p className="text-sm mt-1" style={{ color: "var(--dim)" }}>什么时候用它：{it.when}</p>
                    <p className="text-sm mt-1" style={{ color: "var(--dim)" }}>门槛：{it.bar}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* 国内专区 */}
        <section id="domestic" ref={(el) => { sectionRefs.current.domestic = el; }} aria-label="国内专区" className="scroll-mt-36 rounded-3xl p-5 sm:p-7 mt-10"
          style={{ border: "2px solid var(--green-border)", background: "var(--surface)" }}>
          <h2 className="font-serif-cn text-2xl font-bold leading-snug">国内专区：国内平台自己的 Skill 生态</h2>
          <p className="text-sm leading-relaxed mt-3" style={{ color: "var(--dim)" }}>{DOMESTIC_INTRO}</p>
          <div className="grid gap-2.5 mt-4">
            {DOMESTIC_SOURCES.map((s) => (
              <p key={s.name} className="text-sm leading-relaxed">
                <a href={s.url} target="_blank" rel="noreferrer" aria-label={`来源站：${s.name}`} className="font-bold underline underline-offset-2">{s.name} ↗</a>
                <b> {s.count} 条</b> <span style={{ color: "var(--dim)" }}>· {s.intro}</span>
              </p>
            ))}
          </div>
          <p className="text-sm mt-6 font-medium" style={{ color: "var(--dim)" }}>按来源看：</p>
          <div className="flex flex-wrap gap-2 mt-3" role="group" aria-label="按来源筛选">
            <Pill small active={domSource === "全部"} onClick={() => setDomSource("全部")} label="来源：全部">全部 <span style={{ opacity: 0.7 }}>31</span></Pill>
            {DOMESTIC_SOURCES.map((s) => (
              <Pill small key={s.name} active={domSource === s.name} onClick={() => setDomSource(s.name)} label={`来源：${s.name}`}>
                {s.name} <span style={{ opacity: 0.7 }}>{s.count}</span>
              </Pill>
            ))}
          </div>
          <div className="grid gap-3.5 mt-5">
            {domesticShown.map((d) => <DomesticCardView key={d.name} card={d} />)}
          </div>
        </section>

        {/* 本周趋势 */}
        <section id="trend" ref={(el) => { sectionRefs.current.trend = el; }} aria-label="本周趋势" className="scroll-mt-36 mt-14">
          <h2 className="font-serif-cn text-2xl font-bold">本周趋势榜</h2>
          <p className="text-sm mt-3" style={{ color: "var(--dim)" }}>按本周涨幅排序 · 本周涨幅 = 本周新增安装较上周新增安装的环比变化</p>
          <div className="grid gap-4 mt-6">{trend.map((s, i) => skillCard(s, i + 1))}</div>
        </section>

        {/* 场景实战 */}
        <section id="scenes" ref={(el) => { sectionRefs.current.scenes = el; }} aria-label="场景实战" className="scroll-mt-36 mt-14">
          <h2 className="font-serif-cn text-2xl font-bold">场景实战：这些 Skill 具体怎么干活</h2>
          <p className="text-sm mt-3" style={{ color: "var(--dim)" }}>编辑整理的典型用法示例</p>
          <div className="grid gap-5 mt-6">
            {SCENES.map((sc) => (
              <article key={sc.title} className="rounded-2xl p-4 sm:p-5 skill-card" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                <h3 className="text-lg font-bold leading-snug">{sc.title}</h3>
                <p className="text-sm font-bold mt-2" style={{ color: "var(--gold)" }}>{sc.sub}</p>
                <p className="text-sm leading-relaxed mt-3">{sc.intro}</p>
                <div className="rounded-xl p-4 mt-4" style={{ background: "var(--chip)" }}>
                  <p className="text-sm font-bold" style={{ color: "var(--dim)" }}>以前</p>
                  <p className="text-sm mt-1 leading-relaxed" style={{ color: "var(--dim)" }}>{sc.before}</p>
                </div>
                <div className="rounded-xl p-4 mt-3" style={{ background: "var(--chip)" }}>
                  <p className="text-sm font-bold">用上之后</p>
                  <p className="text-sm mt-1 leading-relaxed">{sc.after}</p>
                </div>
                <ol className="mt-4 grid gap-2 list-decimal pl-6">
                  {sc.steps.map((st) => <li key={st} className="text-sm leading-relaxed">{st}</li>)}
                </ol>
                <div className="flex flex-wrap gap-2 mt-5">
                  {sc.chips.map((c) => {
                    const target = CHIP_SKILL[c];
                    return target ? (
                      <button key={c} type="button" onClick={() => openByName(target.name, target.title)}
                        aria-label={`查看 Skill 详情：${target.title}`}
                        className="rounded-full px-3.5 py-1.5 text-sm font-medium text-left"
                        style={{ background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)" }}>{c}</button>
                    ) : (
                      <span key={c} className="rounded-full px-3.5 py-1.5 text-sm font-medium" style={{ background: "var(--surface2)", border: "1px solid var(--border)" }}>{c}</span>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 全部 Skill */}
        <section id="all" ref={(el) => { sectionRefs.current.all = el; }} aria-label="全部 Skill" className="scroll-mt-36 mt-14">
          <div className="flex items-baseline justify-between gap-3 flex-wrap">
            <h2 className="font-serif-cn text-2xl font-bold">全部 Skill · 分类浏览</h2>
            <span className="text-sm" style={{ color: "var(--dim)" }}>共 295 个</span>
          </div>
          <input aria-label="搜索 Skill" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="搜名字或用途，比如：视频、飞书、封面、发布"
            className="w-full rounded-xl px-4 py-3 text-sm mt-6 outline-none"
            style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)" }} />
          <select aria-label="排序方式" value={sort} onChange={(e) => setSort(e.target.value)}
            className="rounded-xl px-4 py-2.5 text-sm mt-3 outline-none"
            style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)" }}>
            <option value="installs">按累计安装量</option>
            <option value="weekly">按本周新增安装</option>
            <option value="growth">按本周涨幅</option>
            <option value="stars">按 GitHub Star</option>
          </select>
          <div className="flex flex-wrap gap-2 mt-4" role="group" aria-label="按分类筛选">
            <Pill active={category === "全部"} onClick={() => setCategory("全部")} label="分类：全部">全部 <span style={{ opacity: 0.7 }}>295</span></Pill>
            {CATEGORIES.map((c) => (
              <Pill key={c} active={category === c} onClick={() => setCategory(c)} label={`分类：${c}`}>{c} <span style={{ opacity: 0.7 }}>{catCount(c)}</span></Pill>
            ))}
          </div>
          <p className="text-sm mt-4" style={{ color: "var(--dim)" }}>当前显示 {filtered.length} 个，点卡片看详情。</p>
          <div className="grid gap-4 mt-4">
            {filtered.map((s) => skillCard(s))}
          </div>
          {filtered.length === 0 && (
            <p className="py-14 text-center" style={{ color: "var(--dim)" }}>没找到符合的 Skill，换个关键词或分类试试。</p>
          )}
        </section>

        {/* 工具适配图 */}
        <section id="tools" ref={(el) => { sectionRefs.current.tools = el; }} aria-label="工具适配图" className="scroll-mt-36 mt-14">
          <h2 className="font-serif-cn text-2xl font-bold leading-snug">工具适配图：哪些 Skill 有主场或前提</h2>
          <div className="grid gap-4 mt-6">
            {TOOLS.map((t) => (
              <article key={t.name} className="rounded-2xl p-4 sm:p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                <h3 className="text-lg font-bold">{t.name}</h3>
                <p className="text-sm mt-1" style={{ color: "var(--dim)" }}>{t.vendor}</p>
                <p className="text-sm leading-relaxed mt-3" style={{ color: "var(--dim)" }}>{t.desc}</p>
                {t.home && <p className="text-sm mt-3 font-medium">主场 <b style={{ color: "var(--accent-deep)" }}>{t.home.replace("主场 ", "")}</b></p>}
              </article>
            ))}
          </div>
        </section>

        {/* 总安装榜 */}
        <section id="top" ref={(el) => { sectionRefs.current.top = el; }} aria-label="总安装榜" className="scroll-mt-36 mt-14">
          <div className="flex items-baseline justify-between gap-3 flex-wrap">
            <h2 className="font-serif-cn text-2xl font-bold">总安装榜 Top 20</h2>
            <span className="text-sm" style={{ color: "var(--dim)" }}>按 skills.sh 累计安装量</span>
          </div>
          <div className="rounded-2xl mt-6 overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            {top20.map((s, i) => (
              <button key={s.id} type="button" onClick={() => { setSelected(s); setSelectedTitle(null); }} aria-label={`总安装榜第 ${i + 1} 名：${s.display}，查看详情`}
                className="w-full text-left flex gap-4 p-4 sm:p-5 skill-card"
                style={{ borderTop: i === 0 ? "none" : "1px solid var(--border)", color: "var(--text)" }}>
                <span className="font-serif-cn text-xl font-bold shrink-0 w-8 pt-5" style={{ color: "var(--gold)" }}>{i + 1}</span>
                <span className="flex-1 min-w-0">
                  <span className="block text-lg font-bold break-words leading-snug">{s.display}</span>
                  <span className="block text-sm leading-relaxed mt-1" style={{ color: "var(--dim)" }}>{s.desc}</span>
                  {s.note && <span className="block text-sm leading-relaxed mt-1.5" style={{ color: "var(--dim)" }}>{s.note}</span>}
                </span>
                <span className="text-right shrink-0 pt-5">
                  <span className="block text-lg font-bold">{fmtW(s.installsW)}</span>
                  <span className="block text-sm" style={{ color: "var(--dim)" }}>累计安装</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <footer className="mt-14 pt-8 text-sm leading-loose" style={{ borderTop: "1px solid var(--border)", color: "var(--dim)" }}>
          <p>
            数据来源：安装量、周安装趋势来自 skills.sh 榜单；GitHub Star 来自各 Skill 所在仓库。本页数据定格于 2026 年 12 月 6 日 08:19（北京时间）的快照，之后的变化不会自动同步到这一页。同名 Skill 已合并，单条数据的来源仓库标注在各条目上。每个 Skill 的用途、痛点与场景说明为编辑整理，数字均为快照时的真实榜单数据。口径说明：「本周涨幅」为环比，指本周新增安装与上周新增安装相比的变化；上周基数过小的条目已标注「上周基数过小，涨幅不具参考性」。标注「同仓库共享安装量」的条目，其累计安装与同仓库其他 Skill 共用同一计数口径，数值相近属同一计数。
          </p>
          <p className="mt-3">
            本页源码与 295 条数据已备份到 GitHub 公开仓库{" "}
            <a href="https://github.com/heqihuan0408-debug/ai-skill-workbench-backup" target="_blank" rel="noreferrer"
              aria-label="GitHub 备份仓库：ai-skill-workbench-backup" className="font-bold underline underline-offset-2">
              ai-skill-workbench-backup ↗
            </a>
          </p>
        </footer>
        </>)}
      </main>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-label={`Skill 详情：${selected.display}`}>
          <button type="button" aria-label="关闭详情" className="absolute inset-0" style={{ background: "rgba(20,22,18,0.5)" }} onClick={() => setSelected(null)} />
          <div className="relative w-full max-w-lg rounded-t-3xl sm:rounded-3xl p-6 pb-safe max-h-[88vh] overflow-y-auto"
            style={{ background: "var(--surface)", color: "var(--text)" }}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-serif-cn text-xl font-bold break-words">{selectedTitle ?? selected.display}</h2>
                <p className="text-sm mt-1" style={{ color: "var(--dim)" }}>{selected.source} · {selected.category}</p>
                {selected.note && <p className="text-sm mt-1 leading-relaxed" style={{ color: "var(--dim)" }}>{selected.note}</p>}
              </div>
              <button type="button" aria-label="关闭" onClick={() => setSelected(null)} className="p-2 shrink-0" style={{ color: "var(--dim)" }}><X size={22} /></button>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-5">
              <div className="rounded-2xl p-3 text-center" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
                <p className="text-lg font-bold">{fmtW(selected.installsW)}</p>
                <p className="text-sm mt-1" style={{ color: "var(--dim)" }}>累计安装</p>
              </div>
              <div className="rounded-2xl p-3 text-center" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
                <p className="text-lg font-bold">{fmtWeekly(selected.weeklyW)}</p>
                <p className="text-sm mt-1" style={{ color: "var(--dim)" }}>本周新增安装</p>
              </div>
              <div className="rounded-2xl p-3 text-center" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
                <p className="text-lg"><Growth g={selected.growth} /></p>
                <p className="text-sm mt-1" style={{ color: "var(--dim)" }}>本周涨幅（环比）</p>
              </div>
            </div>
            <DetailSection title="① 干什么的 · 用在哪" text={selected.desc} />
            {selected.prompt && <p className="text-sm leading-relaxed mt-2" style={{ color: "var(--dim)" }}>{selected.prompt}</p>}
            <DetailSection title="② 为什么这么火" text={selected.why} />
            <DetailSection title="③ 没它之前有多痛" text={selected.pain} />
            {selected.scene && <DetailSection title="④ 实际场景" text={selected.scene} />}
            {selected.steps && selected.steps.length > 0 && (
              <ol className="mt-3 grid gap-1.5 list-decimal pl-6">
                {selected.steps.map((st) => <li key={st} className="text-sm leading-relaxed">{st}</li>)}
              </ol>
            )}
            {selected.audience && <DetailSection title="适合谁" text={selected.audience} />}
            <div className="mt-6">
              <h3 className="text-base font-bold" style={{ color: "var(--accent-deep)" }}>适配哪些工具</h3>
              {selected.home && <p className="text-sm leading-relaxed mt-2">{selected.home}</p>}
              <p className="text-sm leading-relaxed mt-2" style={selected.home ? { color: "var(--dim)" } : undefined}>{selected.tools}</p>
            </div>
            <div className="flex gap-3 mt-7">
              <a href={selected.skillsUrl} target="_blank" rel="noreferrer"
                className="flex-1 rounded-full py-3 text-sm text-center font-bold"
                style={{ background: "var(--accent)", color: "var(--on-accent)" }}>在 skills.sh 看详情</a>
              <a href={selected.githubUrl} target="_blank" rel="noreferrer"
                className="flex-1 rounded-full py-3 text-sm text-center font-bold"
                style={{ border: "1px solid var(--border)", color: "var(--text)" }}>GitHub 仓库</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailSection({ title, text }: { title: string; text: string }) {
  return (
    <div className="mt-6">
      <h3 className="text-base font-bold" style={{ color: "var(--accent-deep)" }}>{title}</h3>
      <p className="text-sm leading-relaxed mt-2">{text}</p>
    </div>
  );
}
