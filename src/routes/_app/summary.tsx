import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router"
import { AlertTriangle, ArrowRight, BarChart3, Files, Landmark, Scale, ShieldAlert } from "lucide-react"
import { PageIntro } from "@/components/page-intro"
import { Reveal } from "@/components/reveal"
import { SectionCard } from "@/components/section-card"
import { SpotlightPanel } from "@/components/spotlight-panel"
import { StatusBadge } from "@/components/status-badge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useDemoStore } from "@/store/demo-store"

export const Route = createFileRoute("/_app/summary")({
  beforeLoad: () => {
    const store = useDemoStore.getState()
    if (!store.summaryResult) {
      throw redirect({ to: "/agents" })
    }
  },
  component: SummaryPage,
})

function SummaryPage() {
  const navigate = useNavigate()
  const { summaryResult } = useDemoStore()

  if (!summaryResult) {
    return null
  }

  return (
    <div className="space-y-8">
      <PageIntro
        eyebrow="汇总意见"
        title="事项研判结果已形成汇总意见"
        description="系统已将多方研判结果整理为结构化结论，用于支撑后续沟通、核验与处置安排。"
        highlight="结论摘要 · 风险提醒 · 路径建议"
        actions={
          <>
            <Button variant="outline" onClick={() => navigate({ to: "/report" })}>
              查看材料整理
            </Button>
            <Button onClick={() => navigate({ to: "/recommendation" })}>
              查看详细建议
              <ArrowRight className="size-4" />
            </Button>
          </>
        }
        aside={
          <div className="rounded-[1.7rem] border border-white/16 bg-[linear-gradient(180deg,rgba(7,20,40,0.97),rgba(12,32,60,0.92))] p-5 text-white shadow-[0_30px_90px_rgba(8,16,34,0.28)]">
            <StatusBadge status="done" label="汇总完成" className="border-white/12 bg-white/6 text-white" />
            <div className="mt-4 grid gap-3">
              <div className="rounded-[1.3rem] border border-white/12 bg-white/8 p-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">风险等级</p>
                <p className="mt-2 text-2xl font-semibold text-white">{summaryResult.riskLevel}</p>
              </div>
              <div className="rounded-[1.3rem] border border-white/12 bg-white/8 p-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">推荐路径</p>
                <p className="mt-2 text-sm leading-6 text-white/78">{summaryResult.recommendedPath}</p>
              </div>
            </div>
          </div>
        }
      />

      <Reveal>
        <SectionCard eyebrow="结论总括" title="一句话总括" tone="hero" className="page-accent-blue">
          <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
            <p className="text-base leading-8 text-[var(--ink-soft)]">{summaryResult.oneLineSummary}</p>
            <div className="rounded-[1.5rem] border border-[rgba(18,44,79,0.08)] bg-white/82 p-5">
              <div className="mb-3 flex items-center gap-2 text-[var(--gov-blue-deep)]">
                <Scale className="size-4" />
                <span className="text-xs font-semibold uppercase tracking-[0.24em]">结论属性</span>
              </div>
              <div className="space-y-3">
                <StatusBadge status="info" label="解释性建议" />
                <StatusBadge status="running" label="需主管部门复核" />
                <StatusBadge status="done" label="建议已形成正式表达" />
              </div>
            </div>
          </div>
        </SectionCard>
      </Reveal>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { label: "事项类型", value: summaryResult.caseType, icon: Landmark, tint: "page-accent-blue" },
          { label: "复杂度", value: summaryResult.complexity, icon: BarChart3, tint: "page-accent-teal" },
          { label: "紧急程度", value: summaryResult.urgency, icon: AlertTriangle, tint: "page-accent-gold" },
        ].map((item, index) => {
          const Icon = item.icon
          return (
            <Reveal key={item.label} delayMs={index * 70}>
              <div className={`rounded-[1.5rem] border border-white/70 px-5 py-5 shadow-[var(--shadow-card)] ${item.tint}`}>
                <Icon className="size-5 text-[var(--gov-blue)]" />
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--gov-blue)]">{item.label}</p>
                <p className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[var(--ink-strong)]">{item.value}</p>
              </div>
            </Reveal>
          )
        })}
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <Reveal>
          <SectionCard eyebrow="综合识别" title="事项识别结果" className="page-accent-slate">
            <div className="space-y-4 text-sm text-[var(--ink-soft)]">
              <div className="flex items-center justify-between rounded-[1.2rem] border border-[rgba(18,44,79,0.08)] bg-white/74 px-4 py-3">
                <span>事项类型</span>
                <Badge variant="outline">{summaryResult.caseType}</Badge>
              </div>
              <div className="flex items-center justify-between rounded-[1.2rem] border border-[rgba(18,44,79,0.08)] bg-white/74 px-4 py-3">
                <span>复杂度</span>
                <Badge>{summaryResult.complexity}</Badge>
              </div>
              <div className="flex items-center justify-between rounded-[1.2rem] border border-[rgba(18,44,79,0.08)] bg-white/74 px-4 py-3">
                <span>紧急程度</span>
                <Badge variant="secondary">{summaryResult.urgency}</Badge>
              </div>
            </div>
          </SectionCard>
        </Reveal>

        <Reveal delayMs={80}>
          <SectionCard eyebrow="风险评估" title="风险与评估结果" className="page-accent-gold">
            <div className="space-y-4 text-sm text-[var(--ink-soft)]">
              <div className="rounded-[1.2rem] border border-[rgba(214,132,132,0.16)] bg-[rgba(255,248,248,0.78)] px-4 py-4">
                <div className="mb-2 flex items-center gap-2 text-[var(--gov-blue-deep)]">
                  <ShieldAlert className="size-4" />
                  <span className="font-medium text-[var(--ink-strong)]">风险等级：{summaryResult.riskLevel}</span>
                </div>
                <p className="leading-6">建议保留边界提示，避免系统结论被误解为审批裁定。</p>
              </div>
              <div className="rounded-[1.2rem] border border-[rgba(18,44,79,0.08)] bg-white/74 px-4 py-4">
                <p className="font-medium text-[var(--ink-strong)]">成本等级：{summaryResult.costLevel}</p>
                <p className="mt-2 leading-6">推荐路径：{summaryResult.recommendedPath}</p>
              </div>
            </div>
          </SectionCard>
        </Reveal>

        <Reveal>
          <SectionCard eyebrow="政策差异" title="政策对比结果" className="page-accent-blue">
            <div className="space-y-4">
              {summaryResult.policyDiffs.map((item) => (
                <SpotlightPanel key={item.title} className="rounded-[1.45rem] border border-[rgba(18,44,79,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(247,250,255,0.88))] shadow-[0_18px_38px_rgba(18,44,79,0.06)]">
                  <div className="px-4 py-4 text-sm text-[var(--ink-soft)]">
                    <p className="font-medium text-[var(--ink-strong)]">{item.title}</p>
                    <div className="gov-divider my-3" />
                    <p>旧政策：{item.oldPolicy}</p>
                    <p className="mt-2">新政策：{item.newPolicy}</p>
                    <p className="mt-2 text-[var(--gov-blue-deep)]">影响：{item.impact}</p>
                  </div>
                </SpotlightPanel>
              ))}
            </div>
          </SectionCard>
        </Reveal>

        <Reveal delayMs={80}>
          <SectionCard eyebrow="案例映射" title="相似案例参考" className="page-accent-teal">
            <div className="space-y-4">
              {summaryResult.similarCases.map((item) => (
                <SpotlightPanel key={item.title} spotlightColor="rgba(128, 198, 205, 0.18)" className="rounded-[1.45rem] border border-[rgba(18,44,79,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(247,250,255,0.88))] shadow-[0_18px_38px_rgba(18,44,79,0.06)]">
                  <div className="px-4 py-4 text-sm text-[var(--ink-soft)]">
                    <div className="mb-3 flex items-center gap-2 text-[var(--gov-teal)]">
                      <Files className="size-4" />
                      <p className="font-medium text-[var(--ink-strong)]">{item.title}</p>
                    </div>
                    <p>参考结论：{item.verdict}</p>
                    <p className="mt-2">启示：{item.takeaway}</p>
                  </div>
                </SpotlightPanel>
              ))}
            </div>
          </SectionCard>
        </Reveal>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => navigate({ to: "/report" })}>
          查看材料整理
        </Button>
        <Button onClick={() => navigate({ to: "/recommendation" })}>
          查看详细建议
        </Button>
      </div>
    </div>
  )
}
