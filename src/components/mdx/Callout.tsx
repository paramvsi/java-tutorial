"use client"

import { Info, AlertTriangle, CheckCircle, XCircle, Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"

const variants = {
  info: {
    icon: Info,
    className: "callout-info",
    iconColor: "text-info",
    titleColor: "text-blue-700 dark:text-blue-400",
  },
  warning: {
    icon: AlertTriangle,
    className: "callout-warning",
    iconColor: "text-warning",
    titleColor: "text-amber-700 dark:text-amber-400",
  },
  success: {
    icon: CheckCircle,
    className: "callout-success",
    iconColor: "text-success",
    titleColor: "text-emerald-700 dark:text-emerald-400",
  },
  error: {
    icon: XCircle,
    className: "callout-error",
    iconColor: "text-error",
    titleColor: "text-red-700 dark:text-red-400",
  },
  tip: {
    icon: Lightbulb,
    className: "callout-tip",
    iconColor: "text-topic",
    titleColor: "text-topic-dark",
  },
}

interface CalloutProps {
  type?: keyof typeof variants
  title?: string
  children: React.ReactNode
}

export function Callout({ type = "info", title, children }: CalloutProps) {
  const variant = variants[type]
  const Icon = variant.icon

  return (
    <div className={cn("callout", variant.className)}>
      <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", variant.iconColor)} />
      <div className="flex-1 min-w-0">
        {title && (
          <p className={cn("m-0 text-sm font-semibold", variant.titleColor)}>
            {title}
          </p>
        )}
        <div className="text-sm leading-relaxed [&>p:last-child]:mb-0">
          {children}
        </div>
      </div>
    </div>
  )
}
