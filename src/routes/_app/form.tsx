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
        eyebrow="诉求录入"
        title="请录入诉求信息"
        description="请补充事项标题、发生时间、所属领域与详细情况。也可以先载入参考案例，再根据实际情况调整内容。"
        highlight="信息完整 · 表达清楚 · 便于研判"
        aside={
          <div className="rounded-[1.7rem] border border-white/16 bg-[linear-gradient(180deg,rgba(7,20,40,0.97),rgba(12,32,60,0.92))] p-5 text-white shadow-[0_30px_90px_rgba(8,16,34,0.28)]">
            <StatusBadge status="info" label={mode === "guided-demo" ? "参考案例已载入" : "自行录入"} className="border-white/12 bg-white/6 text-white" />
            <p className="mt-4 text-sm leading-7 text-white/76">
              信息越完整，后续对政策边界、风险影响和处置路径的整理就越准确。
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
                  载入参考案例
                </Button>
                <Button type="submit">
                  <FilePlus2 className="size-4" />
                  提交并进入研判
                </Button>
              </div>
            </form>
          </Form>
        </SectionCard>

        <SectionCard eyebrow="辅助说明" title="录入方式" description="支持直接录入与参考案例两种方式。">
          <div className="space-y-4 text-sm leading-7 text-[var(--ink-soft)]">
            <p>当前方式：{mode === "guided-demo" ? "参考案例录入" : "自行录入"}</p>
            <p>参考案例适合快速了解平台整理逻辑，也可以在载入后继续修改具体内容。</p>
            <p>自行录入适合直接提交当前事项信息，系统会按统一结构整理后续研判内容。</p>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
