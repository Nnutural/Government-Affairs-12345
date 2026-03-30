import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router"
import { PageIntro } from "@/components/page-intro"
import { SectionCard } from "@/components/section-card"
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
      />

      <SectionCard title="一句话总括">
        <p className="text-base leading-7 text-muted-foreground">{summaryResult.oneLineSummary}</p>
      </SectionCard>

      <div className="grid gap-6 md:grid-cols-2">
        <SectionCard title="事项识别结果">
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>事项类型：{summaryResult.caseType}</p>
            <p>复杂度：{summaryResult.complexity}</p>
            <p>紧急程度：{summaryResult.urgency}</p>
          </div>
        </SectionCard>

        <SectionCard title="风险与评估结果">
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>风险等级：{summaryResult.riskLevel}</p>
            <p>成本等级：{summaryResult.costLevel}</p>
            <p>建议路径：{summaryResult.recommendedPath}</p>
          </div>
        </SectionCard>

        <SectionCard title="政策对比结果">
          <div className="space-y-4">
            {summaryResult.policyDiffs.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border/60 bg-background px-4 py-3 text-sm text-muted-foreground">
                <p className="font-medium text-foreground">{item.title}</p>
                <p className="mt-2">旧政策：{item.oldPolicy}</p>
                <p>新政策：{item.newPolicy}</p>
                <p>影响：{item.impact}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="相似案例参考">
          <div className="space-y-4">
            {summaryResult.similarCases.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border/60 bg-background px-4 py-3 text-sm text-muted-foreground">
                <p className="font-medium text-foreground">{item.title}</p>
                <p className="mt-2">参考结论：{item.verdict}</p>
                <p>启示：{item.takeaway}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => navigate({ to: "/report" })}>
          查看生成材料
        </Button>
        <Button className="bg-[#1f4d45] hover:bg-[#163b35]" onClick={() => navigate({ to: "/recommendation" })}>
          查看详细建议
        </Button>
      </div>
    </div>
  )
}
