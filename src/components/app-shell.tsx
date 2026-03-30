import { Link, Outlet, useRouterState } from "@tanstack/react-router"
import { Home, LayoutTemplate, LibraryBig, Sparkles } from "lucide-react"
import { appConfig } from "@/config/app"
import { cn } from "@/lib/utils"

const navItems = [
  { to: "/", label: "首页", icon: Home },
  { to: "/form", label: "诉求填写", icon: LayoutTemplate },
  { to: "/agents", label: "智能分析", icon: Sparkles },
  { to: "/report", label: "材料输出", icon: LibraryBig },
] as const

export function AppShell() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f3f5ef_0%,#fbfbf8_32%,#f5f2ea_100%)] text-foreground">
      <header className="border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
              Gov Demo System
            </p>
            <h1 className="font-serif text-2xl font-semibold text-[#16322d]">
              {appConfig.name}
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              {appConfig.subtitle}
            </p>
          </div>
          <nav className="flex gap-2 rounded-full border bg-background/80 p-1.5 shadow-sm">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-[#1f4d45] text-white"
                      : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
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

      <main className="mx-auto max-w-7xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
