import { createFileRoute, useNavigate } from "@tanstack/react-router"
import {
  ArrowRight,
  BadgeCheck,
  FileSearch,
  Gavel,
  Landmark,
  Network,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import { PageIntro } from "@/components/page-intro"
import { SectionCard } from "@/components/section-card"
import { Button } from "@/components/ui/button"
import { useDemoStore } from "@/store/demo-store"

const capabilityCards = [
  { title: "诉求结构化预处理", icon: FileSearch, text: "自动抽取核心诉求、争议焦点与涉及主体。" },
  { title: "多智能体协同分析", icon: Network, text: "以编排 Agent 串联政策、案例、风险与评估能力。" },
  { title: "政策法规联动解释", icon: Landmark, text: "对新旧政策适用边界进行正式化展示。" },
  { title: "历史案例参考", icon: BadgeCheck, text: "通过相似案例说明常见处置路径与沟通方式。" },
  { title: "风险与边界判断", icon: ShieldCheck, text: "强调辅助分析、需复核与热线边界意识。" },
  { title: "结论与材料生成", icon: Gavel, text: "面向市民输出正式说明、建议路径与材料预览。" },
] as const

export const Route = createFileRoute("/_app/")({
  component: HomePage,
})

function HomePage() {
  const navigate = useNavigate()
  const { setMode, hydrateDemoCase, resetDemo } = useDemoStore()

  const handleGuidedDemo = async () => {
    resetDemo()
    setMode("guided-demo")
    await hydrateDemoCase()
    await navigate({ to: "/form" })
  }

  const handleManual = async () => {
    resetDemo()
    setMode("manual")
    await navigate({ to: "/form" })
  }

  return (
    <div className="space-y-8">
      <PageIntro
        eyebrow="里程碑 M1 / M2"
        title="面向复杂民生诉求的解释型政务智能展示"
        description="系统围绕“老问题撞上新政策”的复杂事项，展示从诉求录入、结构化理解、多智能体协同分析，到结论解释与材料生成的完整演示闭环。"
      />

      <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <SectionCard
          title="系统定位"
          description="不是聊天机器人，也不是后台审批系统，而是一个高保真前端演示成品。"
          action={<Sparkles className="mt-1 size-5 text-[#1f4d45]" />}
        >
          <div className="space-y-4 text-sm leading-7 text-muted-foreground">
            <p>
              本系统重点向评委展示：政务热线类事项可以从“简单流转”升级为“分析、建议、解释、预评估”的完整链路。
            </p>
            <p>
              所有演示数据均由前端本地 mock 驱动，突出多智能体协同过程、正式化结论表达和政务边界感。
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button onClick={handleManual} className="bg-[#1f4d45] hover:bg-[#163b35]">
                立即提交诉求
                <ArrowRight className="size-4" />
              </Button>
              <Button variant="outline" onClick={handleGuidedDemo}>
                一键体验示例案例
              </Button>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="流程总览"
          description="7 个页面串联完整答辩路径。"
        >
          <ol className="space-y-3 text-sm text-muted-foreground">
            <li>1. 首页与智能入口</li>
            <li>2. 诉求填写页</li>
            <li>3. 诉求预处理页</li>
            <li>4. 多智能体协同分析页</li>
            <li>5. 分析结果总览页</li>
            <li>6. 处置建议与解释页</li>
            <li>7. 材料生成与结论输出页</li>
          </ol>
        </SectionCard>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {capabilityCards.map((item) => {
          const Icon = item.icon
          return (
            <SectionCard key={item.title} title={item.title}>
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-[#e7efe9] p-3 text-[#1f4d45]">
                  <Icon className="size-5" />
                </div>
                <p className="text-sm leading-6 text-muted-foreground">{item.text}</p>
              </div>
            </SectionCard>
          )
        })}
      </section>
    </div>
  )
}
