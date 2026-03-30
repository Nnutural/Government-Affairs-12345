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
import { CountUp } from "@/components/count-up"
import { MetricStrip } from "@/components/metric-strip"
import { PageIntro } from "@/components/page-intro"
import { Reveal } from "@/components/reveal"
import { SectionCard } from "@/components/section-card"
import { ShinyText } from "@/components/shiny-text"
import { SpotlightPanel } from "@/components/spotlight-panel"
import { StatusBadge } from "@/components/status-badge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useDemoStore } from "@/store/demo-store"

const capabilityCards = [
  { title: "诉求结构化预处理", icon: FileSearch, text: "自动抽取核心诉求、争议焦点与涉及主体。" },
  { title: "多智能体协同分析", icon: Network, text: "以编排 Agent 串联政策、案例、风险与评估能力。" },
  { title: "政策法规联动解释", icon: Landmark, text: "对新旧政策适用边界进行正式化梳理。" },
  { title: "历史案例参考", icon: BadgeCheck, text: "通过相似案例说明常见处置路径与沟通方式。" },
  { title: "风险与边界判断", icon: ShieldCheck, text: "强调辅助分析、需复核与热线边界意识。" },
  { title: "结论与材料整理", icon: Gavel, text: "面向群众沟通与内部流转整理正式说明和建议材料。" },
] as const

const steps = [
  "录入诉求信息或载入参考案例",
  "结构化抽取形成统一案件画像",
  "多方并行研判政策、案例、风险与成本",
  "整理为正式意见、说明内容与材料预览",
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
        eyebrow="综合受理"
        title="复杂民生诉求协同研判平台"
        description="围绕“老问题遇到新政策”的复杂事项，平台从诉求录入、结构化理解、协同研判到意见整理，形成完整、清晰、可解释的办理辅助链路。"
        highlight="结构化受理 · 协同研判 · 正式答复"
        actions={
          <>
            <Button size="lg" onClick={handleManual}>
              开始录入诉求
              <ArrowRight className="size-4" />
            </Button>
            <Button variant="outline" size="lg" onClick={handleGuidedDemo}>
              载入参考案例
            </Button>
          </>
        }
        aside={
          <div className="relative overflow-hidden rounded-[1.8rem] border border-white/16 bg-[linear-gradient(180deg,rgba(7,20,40,0.97),rgba(12,32,60,0.92))] p-5 text-white shadow-[0_30px_90px_rgba(8,16,34,0.28)]">
            <div className="absolute inset-0 gov-mesh opacity-40" />
            <div className="absolute left-1/2 top-10 h-32 w-32 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(111,163,213,0.35),rgba(111,163,213,0))]" />
            <div className="relative space-y-4">
              <StatusBadge status="running" label="平台已就绪" />
              <div className="grid gap-3">
                <MetricStrip label="办理链路" value="7 步" detail="从录入到材料整理全程连贯" accent="blue" />
                <MetricStrip label="研判能力" value="6+1" detail="编排与并行分析协同" accent="teal" />
                <MetricStrip label="响应方式" value="解释型" detail="强调依据、边界与后续路径" accent="gold" />
              </div>
            </div>
          </div>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <SectionCard
            eyebrow="定位"
            title="让复杂诉求先被看清，再被说清"
            description="平台先梳理事项脉络，再对政策边界、历史案例、风险影响和可行路径进行并行研判，帮助形成更稳妥的处理意见。"
            action={<Sparkles className="mt-1 size-5 text-[var(--gov-blue)]" />}
            tone="hero"
            className="page-accent-blue"
          >
            <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
              <div className="space-y-4 text-sm leading-7 text-[var(--ink-soft)]">
                <p>
                  面对政策口径复杂、群众关切明确、部门协同要求高的事项，平台不直接给出简单判断，而是先把问题拆开、再把依据串起来。
                </p>
                <p>
                  对外表达始终保持正式、克制与可解释，既回应群众关注点，也保留主管部门核验与裁量边界。
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[1.4rem] border border-[rgba(69,119,182,0.14)] bg-white/72 p-4">
                    <div className="mb-3 flex items-center gap-2 text-[var(--gov-blue-deep)]">
                      <BrainCircuit className="size-4" />
                      <span className="text-xs font-semibold uppercase tracking-[0.24em]">办理重点</span>
                    </div>
                    <p className="text-sm leading-6 text-[var(--ink-soft)]">不是碎片式回复，而是围绕群众诉求形成可解释的正式意见链路。</p>
                  </div>
                  <div className="rounded-[1.4rem] border border-[rgba(46,127,137,0.16)] bg-white/72 p-4">
                    <div className="mb-3 flex items-center gap-2 text-[var(--gov-teal)]">
                      <Radar className="size-4" />
                      <span className="text-xs font-semibold uppercase tracking-[0.24em]">办理气质</span>
                    </div>
                    <p className="text-sm leading-6 text-[var(--ink-soft)]">在专业可信的基础上，提升信息效率、秩序感与研判过程透明度。</p>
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
                      <span className="text-xs font-semibold uppercase tracking-[0.24em]">协同研判视图</span>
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
        </Reveal>

        <Reveal delayMs={80}>
          <SectionCard
            eyebrow="流程"
            title="从诉求进入到意见整理全程连贯"
            description="各环节之间信息不断累积，确保后续研判和答复形成统一口径。"
            className="page-accent-teal"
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
        </Reveal>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "入口方式", value: 2, detail: "直接录入或载入参考案例", suffix: " 种", tint: "page-accent-blue" },
          { label: "研判节点", value: 7, detail: "逐步沉淀完整案件画像", suffix: " 项", tint: "page-accent-teal" },
          { label: "协同能力", value: 7, detail: "多方研判后统一收束", suffix: " 路", tint: "page-accent-gold" },
          { label: "输出结果", value: 4, detail: "结论、建议、说明与材料整理", suffix: " 类", tint: "page-accent-slate" },
        ].map((item) => (
          <Reveal key={item.label} delayMs={80}>
            <div className={`rounded-[1.5rem] border border-white/70 px-5 py-5 shadow-[var(--shadow-card)] ${item.tint}`}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--gov-blue)]">{item.label}</p>
              <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[var(--ink-strong)]">
                <CountUp to={item.value} suffix={item.suffix} />
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--ink-soft)]">{item.detail}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {capabilityCards.map((item, index) => {
          const Icon = item.icon
          const accentStyles = [
            "page-accent-blue",
            "page-accent-teal",
            "page-accent-gold",
          ]
          return (
            <Reveal key={item.title} delayMs={index * 70}>
              <SpotlightPanel className="rounded-[1.75rem]">
                <SectionCard title={item.title} className={`group transition-transform duration-300 hover:-translate-y-1 ${accentStyles[index % accentStyles.length]}`}>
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
              </SpotlightPanel>
            </Reveal>
          )
        })}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <SectionCard
            eyebrow="亮点"
            title="办理过程中最重要的三件事"
            description="让信息更清楚、路径更明确、答复更稳妥。"
            className="page-accent-gold"
          >
            <div className="grid gap-3">
              {[
                "先识别问题结构，再进入多方协同研判。",
                "用统一口径组织政策、案例、风险与建议。",
                "将研判结果整理为更适合沟通和流转的正式材料。",
              ].map((item) => (
                <div key={item} className="flex gap-3 rounded-[1.2rem] border border-[rgba(18,44,79,0.08)] bg-white/76 px-4 py-3">
                  <BadgeCheck className="mt-0.5 size-4 text-[var(--gov-blue)]" />
                  <p className="text-sm leading-6 text-[var(--ink-soft)]">{item}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </Reveal>

        <Reveal delayMs={80}>
          <SectionCard
            eyebrow="能力结构"
            title="多种能力在同一界面中保持同一口径"
            description="既要有清晰的信息层次，也要在不同模块之间形成适当的视觉区分。"
            className="page-accent-slate"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: FileCog, title: "录入层", text: "帮助快速收集关键信息与附件材料。" },
                { icon: Network, title: "研判层", text: "围绕政策、案例与风险形成多方协同意见。" },
                { icon: Users, title: "沟通层", text: "把复杂判断转化为更容易理解的正式表达。" },
                { icon: Landmark, title: "整理层", text: "将结论、说明稿和建议单沉淀为材料预览。" },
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
        </Reveal>
      </section>

      <div className="flex justify-center pt-2">
        <ShinyText
          text="事项先被看清，意见才能更稳妥。"
          className="text-sm font-medium tracking-[0.24em] uppercase"
          color="rgba(31,77,143,0.72)"
          shineColor="rgba(255,255,255,1)"
        />
      </div>
    </div>
  )
}
