import { useQuery } from "@tanstack/react-query";
import { api } from "./api";
import { widgetId } from "./spaceTarget";
import { List, WidgetFrame } from "./widget-kit";

export function Widget() {
  const state = useQuery({ queryKey: ["state"], queryFn: () => api.getState({}) });
  const top = (state.data?.skills ?? []).slice(0, 6);
  return (
    <WidgetFrame>
      <div data-widget={widgetId ?? "default"} style={{ display: "contents" }}>
        <List
          title="总安装榜"
          tag="295 个"
          items={top.map((s, i) => ({
            id: s.id,
            title: `${i + 1}. ${s.name}`,
            detail: `${Math.round(s.installsW)}万`,
          }))}
          empty={state.isPending ? "加载中…" : "点开看 295 个 Skill 数据快照。"}
        />
      </div>
    </WidgetFrame>
  );
}
