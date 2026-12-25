import { defineAction, z, type Ctx } from "@hatch/space-sdk";
import { CATALOG } from "./catalog";

// AI Skill 工作台（分享版复刻）：Agent Skills 数据快照，295 个 Skill。
// 安装量与周趋势来自 skills.sh，Star 来自 GitHub；快照定格于 2026-12-06。
function assertOwner(ctx: Ctx) {
  const v = ctx.viewer;
  if (v && !v.isOwner) throw new Error("这个工作台只有主人能用。");
}

const skillOut = z.object({
  id: z.string(), name: z.string(), display: z.string(), source: z.string(),
  category: z.string(), installsW: z.number(), weeklyW: z.number(), growth: z.number(),
  stars: z.number(), note: z.string(), desc: z.string(), pain: z.string(), why: z.string(),
  scene: z.string(), audience: z.string(), tools: z.string(), series: z.array(z.number()),
  prompt: z.string().optional(), steps: z.array(z.string()).optional(), home: z.string().optional(),
  tag: z.string().optional(), miniNote: z.string().optional(),
  skillsUrl: z.string(), githubUrl: z.string(),
});
const stateResponse = z.object({ skills: z.array(skillOut) });

export const Actions = {
  getState: defineAction({
    description: "读取 295 个 Skill 的数据快照（安装量、周趋势、Star、分类与编辑说明）。",
    request: z.object({}), response: stateResponse,
    handler: async (ctx): Promise<z.infer<typeof stateResponse>> => {
      assertOwner(ctx);
      return { skills: CATALOG };
    },
  }),
};
