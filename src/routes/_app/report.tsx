import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router"
import { PageIntro } from "@/components/page-intro"
import { SectionCard } from "@/components/section-card"
import { Button } from "@/components/ui/button"
import { useDemoStore } from "@/store/demo-store"

export const Route = createFileRoute("/_app/report")({
  beforeLoad: () => {
    const store = useDemoStore.getState()
    if (!store.reportPreview) {
      throw redirect({ to: "/summary" })
    }
  },
  component: ReportPage,
})

function ReportPage() {
  const navigate = useNavigate()
  const { reportPreview, resetDemo } = useDemoStore()

  if (!reportPreview) {
    return null
  }

  return (
    <div className="space-y-8">
      <PageIntro
        eyebrow="页面 7 / 材料生成与结论输出"
        title="系统已形成可交付的说明材料预览"
        description="这一页提升系统完成度，展示分析摘要、政策差异图、说明稿、协调建议单和报告卡片。下载按钮仅作演示，不触发真实下载。"
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <SectionCard title="分析摘要卡">
          <ul className="space-y-3 text-sm leading-6 text-muted-foreground">
            {reportPreview.analysisSummary.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="政策差异图表">
          <div className="space-y-3">
            {reportPreview.policyChartData.map((item) => (
              <div key={item.name}>
                <div className="mb-1 flex items-center justify-between text-sm text-muted-foreground">
                  <span>{item.name}</span>
                  <span>{item.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div className="h-2 rounded-full bg-[#1f4d45]" style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="市民说明稿预览">
          <p className="text-sm leading-7 text-muted-foreground">{reportPreview.citizenExplanation}</p>
        </SectionCard>

        <SectionCard title="协调建议单预览">
          <ul className="space-y-3 text-sm leading-6 text-muted-foreground">
            {reportPreview.coordinationSuggestion.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="报告预览卡片">
          <div className="space-y-4">
            {reportPreview.reportCards.map((card) => (
              <div key={card.title} className="rounded-2xl border border-border/60 bg-background px-4 py-3">
                <p className="font-medium text-foreground">{card.title}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{card.body}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="演示操作">
          <div className="space-y-3">
            <Button className="w-full bg-[#1f4d45] hover:bg-[#163b35]">下载报告（演示）</Button>
            <Button variant="outline" className="w-full" onClick={() => navigate({ to: "/" })}>
              返回首页
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                resetDemo()
                void navigate({ to: "/" })
              }}
            >
              重新体验案例
            </Button>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
