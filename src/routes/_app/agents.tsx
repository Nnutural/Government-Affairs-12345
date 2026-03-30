import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { PageIntro } from "@/components/page-intro"
import { SectionCard } from "@/components/section-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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

  return (
    <div className="space-y-8">
      <PageIntro
        eyebrow="页面 4 / 多智能体协同分析"
        title="系统正在展示多智能体协同分析过程"
        description="这一页是系统的核心展示页。左侧展示流程状态，中部展示各 Agent 输出，右侧展示三专家视角协同。支持自动播放，也支持一键跳过。"
      />

      <div className="grid gap-6 xl:grid-cols-[260px_1fr_320px]">
        <SectionCard title="流程节点状态" description="按时间顺序逐步点亮。">
          <div className="space-y-3">
            {agentDefinitions.map((agent, index) => {
              const current = visibleOutputs[index]
              return (
                <div
                  key={agent.id}
                  className="rounded-2xl border border-border/60 bg-muted/30 px-4 py-3"
                >
                  <p className="font-medium text-foreground">{agent.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{agent.description}</p>
                  <Badge className="mt-3" variant={current?.status === "done" ? "default" : "outline"}>
                    {current?.status === "done"
                      ? "已完成"
                      : current?.status === "running"
                        ? "分析中"
                        : "等待中"}
                  </Badge>
                </div>
              )
            })}
          </div>
        </SectionCard>

        <SectionCard
          title="Agent 输出卡片"
          description="每个能力节点都给出正式化分析摘要，而不是聊天式碎片回答。"
          action={
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setVisibleCount(agentOutputs.length)}>
                跳过动画
              </Button>
              <Button size="sm" className="bg-[#1f4d45] hover:bg-[#163b35]" onClick={() => navigate({ to: "/summary" })}>
                查看汇总结果
              </Button>
            </div>
          }
        >
          <div className="grid gap-4 md:grid-cols-2">
            {visibleOutputs.slice(0, visibleCount).map((output) => (
              <div key={output.agentId} className="rounded-2xl border border-border/70 bg-background p-4 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-medium text-[#16322d]">{agentDefinitions.find((item) => item.id === output.agentId)?.name ?? output.agentId}</h3>
                  <Badge variant="outline">
                    {output.status === "done" ? "已完成" : output.status === "running" ? "分析中" : "等待中"}
                  </Badge>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{output.summary}</p>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {output.details.map((detail) => (
                    <li key={detail}>- {detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="三专家视角协同区" description="从不同角色视角解释系统为何形成当前建议。">
          <div className="space-y-4">
            {expertPanels.map((panel) => (
              <div key={panel.role} className="rounded-2xl border border-border/60 bg-background px-4 py-3">
                <p className="font-medium text-foreground">{panel.role}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{panel.perspective}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
