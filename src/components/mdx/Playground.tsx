"use client"

import { useState, useCallback } from "react"
import { Copy, Check, Code2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface PlaygroundProps {
  code: string
  title?: string
  description?: string
}

export function Playground({ code, title, description }: PlaygroundProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [code])

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[var(--border-color)]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--border-color)] bg-[var(--muted-bg)] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-topic" />
          {title ? (
            <span className="text-sm font-medium text-[var(--gray-900)]">
              {title}
            </span>
          ) : (
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--gray-400)]">
              Java
            </span>
          )}
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-[var(--gray-500)] transition-colors hover:bg-[var(--card-bg)] hover:text-[var(--gray-700)]"
          title="Copy code"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-success" />
              <span className="text-success">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {description && (
        <div className="border-b border-[var(--border-color)] bg-[var(--muted-bg)] px-4 py-2">
          <p className="m-0 text-xs text-[var(--gray-500)]">{description}</p>
        </div>
      )}

      {/* Code Display */}
      <pre
        className={cn(
          "m-0 overflow-x-auto px-4 py-4 font-mono text-sm leading-relaxed",
          "bg-[var(--card-bg)] text-[var(--gray-800)]"
        )}
      >
        <code>{code}</code>
      </pre>
    </div>
  )
}
