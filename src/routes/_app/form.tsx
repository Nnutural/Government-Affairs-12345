import { zodResolver } from "@hookform/resolvers/zod"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { FilePlus2, Wand2 } from "lucide-react"
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { PageIntro } from "@/components/page-intro"
import { SectionCard } from "@/components/section-card"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useDemoStore } from "@/store/demo-store"

const formSchema = z.object({
  title: z.string().min(1, "请完善诉求标题"),
  region: z.string().min(1, "请填写地区"),
  time: z.string().min(1, "请填写时间"),
  category: z.string().min(1, "请填写领域"),
  description: z.string().min(1, "请完善详细描述"),
  attachments: z.array(z.string()),
})

type FormValues = z.infer<typeof formSchema>

export const Route = createFileRoute("/_app/form")({
  component: FormPage,
})

function FormPage() {
  const navigate = useNavigate()
  const { formData, mode, hydrateDemoCase, submitForm } = useDemoStore()
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      region: "",
      time: "",
      category: "",
      description: "",
      attachments: [],
    },
  })

  useEffect(() => {
    if (formData) {
      form.reset(formData)
    }
  }, [form, formData])

  const handleFillDemo = async () => {
    const demo = await hydrateDemoCase()
    form.reset(demo)
  }

  const onSubmit = async (values: FormValues) => {
    await submitForm(values)
    await navigate({ to: "/preprocess" })
  }

  return (
    <div className="space-y-8">
      <PageIntro
        eyebrow="页面 2 / 诉求填写"
        title="请录入诉求信息"
        description="页面模拟真实诉求录入场景，支持手动填写与示例案例一键填充。当前只做前端演示所需的基础校验与本地状态保存。"
        highlight="成熟政务平台入口"
        aside={
          <div className="rounded-[1.7rem] border border-white/16 bg-[linear-gradient(180deg,rgba(7,20,40,0.97),rgba(12,32,60,0.92))] p-5 text-white shadow-[0_30px_90px_rgba(8,16,34,0.28)]">
            <StatusBadge status="info" label={mode === "guided-demo" ? "示例案例模式" : "手动填写模式"} className="border-white/12 bg-white/6 text-white" />
            <p className="mt-4 text-sm leading-7 text-white/76">
              保持真实诉求录入的稳重感，同时增强入口按钮、表单层次和侧边提示区的专业观感。
            </p>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <SectionCard eyebrow="录入区" title="诉求表单" description="标题与详细描述为必填项。">
          <Form {...form}>
            <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>标题</FormLabel>
                    <FormControl>
                      <Input placeholder="请输入诉求标题" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid gap-5 md:grid-cols-3">
                <FormField
                  control={form.control}
                  name="region"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>地区</FormLabel>
                      <FormControl>
                        <Input placeholder="地区" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="time"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>时间</FormLabel>
                      <FormControl>
                        <Input placeholder="YYYY-MM-DD" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>领域</FormLabel>
                      <FormControl>
                        <Input placeholder="事项领域" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>详细描述</FormLabel>
                    <FormControl>
                      <Textarea
                        className="min-h-48"
                        placeholder="请描述政策背景、当前困难、诉求目标等关键信息"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex flex-wrap gap-3">
                <Button type="button" variant="outline" onClick={handleFillDemo}>
                  <Wand2 className="size-4" />
                  示例案例一键填充
                </Button>
                <Button type="submit">
                  <FilePlus2 className="size-4" />
                  开始智能分析
                </Button>
              </div>
            </form>
          </Form>
        </SectionCard>

        <SectionCard eyebrow="辅助说明" title="当前模式" description="根据 PRD，统一支持两种进入方式。">
          <div className="space-y-4 text-sm leading-7 text-[var(--ink-soft)]">
            <p>当前模式：{mode === "guided-demo" ? "示例案例模式" : "手动填写模式"}</p>
            <p>示例案例模式下，系统会自动填充预置案例，方便答辩演示快速进入后续链路。</p>
            <p>手动填写模式下，即使内容变化，后续仍采用统一的 mock 分析逻辑进行结构化展示。</p>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
