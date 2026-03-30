import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router"
import { PageIntro } from "@/components/page-intro"
import { SectionCard } from "@/components/section-card"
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
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <SectionCard title="给市民的正式结论">
            <p className="text-sm leading-7 text-muted-foreground">
              {recommendationResult.officialConclusion}
            </p>
          </SectionCard>

          <SectionCard title="为什么这样建议">
            <ul className="space-y-3 text-sm leading-7 text-muted-foreground">
              {recommendationResult.reasonChain.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="建议的后续路径">
            <ol className="space-y-3 text-sm leading-7 text-muted-foreground">
              {recommendationResult.nextSteps.map((item, index) => (
                <li key={item}>
                  {index + 1}. {item}
                </li>
              ))}
            </ol>
          </SectionCard>
        </div>

        <SectionCard title="AI 解释助手" description="以简洁问答补充解释，但仍保持正式、克制。">
          <div className="space-y-4">
            {recommendationResult.assistantQA.map((item) => (
              <div key={item.question} className="rounded-2xl border border-border/60 bg-background px-4 py-3">
                <p className="font-medium text-foreground">{item.question}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.answer}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="flex justify-end">
        <Button className="bg-[#1f4d45] hover:bg-[#163b35]" onClick={() => navigate({ to: "/report" })}>
          查看材料生成结果
        </Button>
      </div>
    </div>
  )
}
