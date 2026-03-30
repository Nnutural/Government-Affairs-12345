import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router"
import { ArrowRight, CheckCircle2, ClipboardList, Download, FileBarChart, ScrollText } from "lucide-react"
import { CountUp } from "@/components/count-up"
import { PageIntro } from "@/components/page-intro"
import { Reveal } from "@/components/reveal"
import { SectionCard } from "@/components/section-card"
import { SpotlightPanel } from "@/components/spotlight-panel"
import { StatusBadge } from "@/components/status-badge"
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
        eyebrow="材料整理"
        title="相关材料已整理完成"
        description="系统已将汇总意见、政策要点、说明内容和协同建议整理为可查看的材料预览，方便后续沟通与流转。"
        highlight="摘要卡 · 说明稿 · 建议单 · 材料预览"
        actions={
          <>
            <Button variant="outline" onClick={() => navigate({ to: "/" })}>
              返回首页
            </Button>
            <Button onClick={() => navigate({ to: "/recommendation" })}>
              返回建议页
              <ArrowRight className="size-4" />
            </Button>
          </>
        }
        aside={
          <div className="rounded-[1.7rem] border border-white/16 bg-[linear-gradient(180deg,rgba(7,20,40,0.97),rgba(12,32,60,0.92))] p-5 text-white shadow-[0_30px_90px_rgba(8,16,34,0.28)]">
            <StatusBadge status="done" label="材料已生成" className="border-white/12 bg-white/6 text-white" />
            <div className="mt-4 space-y-3">
              <div className="rounded-[1.3rem] border border-white/12 bg-white/8 p-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">交付维度</p>
                <p className="mt-2 text-2xl font-semibold text-white"><CountUp to={4} suffix=" 类" /></p>
                <p className="mt-2 text-sm leading-6 text-white/76">摘要、说明稿、建议单和材料卡片均已形成预览。</p>
              </div>
              <div className="rounded-[1.3rem] border border-white/12 bg-white/8 p-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">输出状态</p>
                <p className="mt-2 text-sm leading-6 text-white/76">当前为在线预览，可继续查看、整理和下载材料包。</p>
              </div>
            </div>
          </div>
        }
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <Reveal>
          <SectionCard eyebrow="摘要" title="分析摘要卡" className="page-accent-blue">
            <ul className="space-y-3 text-sm leading-6 text-[var(--ink-soft)]">
              {reportPreview.analysisSummary.map((item) => (
                <li key={item} className="flex gap-3 rounded-[1.2rem] border border-[rgba(18,44,79,0.08)] bg-white/74 px-4 py-3">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--gov-blue)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SectionCard>
        </Reveal>

        <Reveal delayMs={80}>
          <SectionCard eyebrow="图表" title="政策差异图表" className="page-accent-teal">
            <div className="space-y-3">
              {reportPreview.policyChartData.map((item) => (
                <div key={item.name} className="rounded-[1.2rem] border border-[rgba(18,44,79,0.08)] bg-white/74 px-4 py-4">
                  <div className="mb-2 flex items-center justify-between text-sm text-[var(--ink-soft)]">
                    <span>{item.name}</span>
                    <span>{item.value}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[rgba(18,44,79,0.08)]">
                    <div
                      className="h-2.5 rounded-full bg-[linear-gradient(90deg,rgba(31,77,143,0.96),rgba(46,127,137,0.7),rgba(182,148,93,0.62))] shadow-[0_8px_16px_rgba(26,76,132,0.16)]"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </Reveal>

        <Reveal delayMs={160}>
          <SectionCard eyebrow="说明稿" title="市民说明稿预览" className="page-accent-gold">
            <div className="rounded-[1.4rem] border border-[rgba(18,44,79,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(249,250,252,0.95))] p-5 shadow-[0_20px_42px_rgba(18,44,79,0.06)]">
              <div className="mb-4 flex items-center gap-2 text-[var(--gov-blue-deep)]">
                <ScrollText className="size-4" />
                <span className="text-xs font-semibold uppercase tracking-[0.24em]">正式表达预览</span>
              </div>
              <p className="text-sm leading-8 text-[var(--ink-soft)]">{reportPreview.citizenExplanation}</p>
            </div>
          </SectionCard>
        </Reveal>

        <Reveal>
          <SectionCard eyebrow="建议单" title="协调建议单预览" className="page-accent-slate">
            <ul className="space-y-3 text-sm leading-6 text-[var(--ink-soft)]">
              {reportPreview.coordinationSuggestion.map((item) => (
                <li key={item} className="flex gap-3 rounded-[1.2rem] border border-[rgba(18,44,79,0.08)] bg-white/74 px-4 py-3">
                  <ClipboardList className="mt-0.5 size-4 shrink-0 text-[var(--gov-teal)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SectionCard>
        </Reveal>

        <Reveal delayMs={80}>
          <SectionCard eyebrow="材料卡" title="材料预览卡片" className="page-accent-blue">
            <div className="space-y-4">
              {reportPreview.reportCards.map((card) => (
                <SpotlightPanel key={card.title} className="relative rounded-[1.45rem] border border-[rgba(18,44,79,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(247,250,255,0.9))] shadow-[0_18px_38px_rgba(18,44,79,0.06)]">
                  <div className="overflow-hidden px-4 py-4">
                    <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(69,119,182,0.48),transparent)]" />
                    <div className="mb-3 flex items-center gap-2 text-[var(--gov-blue-deep)]">
                      <FileBarChart className="size-4" />
                      <p className="font-medium text-[var(--ink-strong)]">{card.title}</p>
                    </div>
                    <p className="text-sm leading-6 text-[var(--ink-soft)]">{card.body}</p>
                  </div>
                </SpotlightPanel>
              ))}
            </div>
          </SectionCard>
        </Reveal>

        <Reveal delayMs={160}>
          <SectionCard eyebrow="操作" title="材料操作" className="page-accent-teal">
            <div className="space-y-3">
              <Button className="w-full">
                <Download className="size-4" />
                下载材料包
              </Button>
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
                重新开始办理
              </Button>
            </div>
          </SectionCard>
        </Reveal>
      </div>
    </div>
  )
}
