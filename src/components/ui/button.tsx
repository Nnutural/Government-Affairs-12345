import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive active:scale-[0.985]",
  {
    variants: {
      variant: {
        default:
          "border border-[rgba(31,77,143,0.32)] bg-[linear-gradient(135deg,rgba(31,77,143,0.98),rgba(69,119,182,0.94))] text-white shadow-[0_16px_30px_rgba(26,76,132,0.22)] hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(26,76,132,0.28)]",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border border-[rgba(69,119,182,0.18)] bg-white/80 text-[var(--ink-strong)] shadow-[0_12px_28px_rgba(18,44,79,0.08)] backdrop-blur-sm hover:-translate-y-0.5 hover:border-[rgba(69,119,182,0.3)] hover:bg-white",
        secondary:
          "border border-white/25 bg-[rgba(9,20,39,0.82)] text-white shadow-[0_18px_36px_rgba(8,16,34,0.22)] hover:-translate-y-0.5 hover:bg-[rgba(9,20,39,0.9)]",
        ghost:
          "text-[var(--gov-blue-deep)] hover:bg-[rgba(69,119,182,0.08)] hover:text-[var(--gov-blue-deep)] dark:hover:bg-accent/50",
        link: "text-[var(--gov-blue)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2.5 has-[>svg]:px-3.5",
        sm: "h-9 rounded-lg gap-1.5 px-3.5 has-[>svg]:px-3",
        lg: "h-12 rounded-xl px-7 text-[15px] has-[>svg]:px-5",
        icon: "size-10",
        "icon-sm": "size-9",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
