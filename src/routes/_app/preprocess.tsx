import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router"
import { ArrowRight, ScanText } from "lucide-react"
import { useEffect } from "react"
import { PageIntro } from "@/components/page-intro"
import { SectionCard } from "@/components/section-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/status-badge"
import { useDemoStore } from "@/store/demo-store"

export const Route = createFileRoute("/_app/preprocess")({
  beforeLoad: () => {
    const store = useDemoStore.getState()
    if (!store.formData) {
      throw redirect({ to: "/form" })
    }
  },
  component: PreprocessPage,
})

function PreprocessPage() {
  const navigate = useNavigate()
  const { formData, structuredResult, loadStructuredResult, loadAnalysisArtifacts } =
    useDemoStore()

  useEffect(() => {
    if (!structuredResult) {
      void loadStructuredResult()
    }
    void loadAnalysisArtifacts()
  }, [structuredResult, loadStructuredResult, loadAnalysisArtifacts])

  if (!formData || !structuredResult) {
    return null
  }

  return (
    <div className="space-y-8">
      <PageIntro
        eyebrow="页面 3 / 诉求预处理"
        title="系统已完成诉求结构化提取"
        description="此页重点展示系统对原始诉求的结构化理解能力。所有结果由前端 mock 数据生成，但保持正式系统的表达风格与版式。"
        highlight="进入深度分析前的统一整理"
        aside={
          <div className="rounded-[1.7rem] border border-white/16 bg-[linear-gradient(180deg,rgba(7,20,40,0.97),rgba(12,32,60,0.92))] p-5 text-white shadow-[0_30px_90px_rgba(8,16,34,0.28)]">
            <StatusBadge status="done" label="预处理完成" className="border-white/12 bg-white/6 text-white" />
            <p className="mt-4 text-sm leading-7 text-white/76">
              当前结果展示为系统对原始诉求的结构化理解，为后续多智能体分析提供统一的案件画像。
            </p>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard eyebrow="原始输入" title="原始诉求" description="保留市民提交内容的原始表达。">
          <div className="space-y-4 text-sm leading-7 text-[var(--ink-soft)]">
            <p><span className="font-medium text-foreground">标题：</span>{formData.title}</p>
            <p><span className="font-medium text-foreground">地区：</span>{formData.region}</p>
            <p><span className="font-medium text-foreground">时间：</span>{formData.time}</p>
            <p><span className="font-medium text-foreground">领域：</span>{formData.category}</p>
            <p><span className="font-medium text-foreground">详细描述：</span>{formData.description}</p>
          </div>
        </SectionCard>

        <SectionCard eyebrow="结构化结果" title="结构化提取结果" description="已进入深度分析前的统一整理阶段。">
          <div className="space-y-4 text-sm leading-7 text-[var(--ink-soft)]">
            <p><span className="font-medium text-foreground">核心诉求：</span>{structuredResult.coreDemand}</p>
            <p><span className="font-medium text-foreground">事项识别：</span>{structuredResult.matterType}</p>
            <p><span className="font-medium text-foreground">争议焦点：</span>{structuredResult.conflictPoint}</p>
            <p><span className="font-medium text-foreground">涉及主体：</span>{structuredResult.subjects.join("、")}</p>
            <p><span className="font-medium text-foreground">初步分类：</span>{structuredResult.initialClassification}</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">复杂度：{structuredResult.complexity}</Badge>
              <Badge variant="outline">
                {structuredResult.needDeepAnalysis ? "需深度分析" : "常规处理"}
              </Badge>
            </div>
            <div>
              <div className="mb-2 flex items-center gap-2 text-[var(--gov-blue-deep)]">
                <ScanText className="size-4" />
                <p className="font-medium text-foreground">时间链条</p>
              </div>
              <ul className="mt-2 space-y-2">
                {structuredResult.timeline.map((item) => (
                  <li key={item} className="rounded-[1rem] border border-[rgba(18,44,79,0.08)] bg-white/74 px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="flex justify-end">
        <Button onClick={() => navigate({ to: "/agents" })}>
          进入多智能体协同分析
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  )
}
