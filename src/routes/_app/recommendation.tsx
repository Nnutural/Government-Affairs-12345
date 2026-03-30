import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router"
import { ArrowRight, BotMessageSquare, ScrollText } from "lucide-react"
import { PageIntro } from "@/components/page-intro"
import { SectionCard } from "@/components/section-card"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { useDemoStore } from "@/store/demo-store"

export const Route = createFileRoute("/_app/recommendation")({
  beforeLoad: () => {
    const store = useDemoStore.getState()
    if (!store.recommendationResult) {
      throw redirect({ to: "/summary" })
    }
  },
  component: RecommendationPage,
})

function RecommendationPage() {
  const navigate = useNavigate()
  const { recommendationResult } = useDemoStore()

  if (!recommendationResult) {
    return null
  }

  return (
    <div className="space-y-8">
      <PageIntro
        eyebrow="页面 6 / 处置建议与解释"
        title="面向市民的正式结论与解释路径"
        description="页面语言强调政务边界，不直接替代行政裁定，同时尽可能让市民理解“为什么这样建议、下一步该怎么做”。"
        highlight="官方正式 + 智能辅助"
        aside={
          <div className="rounded-[1.7rem] border border-white/16 bg-[linear-gradient(180deg,rgba(7,20,40,0.97),rgba(12,32,60,0.92))] p-5 text-white shadow-[0_30px_90px_rgba(8,16,34,0.28)]">
            <StatusBadge status="done" label="建议已生成" className="border-white/12 bg-white/6 text-white" />
            <p className="mt-4 text-sm leading-7 text-white/76">
              这一页把结论、依据链和辅助问答统一到正式系统表达中，避免出现聊天玩具感。
            </p>
          </div>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <SectionCard eyebrow="正式答复" title="给市民的正式结论" tone="hero">
            <div className="mb-4 flex items-center gap-2 text-[var(--gov-blue-deep)]">
              <ScrollText className="size-4" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em]">解释性结论</span>
            </div>
            <p className="text-sm leading-8 text-[var(--ink-soft)]">
              {recommendationResult.officialConclusion}
            </p>
          </SectionCard>

          <SectionCard eyebrow="依据链" title="为什么这样建议">
            <ul className="space-y-3 text-sm leading-7 text-[var(--ink-soft)]">
              {recommendationResult.reasonChain.map((item) => (
                <li key={item} className="rounded-[1.2rem] border border-[rgba(18,44,79,0.08)] bg-white/74 px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard eyebrow="下一步" title="建议的后续路径">
            <ol className="space-y-3 text-sm leading-7 text-[var(--ink-soft)]">
              {recommendationResult.nextSteps.map((item, index) => (
                <li key={item} className="rounded-[1.2rem] border border-[rgba(18,44,79,0.08)] bg-white/74 px-4 py-3">
                  {index + 1}. {item}
                </li>
              ))}
            </ol>
          </SectionCard>
        </div>

        <SectionCard eyebrow="辅助问答" title="AI 解释助手" description="以简洁问答补充解释，但仍保持正式、克制。">
          <div className="space-y-4">
            {recommendationResult.assistantQA.map((item) => (
              <div key={item.question} className="rounded-[1.35rem] border border-[rgba(18,44,79,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(247,250,255,0.88))] px-4 py-4 shadow-[0_18px_36px_rgba(18,44,79,0.06)]">
                <div className="mb-2 flex items-center gap-2 text-[var(--gov-blue-deep)]">
                  <BotMessageSquare className="size-4" />
                  <p className="font-medium text-[var(--ink-strong)]">{item.question}</p>
                </div>
                <p className="text-sm leading-6 text-[var(--ink-soft)]">{item.answer}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="flex justify-end">
        <Button onClick={() => navigate({ to: "/report" })}>
          查看材料生成结果
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  )
}
