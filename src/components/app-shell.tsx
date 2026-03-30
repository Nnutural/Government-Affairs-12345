import { Link, Outlet, useRouterState } from "@tanstack/react-router"
import { Home, LayoutTemplate, LibraryBig, ScanSearch, Sparkles } from "lucide-react"
import { appConfig } from "@/config/app"
import { cn } from "@/lib/utils"
import { AmbientBackdrop } from "@/components/ambient-backdrop"

const navItems = [
  { to: "/", label: "首页", icon: Home },
  { to: "/form", label: "诉求填写", icon: LayoutTemplate },
  { to: "/agents", label: "智能分析", icon: Sparkles },
  { to: "/report", label: "材料输出", icon: LibraryBig },
] as const

export function AppShell() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  return (
    <div className="min-h-screen text-foreground">
      <AmbientBackdrop />

      <header className="sticky top-0 z-40 border-b border-white/50 bg-[rgba(249,252,255,0.76)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-6 py-5">
          <div className="flex items-center gap-4">
            <div className="glass-panel flex h-13 w-13 items-center justify-center rounded-[1.2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(238,244,253,0.74))]">
              <ScanSearch className="size-5 text-[var(--gov-blue)]" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[var(--gov-blue)]/70">
                Gov Intelligence Demo
              </p>
              <h1 className="text-xl font-semibold tracking-[-0.03em] text-[var(--gov-navy)]">
                {appConfig.name}
              </h1>
              <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                {appConfig.subtitle}
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <div className="rounded-full border border-[rgba(31,77,143,0.12)] bg-white/70 px-4 py-2 text-xs font-medium text-muted-foreground shadow-[0_8px_24px_rgba(16,43,82,0.06)]">
              <span className="mr-2 font-semibold text-[var(--gov-blue)]">模式</span>
              答辩演示 / 单案例主线
            </div>
            <div className="rounded-full border border-[rgba(46,127,137,0.16)] bg-white/70 px-4 py-2 text-xs font-medium text-muted-foreground shadow-[0_8px_24px_rgba(16,43,82,0.06)]">
              <span className="mr-2 font-semibold text-[var(--gov-teal)]">状态</span>
              智能分析就绪
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              产品导航
            </p>
          </div>
          <nav className="glass-panel flex gap-2 rounded-full border border-white/70 bg-white/58 p-1.5 shadow-[0_12px_36px_rgba(16,43,82,0.08)]">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-300",
                    active
                      ? "bg-[linear-gradient(135deg,var(--gov-blue),#3f74b6)] text-white shadow-[0_12px_28px_rgba(31,77,143,0.25)]"
                      : "text-muted-foreground hover:bg-white/80 hover:text-[var(--gov-navy)]",
                  )}
                >
                  <Icon className="size-4" />
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-6 py-8">
        <div key={pathname} className="page-transition">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
