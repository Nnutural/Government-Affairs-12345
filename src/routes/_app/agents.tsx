import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import {
  ArrowRight,
  BrainCircuit,
  Gauge,
  Layers3,
  MoveRight,
  Orbit,
  Radar,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import { MetricStrip } from "@/components/metric-strip"
import { PageIntro } from "@/components/page-intro"
import { SectionCard } from "@/components/section-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/status-badge"
import { cn } from "@/lib/utils"
import { demoConfig } from "@/config/demo"
import { useDemoStore } from "@/store/demo-store"

export const Route = createFileRoute("/_app/agents")({
  beforeLoad: () => {
    const store = useDemoStore.getState()
    if (!store.formData) {
      throw redirect({ to: "/form" })
    }
  },
  component: AgentsPage,
})

function AgentsPage() {
  const navigate = useNavigate()
  const { agentDefinitions, agentOutputs, expertPanels, loadAnalysisArtifacts } = useDemoStore()
  const [visibleCount, setVisibleCount] = useState(agentOutputs.length > 0 ? 1 : 0)

  useEffect(() => {
    if (agentDefinitions.length === 0 || agentOutputs.length === 0) {
      void loadAnalysisArtifacts()
    }
  }, [agentDefinitions.length, agentOutputs.length, loadAnalysisArtifacts])

  useEffect(() => {
    if (agentOutputs.length === 0) {
      return
    }
    const timer = window.setInterval(() => {
      setVisibleCount((count) => {
        if (count >= agentOutputs.length) {
          window.clearInterval(timer)
          return count
        }
        return count + 1
      })
    }, demoConfig.agentPlaybackMs)

    return () => window.clearInterval(timer)
  }, [agentOutputs.length])

  const visibleOutputs = agentOutputs.map((item, index) => ({
    ...item,
    status: index < visibleCount ? "done" : index === visibleCount ? "running" : "waiting",
  }))

  const runningIndex =
    visibleOutputs.findIndex((item) => item.status === "running") === -1
      ? visibleOutputs.findIndex((item) => item.status === "waiting")
      : visibleOutputs.findIndex((item) => item.status === "running")

  return (
    <div className="space-y-8">
      <PageIntro
        eyebrow="页面 4 / 多智能体协同分析"
        title="系统正在展示多智能体协同分析过程"
        description="这一页是系统的核心展示页。左侧展示流程状态，中部展示各 Agent 输出，右侧展示三专家视角协同。支持自动播放，也支持一键跳过。"
        highlight="全站视觉高潮"
        actions={
          <>
            <Button variant="outline" onClick={() => setVisibleCount(agentOutputs.length)}>
              跳过分析动画
            </Button>
            <Button onClick={() => navigate({ to: "/summary" })}>
              查看汇总结果
              <ArrowRight className="size-4" />
            </Button>
          </>
        }
        aside={
          <div className="relative overflow-hidden rounded-[1.8rem] border border-white/16 bg-[linear-gradient(180deg,rgba(7,20,40,0.97),rgba(12,32,60,0.92))] p-5 text-white shadow-[0_30px_90px_rgba(8,16,34,0.28)]">
            <div className="absolute inset-0 gov-mesh opacity-40" />
            <div className="analysis-beam absolute left-8 right-8 top-12 h-px" />
            <div className="relative grid gap-3">
              <StatusBadge status="running" label="编排总控进行中" className="border-white/12 bg-white/6 text-white" />
              <MetricStrip
                label="节点进度"
                value={`${Math.min(visibleCount, agentOutputs.length)}/${agentOutputs.length}`}
                detail="自动播放按节奏逐步点亮"
                accent="blue"
              />
              <MetricStrip
                label="协同视角"
                value={`${expertPanels.length} 组`}
                detail="市民、执行、中立评审三路解释并行"
                accent="teal"
              />
            </div>
          </div>
        }
      />

      <section className="grid gap-4 lg:grid-cols-4">
        {[
          { label: "当前编排模式", value: "并行协同", detail: "政策、案例、风险、成本同步推进" },
          { label: "分析节奏", value: `${demoConfig.agentPlaybackMs}ms`, detail: "按演示节奏依次浮现输出卡片" },
          { label: "状态表达", value: "节点点亮", detail: "从 waiting 到 running 到 done 可视化" },
          { label: "输出形态", value: "正式摘要", detail: "不是聊天碎片，而是结构化分析摘要" },
        ].map((item, index) => (
          <div key={item.label} className="rounded-[1.5rem] border border-white/70 bg-white/76 px-5 py-5 shadow-[var(--shadow-card)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--gov-blue)]">{item.label}</p>
            <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[var(--ink-strong)]">{item.value}</p>
            <p className="mt-2 text-sm leading-6 text-[var(--ink-soft)]">{item.detail}</p>
            <div className={cn("mt-4 h-1.5 rounded-full bg-[rgba(18,44,79,0.08)]")}>
              <div
                className="h-1.5 rounded-full bg-[linear-gradient(90deg,rgba(31,77,143,0.95),rgba(111,163,213,0.35))]"
                style={{ width: `${70 + index * 8}%` }}
              />
            </div>
          </div>
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-[290px_1fr_340px]">
        <SectionCard
          eyebrow="流程节点"
          title="编排总控区"
          description="按时间顺序逐步点亮，并通过高亮反馈当前执行节点。"
          tone="dark"
        >
          <div className="relative space-y-4">
            <div className="absolute bottom-6 left-[1.125rem] top-6 w-px bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(111,163,213,0.55),rgba(255,255,255,0.08))]" />
            {agentDefinitions.map((agent, index) => {
              const current = visibleOutputs[index]
              const isRunning = current?.status === "running"
              const isDone = current?.status === "done"
              const statusLabel = isDone ? "已完成" : isRunning ? "分析中" : "等待中"
              return (
                <div
                  key={agent.id}
                  className={cn(
                    "relative rounded-[1.5rem] border px-4 py-4 backdrop-blur-sm transition-all duration-500",
                    isDone && "border-[rgba(111,163,213,0.28)] bg-white/10 shadow-[0_18px_35px_rgba(111,163,213,0.08)]",
                    isRunning && "border-[rgba(111,163,213,0.42)] bg-[rgba(111,163,213,0.13)] shadow-[0_24px_45px_rgba(111,163,213,0.16)]",
                    !isDone && !isRunning && "border-white/10 bg-white/5",
                  )}
                >
                  <div className="absolute left-[-0.2rem] top-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/14 bg-[linear-gradient(180deg,rgba(10,25,47,1),rgba(19,45,84,0.96))] text-xs font-semibold text-white shadow-[0_10px_25px_rgba(8,16,34,0.28)]">
                    {index + 1}
                  </div>
                  <div className="pl-9">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium text-white">{agent.name}</p>
                        <p className="mt-1 text-xs leading-5 text-white/62">{agent.description}</p>
                      </div>
                      {index === runningIndex ? <Sparkles className="size-4 text-[rgba(223,202,161,0.92)]" /> : null}
                    </div>
                    <StatusBadge status={isDone ? "done" : isRunning ? "running" : "waiting"} label={statusLabel} className="mt-4" />
                  </div>
                </div>
              )
            })}
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="实时输出"
          title="Agent 输出卡片"
          description="每个能力节点都给出正式化分析摘要，而不是聊天式碎片回答。"
          action={
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setVisibleCount(agentOutputs.length)}>
                跳过动画
              </Button>
              <Button size="sm" onClick={() => navigate({ to: "/summary" })}>
                查看汇总结果
              </Button>
            </div>
          }
          className="overflow-hidden"
        >
          <div className="mb-5 rounded-[1.4rem] border border-[rgba(69,119,182,0.14)] bg-[linear-gradient(135deg,rgba(245,249,255,0.98),rgba(237,244,255,0.9))] px-5 py-4">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status="running" label="系统实时分析中" />
              <Badge variant="outline">多路信息正在汇聚到编排 Agent</Badge>
            </div>
            <div className="mt-4 flex items-center gap-3 overflow-hidden rounded-full border border-[rgba(18,44,79,0.08)] bg-white/82 px-4 py-3">
              <div className="shimmer-bar h-2 w-24 rounded-full bg-[rgba(69,119,182,0.14)]" />
              <p className="text-sm text-[var(--ink-soft)]">政策限制条款识别完成，案例相似路径正在对齐，风险边界同步校验中。</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {visibleOutputs.slice(0, visibleCount).map((output) => (
              <div
                key={output.agentId}
                className="group relative overflow-hidden rounded-[1.6rem] border border-[rgba(18,44,79,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(247,250,255,0.9))] p-5 shadow-[0_20px_42px_rgba(18,44,79,0.08)] transition-all duration-500 hover:-translate-y-1"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(69,119,182,0.52),transparent)]" />
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[1rem] border border-[rgba(69,119,182,0.16)] bg-[linear-gradient(180deg,rgba(244,249,255,1),rgba(237,244,255,0.9))] text-[var(--gov-blue-deep)] shadow-[0_16px_32px_rgba(26,76,132,0.08)]">
                      {output.agentId === "orchestrator" ? (
                        <Orbit className="size-5" />
                      ) : output.agentId === "policy" ? (
                        <ScanSearch className="size-5" />
                      ) : output.agentId === "risk" ? (
                        <ShieldCheck className="size-5" />
                      ) : output.agentId === "cost" ? (
                        <Gauge className="size-5" />
                      ) : output.agentId === "plan" ? (
                        <Layers3 className="size-5" />
                      ) : (
                        <BrainCircuit className="size-5" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium text-[var(--ink-strong)]">
                        {agentDefinitions.find((item) => item.id === output.agentId)?.name ?? output.agentId}
                      </h3>
                      <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[var(--gov-blue)]">结构化分析输出</p>
                    </div>
                  </div>
                  <StatusBadge
                    status={output.status === "done" ? "done" : output.status === "running" ? "running" : "waiting"}
                    label={output.status === "done" ? "已完成" : output.status === "running" ? "分析中" : "等待中"}
                  />
                </div>
                <p className="mt-4 text-sm leading-7 text-[var(--ink-soft)]">{output.summary}</p>
                <div className="gov-divider mt-4" />
                <ul className="mt-4 space-y-3 text-sm text-[var(--ink-soft)]">
                  {output.details.map((detail) => (
                    <li key={detail} className="flex gap-2">
                      <MoveRight className="mt-1 size-4 shrink-0 text-[var(--gov-blue)]" />
                      <span className="leading-6">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="多视角解释"
          title="三专家视角协同区"
          description="从不同角色视角解释系统为何形成当前建议。"
        >
          <div className="space-y-4">
            {expertPanels.map((panel, index) => (
              <div
                key={panel.role}
                className="relative overflow-hidden rounded-[1.45rem] border border-[rgba(18,44,79,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(246,250,255,0.88))] px-4 py-4 shadow-[0_18px_36px_rgba(18,44,79,0.07)]"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <div className="absolute left-0 top-0 h-full w-1 rounded-full bg-[linear-gradient(180deg,rgba(31,77,143,0.95),rgba(46,127,137,0.4))]" />
                <div className="pl-2">
                  <p className="font-medium text-[var(--ink-strong)]">{panel.role}</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--ink-soft)]">{panel.perspective}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-[1.35rem] border border-[rgba(182,148,93,0.18)] bg-[rgba(255,248,237,0.72)] px-4 py-4">
            <div className="mb-2 flex items-center gap-2 text-[var(--gov-gold)]">
              <Radar className="size-4" />
              <p className="text-xs font-semibold uppercase tracking-[0.24em]">协同结论提示</p>
            </div>
            <p className="text-sm leading-6 text-[var(--ink-soft)]">
              三路视角共同指向“需核验的解释性建议”，既回应市民关切，也避免系统越界替代行政裁定。
            </p>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
