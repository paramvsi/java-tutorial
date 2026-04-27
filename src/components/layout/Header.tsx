"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Sun, Moon, Search, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

export function Header({
  onMenuToggle,
  menuOpen,
}: {
  onMenuToggle: () => void
  menuOpen: boolean
}) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-color)] bg-[var(--bg)]/80 backdrop-blur-md">
      <div className="flex h-14 items-center justify-between px-4 lg:px-6">
        {/* Mobile menu toggle */}
        <button
          onClick={onMenuToggle}
          className="rounded-md p-2 text-[var(--gray-500)] hover:bg-[var(--muted-bg)] hover:text-[var(--gray-900)] lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Search trigger */}
        <button
          className={cn(
            "flex items-center gap-2 rounded-lg border border-[var(--border-color)] px-3 py-1.5 text-sm text-[var(--gray-400)] transition-colors",
            "hover:border-[var(--gray-300)] hover:text-[var(--gray-600)]",
            "w-full max-w-xs lg:max-w-sm"
          )}
          onClick={() => {
            // Will be wired to cmdk command palette
            document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }))
          }}
        >
          <Search className="h-4 w-4" />
          <span className="flex-1 text-left">Search topics...</span>
          <kbd className="hidden rounded border border-[var(--border-color)] px-1.5 py-0.5 text-[10px] font-mono text-[var(--gray-400)] sm:inline-block">
            Cmd+K
          </kbd>
        </button>

        {/* Theme toggle */}
        {mounted && (
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-md p-2 text-[var(--gray-500)] hover:bg-[var(--muted-bg)] hover:text-[var(--gray-900)]"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>
        )}
      </div>
    </header>
  )
}
