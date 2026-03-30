import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router"
import { AlertTriangle, ArrowRight, BarChart3, Files, Landmark, Scale, ShieldAlert } from "lucide-react"
import { PageIntro } from "@/components/page-intro"
import { SectionCard } from "@/components/section-card"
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
        eyebrow="页面 5 / 分析结果总览"
        title="系统分析结果已汇总为正式业务结论"
        description="此页将复杂分析过程收束为结构化结论，并强调“系统分析认为”而不是“系统已裁定”。"
        highlight="正式系统结论页"
        actions={
          <>
            <Button variant="outline" onClick={() => navigate({ to: "/report" })}>
              查看生成材料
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

      <SectionCard eyebrow="结论总括" title="一句话总括" tone="hero">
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

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { label: "事项类型", value: summaryResult.caseType, icon: Landmark },
          { label: "复杂度", value: summaryResult.complexity, icon: BarChart3 },
          { label: "紧急程度", value: summaryResult.urgency, icon: AlertTriangle },
        ].map((item) => {
          const Icon = item.icon
          return (
            <div key={item.label} className="rounded-[1.5rem] border border-white/70 bg-white/78 px-5 py-5 shadow-[var(--shadow-card)]">
              <Icon className="size-5 text-[var(--gov-blue)]" />
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--gov-blue)]">{item.label}</p>
              <p className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[var(--ink-strong)]">{item.value}</p>
            </div>
          )
        })}
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <SectionCard eyebrow="综合识别" title="事项识别结果">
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

        <SectionCard eyebrow="风险评估" title="风险与评估结果">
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

        <SectionCard eyebrow="政策差异" title="政策对比结果">
          <div className="space-y-4">
            {summaryResult.policyDiffs.map((item) => (
              <div key={item.title} className="rounded-[1.45rem] border border-[rgba(18,44,79,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(247,250,255,0.88))] px-4 py-4 text-sm text-[var(--ink-soft)] shadow-[0_18px_38px_rgba(18,44,79,0.06)]">
                <p className="font-medium text-[var(--ink-strong)]">{item.title}</p>
                <div className="gov-divider my-3" />
                <p>旧政策：{item.oldPolicy}</p>
                <p className="mt-2">新政策：{item.newPolicy}</p>
                <p className="mt-2 text-[var(--gov-blue-deep)]">影响：{item.impact}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard eyebrow="案例映射" title="相似案例参考">
          <div className="space-y-4">
            {summaryResult.similarCases.map((item) => (
              <div key={item.title} className="rounded-[1.45rem] border border-[rgba(18,44,79,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(247,250,255,0.88))] px-4 py-4 text-sm text-[var(--ink-soft)] shadow-[0_18px_38px_rgba(18,44,79,0.06)]">
                <div className="mb-3 flex items-center gap-2 text-[var(--gov-teal)]">
                  <Files className="size-4" />
                  <p className="font-medium text-[var(--ink-strong)]">{item.title}</p>
                </div>
                <p>参考结论：{item.verdict}</p>
                <p className="mt-2">启示：{item.takeaway}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => navigate({ to: "/report" })}>
          查看生成材料
        </Button>
        <Button onClick={() => navigate({ to: "/recommendation" })}>
          查看详细建议
        </Button>
      </div>
    </div>
  )
}
