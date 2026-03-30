import { createFileRoute, useNavigate } from "@tanstack/react-router"
import {
  ArrowRight,
  BadgeCheck,
  BrainCircuit,
  FileCog,
  FileSearch,
  Gavel,
  Landmark,
  MoveRight,
  Network,
  Radar,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react"
import { MetricStrip } from "@/components/metric-strip"
import { PageIntro } from "@/components/page-intro"
import { SectionCard } from "@/components/section-card"
import { StatusBadge } from "@/components/status-badge"
import { Badge } from "@/components/ui/badge"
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

const steps = [
  "诉求录入与示例案例秒级进入",
  "结构化抽取形成统一案件画像",
  "多智能体并行分析政策、案例、风险与成本",
  "输出正式化结论、解释链与交付材料",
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
        highlight="政务可信 + 智能分析 + 答辩展示"
        actions={
          <>
            <Button size="lg" onClick={handleManual}>
              立即提交诉求
              <ArrowRight className="size-4" />
            </Button>
            <Button variant="outline" size="lg" onClick={handleGuidedDemo}>
              一键体验示例案例
            </Button>
          </>
        }
        aside={
          <div className="relative overflow-hidden rounded-[1.8rem] border border-white/16 bg-[linear-gradient(180deg,rgba(7,20,40,0.97),rgba(12,32,60,0.92))] p-5 text-white shadow-[0_30px_90px_rgba(8,16,34,0.28)]">
            <div className="absolute inset-0 gov-mesh opacity-40" />
            <div className="absolute left-1/2 top-10 h-32 w-32 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(111,163,213,0.35),rgba(111,163,213,0))]" />
            <div className="relative space-y-4">
              <StatusBadge status="running" label="演示链路已就绪" />
              <div className="grid gap-3">
                <MetricStrip label="页面链路" value="7 页" detail="完整展示闭环" accent="blue" />
                <MetricStrip label="Agent 能力" value="6+1" detail="编排与并行分析协同" accent="teal" />
                <MetricStrip label="演示目标" value="成品级" detail="答辩现场一眼能懂且觉得高级" accent="gold" />
              </div>
            </div>
          </div>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <SectionCard
          eyebrow="定位"
          title="更像成熟产品首页，而不是普通说明页"
          description="围绕 upstream 现成设计语言和交互动效，突出正式、清晰、可信的政务智能观感。"
          action={<Sparkles className="mt-1 size-5 text-[var(--gov-blue)]" />}
          tone="hero"
        >
          <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
            <div className="space-y-4 text-sm leading-7 text-[var(--ink-soft)]">
              <p>
                本系统重点向评委展示：政务热线类事项可以从“简单流转”升级为“分析、建议、解释、预评估”的完整链路。
              </p>
              <p>
                所有演示数据均由前端本地 mock 驱动，突出多智能体协同过程、正式化结论表达和政务边界感。
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1.4rem] border border-[rgba(69,119,182,0.14)] bg-white/72 p-4">
                  <div className="mb-3 flex items-center gap-2 text-[var(--gov-blue-deep)]">
                    <BrainCircuit className="size-4" />
                    <span className="text-xs font-semibold uppercase tracking-[0.24em]">展示重点</span>
                  </div>
                  <p className="text-sm leading-6 text-[var(--ink-soft)]">不是机器人问答，而是可解释、可汇报、可交付的正式分析链路。</p>
                </div>
                <div className="rounded-[1.4rem] border border-[rgba(46,127,137,0.16)] bg-white/72 p-4">
                  <div className="mb-3 flex items-center gap-2 text-[var(--gov-teal)]">
                    <Radar className="size-4" />
                    <span className="text-xs font-semibold uppercase tracking-[0.24em]">视觉目标</span>
                  </div>
                  <p className="text-sm leading-6 text-[var(--ink-soft)]">既有政务正式感，也有轻量科技感，适合公开答辩演示。</p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[1.6rem] border border-[rgba(69,119,182,0.16)] bg-[linear-gradient(180deg,rgba(248,251,255,0.95),rgba(238,245,255,0.88))] p-5">
              <div className="absolute inset-0 gov-grid opacity-45" />
              <div className="absolute left-8 top-8 h-16 w-16 rounded-2xl border border-[rgba(69,119,182,0.16)] bg-white/70 shadow-[0_20px_45px_rgba(26,76,132,0.08)]" />
              <div className="absolute right-8 top-16 h-20 w-20 rounded-full border border-[rgba(46,127,137,0.18)] bg-[rgba(46,127,137,0.08)]" />
              <div className="absolute bottom-8 left-10 h-2 w-24 rounded-full bg-[linear-gradient(90deg,rgba(31,77,143,0.92),rgba(111,163,213,0.24))]" />
              <div className="absolute bottom-12 right-12 h-2 w-32 rounded-full bg-[linear-gradient(90deg,rgba(46,127,137,0.9),rgba(128,198,205,0.18))]" />
              <div className="relative flex h-full min-h-[240px] items-end">
                <div className="w-full rounded-[1.4rem] border border-[rgba(18,44,79,0.08)] bg-white/80 p-4 shadow-[0_20px_45px_rgba(18,44,79,0.08)] backdrop-blur-sm">
                  <div className="mb-3 flex items-center gap-2 text-[var(--gov-blue-deep)]">
                    <Network className="size-4" />
                    <span className="text-xs font-semibold uppercase tracking-[0.24em]">协同分析视图</span>
                  </div>
                  <div className="grid gap-3">
                    {["诉求理解", "政策核验", "案例参考", "建议生成"].map((item, index) => (
                      <div key={item} className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(69,119,182,0.18)] bg-[rgba(69,119,182,0.08)] text-sm font-semibold text-[var(--gov-blue-deep)]">
                          {index + 1}
                        </div>
                        <div className="h-px flex-1 bg-[linear-gradient(90deg,rgba(69,119,182,0.5),rgba(69,119,182,0.08))]" />
                        <p className="w-24 text-sm font-medium text-[var(--ink-strong)]">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="流程"
          title="7 个页面串联完整答辩路径"
          description="每一页都承担明确的展示角色，从问题进入到成品输出逐步收束。"
        >
          <div className="space-y-3">
            {steps.map((item, index) => (
              <div key={item} className="flex items-center gap-4 rounded-[1.25rem] border border-[rgba(18,44,79,0.08)] bg-white/74 px-4 py-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(31,77,143,0.96),rgba(69,119,182,0.78))] text-sm font-semibold text-white shadow-[0_16px_28px_rgba(26,76,132,0.18)]">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[var(--ink-strong)]">{item}</p>
                </div>
                <MoveRight className="size-4 text-[var(--gov-blue)]" />
              </div>
            ))}
          </div>
        </SectionCard>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "演示模式", value: "双模式入口", detail: "手动填写 + 示例案例" },
          { label: "分析表达", value: "正式结论", detail: "强调解释链与需复核边界" },
          { label: "协同方式", value: "多 Agent", detail: "并行分析后统一收束" },
          { label: "交付形态", value: "结果成品", detail: "可汇报材料与说明稿预览" },
        ].map((item) => (
          <div key={item.label} className="rounded-[1.5rem] border border-white/70 bg-white/76 px-5 py-5 shadow-[var(--shadow-card)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--gov-blue)]">{item.label}</p>
            <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[var(--ink-strong)]">{item.value}</p>
            <p className="mt-2 text-sm leading-6 text-[var(--ink-soft)]">{item.detail}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {capabilityCards.map((item) => {
          const Icon = item.icon
          return (
            <SectionCard key={item.title} title={item.title} className="group transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-start gap-4">
                <div className="rounded-[1.2rem] border border-[rgba(69,119,182,0.14)] bg-[linear-gradient(180deg,rgba(245,249,255,0.98),rgba(236,244,255,0.9))] p-3 text-[var(--gov-blue-deep)] shadow-[0_18px_32px_rgba(26,76,132,0.08)]">
                  <Icon className="size-5" />
                </div>
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <Badge variant="outline">{item.title}</Badge>
                  </div>
                  <p className="text-sm leading-6 text-[var(--ink-soft)]">{item.text}</p>
                </div>
              </div>
            </SectionCard>
          )
        })}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <SectionCard
          eyebrow="亮点"
          title="答辩现场最容易被注意到的系统特质"
          description="通过更成熟的排版、节制的高级动效和统一卡片层级，让页面第一眼就摆脱普通后台感。"
        >
          <div className="grid gap-3">
            {[
              "首屏具有明显产品感和场景感，而非说明文档感。",
              "多智能体页以动态节点、状态高亮和信息流动感构成视觉高潮。",
              "结果页和材料页强调“正式系统结论”与“交付成品完成”的氛围。",
            ].map((item) => (
              <div key={item} className="flex gap-3 rounded-[1.2rem] border border-[rgba(18,44,79,0.08)] bg-white/76 px-4 py-3">
                <BadgeCheck className="mt-0.5 size-4 text-[var(--gov-blue)]" />
                <p className="text-sm leading-6 text-[var(--ink-soft)]">{item}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="资源复用"
          title="遵循胶水编程，不从零发明视觉体系"
          description="页面表达优先借鉴上游材料中的成熟视觉语法，再写最小胶水层完成落地。"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { icon: FileCog, title: "基础 UI", text: "沿用 shadcn 组件结构并统一高级视觉 token。" },
              { icon: Network, title: "展示语法", text: "参考 react-bits 的 bento、光效、信息流表达。" },
              { icon: Users, title: "审美约束", text: "遵循 impeccable 与 taste-skill 的克制、高级、统一。" },
              { icon: Landmark, title: "产品气质", text: "确保仍然保留政务正式感与可信表达边界。" },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="rounded-[1.3rem] border border-[rgba(18,44,79,0.08)] bg-white/72 p-4">
                  <Icon className="size-5 text-[var(--gov-blue)]" />
                  <p className="mt-3 text-sm font-semibold text-[var(--ink-strong)]">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--ink-soft)]">{item.text}</p>
                </div>
              )
            })}
          </div>
        </SectionCard>
      </section>
    </div>
  )
}
