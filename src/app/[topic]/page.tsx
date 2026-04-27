import Link from "next/link"
import { notFound } from "next/navigation"
import { allLessons } from "contentlayer/generated"
import { topicGroups } from "@/lib/topics"
import { topicColors, type TopicKey } from "@/design-system/tokens"
import { Clock, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface PageProps {
  params: Promise<{ topic: string }>
}

export async function generateStaticParams() {
  const slugs = topicGroups.flatMap((g) => g.topics.map((t) => t.slug))
  return slugs.map((topic) => ({ topic }))
}

export default async function TopicPage({ params }: PageProps) {
  const { topic } = await params
  const topicKey = topic as TopicKey

  // Find topic info
  const topicInfo = topicGroups
    .flatMap((g) => g.topics)
    .find((t) => t.slug === topicKey)

  if (!topicInfo) notFound()

  const colors = topicColors[topicKey]
  const lessons = allLessons
    .filter((l) => l.topicSlug === topic)
    .sort((a, b) => a.order - b.order)

  return (
    <div className={cn(`topic-${topicKey}`, "mx-auto max-w-3xl")}>
      {/* Topic Header */}
      <header className="mb-8 rounded-xl bg-topic-light p-6 border-l-4 border-topic">
        <h1 className="m-0 text-3xl font-bold text-topic-dark">
          {topicInfo.name}
        </h1>
        <p className="mt-2 text-base text-topic-text opacity-70 m-0">
          {lessons.length} lessons | {topicInfo.subsections.length} sections
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {topicInfo.subsections.map((sub) => (
            <span
              key={sub}
              className="rounded-md bg-white/50 dark:bg-white/10 px-2 py-0.5 text-xs text-topic-text"
            >
              {sub}
            </span>
          ))}
        </div>
      </header>

      {/* Lessons List */}
      {lessons.length > 0 ? (
        <div className="space-y-3">
          {lessons.map((lesson, i) => (
            <Link
              key={lesson.slug}
              href={lesson.url}
              className="group flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 no-underline transition-all hover:border-topic hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-topic-light text-sm font-semibold text-topic-dark">
                  {i + 1}
                </span>
                <div>
                  <p className="m-0 text-sm font-semibold text-[var(--gray-900)]">
                    {lesson.title}
                  </p>
                  <p className="m-0 mt-1 text-xs text-[var(--gray-500)]">
                    {lesson.description}
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-medium",
                        lesson.difficulty === "beginner" && "badge-beginner",
                        lesson.difficulty === "intermediate" && "badge-intermediate",
                        lesson.difficulty === "advanced" && "badge-advanced"
                      )}
                    >
                      {lesson.difficulty}
                    </span>
                    {lesson.estimatedMinutes && (
                      <span className="flex items-center gap-1 text-[10px] text-[var(--gray-400)]">
                        <Clock className="h-3 w-3" /> {lesson.estimatedMinutes} min
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[var(--gray-300)] transition-colors group-hover:text-topic" />
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[var(--border-color)] p-12 text-center">
          <p className="text-sm text-[var(--gray-400)]">
            Content coming soon. Check the TOPIC_TRACKER.md for progress.
          </p>
        </div>
      )}
    </div>
  )
}
