import Link from "next/link"
import {
  Coffee,
  Database,
  Zap,
  Cpu,
  Leaf,
  Network,
  Cloud,
  BookOpen,
  ArrowRight,
} from "lucide-react"
import { topicGroups } from "@/lib/topics"
import { topicColors, type TopicKey } from "@/design-system/tokens"

const iconMap: Record<string, React.ElementType> = {
  Coffee,
  Database,
  Zap,
  Cpu,
  Leaf,
  Network,
  Cloud,
}

export default function HomePage() {
  const totalTopics = topicGroups.reduce(
    (acc, g) => acc + g.topics.length,
    0
  )

  return (
    <div className="mx-auto max-w-5xl">
      {/* Hero Section */}
      <section className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Master Java Interviews
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--gray-500)]">
          {totalTopics} topics across {topicGroups.length} categories.
          Interactive quizzes, flashcards, runnable code, and progress tracking
          — everything you need in one place.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--muted-bg)] px-3 py-1 text-xs font-medium text-[var(--gray-600)]">
            <BookOpen className="h-3 w-3" /> 1,194 Topics
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--muted-bg)] px-3 py-1 text-xs font-medium text-[var(--gray-600)]">
            <Zap className="h-3 w-3" /> Interactive Code
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--muted-bg)] px-3 py-1 text-xs font-medium text-[var(--gray-600)]">
            <Database className="h-3 w-3" /> Quizzes & Flashcards
          </span>
        </div>
      </section>

      {/* Topic Group Grid */}
      <section>
        <h2 className="mb-6 text-xl font-semibold">All Categories</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topicGroups.map((group) => {
            const Icon = iconMap[group.icon] || BookOpen
            const firstTopic = group.topics[0]
            const colors = topicColors[firstTopic.slug]

            return (
              <div
                key={group.slug}
                className="group rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 transition-all hover:border-[var(--gray-300)] hover:shadow-md"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-lg"
                    style={{ background: colors.light, color: colors.primary }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--gray-900)] m-0">
                      {group.name}
                    </h3>
                    <p className="text-xs text-[var(--gray-400)] m-0">
                      {group.topics.length} topics
                    </p>
                  </div>
                </div>

                <div className="space-y-1">
                  {group.topics.map((topic) => {
                    const tc = topicColors[topic.slug]
                    return (
                      <Link
                        key={topic.slug}
                        href={`/${topic.slug}`}
                        className="flex items-center justify-between rounded-md px-2 py-1.5 text-sm text-[var(--gray-600)] no-underline transition-colors hover:bg-[var(--muted-bg)] hover:text-[var(--gray-900)]"
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ background: tc.primary }}
                          />
                          {topic.name}
                        </span>
                        <ArrowRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-50" />
                      </Link>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
