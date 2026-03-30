import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router"
import { useEffect } from "react"
import { PageIntro } from "@/components/page-intro"
import { SectionCard } from "@/components/section-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="原始诉求" description="保留市民提交内容的原始表达。">
          <div className="space-y-4 text-sm leading-7 text-muted-foreground">
            <p><span className="font-medium text-foreground">标题：</span>{formData.title}</p>
            <p><span className="font-medium text-foreground">地区：</span>{formData.region}</p>
            <p><span className="font-medium text-foreground">时间：</span>{formData.time}</p>
            <p><span className="font-medium text-foreground">领域：</span>{formData.category}</p>
            <p><span className="font-medium text-foreground">详细描述：</span>{formData.description}</p>
          </div>
        </SectionCard>

        <SectionCard title="结构化提取结果" description="已进入深度分析前的统一整理阶段。">
          <div className="space-y-4 text-sm leading-7 text-muted-foreground">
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
              <p className="font-medium text-foreground">时间链条</p>
              <ul className="mt-2 space-y-2">
                {structuredResult.timeline.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="flex justify-end">
        <Button className="bg-[#1f4d45] hover:bg-[#163b35]" onClick={() => navigate({ to: "/agents" })}>
          进入多智能体协同分析
        </Button>
      </div>
    </div>
  )
}
