"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  Coffee,
  Database,
  Zap,
  Cpu,
  Leaf,
  Network,
  Cloud,
  ChevronRight,
  BookOpen,
} from "lucide-react"
import { topicGroups, type TopicGroup } from "@/lib/topics"
import { cn } from "@/lib/utils"

const iconMap: Record<string, React.ElementType> = {
  Coffee,
  Database,
  Zap,
  Cpu,
  Leaf,
  Network,
  Cloud,
}

function TopicGroupSection({ group }: { group: TopicGroup }) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(() =>
    group.topics.some((t) => pathname?.includes(t.slug))
  )
  const Icon = iconMap[group.icon] || BookOpen

  return (
    <div className="mb-1">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors",
          "hover:bg-[var(--muted-bg)]",
          isOpen
            ? "text-[var(--gray-900)]"
            : "text-[var(--gray-500)]"
        )}
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span className="flex-1 text-left">{group.name}</span>
        <ChevronRight
          className={cn(
            "h-3 w-3 transition-transform duration-200",
            isOpen && "rotate-90"
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="ml-2 border-l border-[var(--border-color)] pl-2 pt-1">
              {group.topics.map((topic) => {
                const isActive = pathname?.includes(`/${topic.slug}`)
                return (
                  <Link
                    key={topic.slug}
                    href={`/${topic.slug}`}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm no-underline transition-colors",
                      isActive
                        ? `bg-topic-light text-topic-dark font-medium topic-${topic.slug}`
                        : "text-[var(--gray-500)] hover:text-[var(--gray-900)] hover:bg-[var(--muted-bg)]"
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full shrink-0",
                        isActive ? "bg-topic" : "bg-[var(--gray-300)]"
                      )}
                      style={
                        isActive
                          ? undefined
                          : undefined
                      }
                    />
                    <span className="truncate">{topic.name}</span>
                  </Link>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 overflow-y-auto border-r border-[var(--border-color)] bg-[var(--surface)] p-4 lg:block">
      {/* Logo */}
      <Link
        href="/"
        className="mb-6 flex items-center gap-2 px-3 no-underline"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--gray-900)] text-white">
          <Coffee className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-bold text-[var(--gray-900)] leading-tight m-0">
            Java Prep
          </p>
          <p className="text-[10px] text-[var(--gray-400)] m-0">
            1,194 topics
          </p>
        </div>
      </Link>

      {/* Topic Groups */}
      <nav className="space-y-1">
        {topicGroups.map((group) => (
          <TopicGroupSection key={group.slug} group={group} />
        ))}
      </nav>
    </aside>
  )
}
