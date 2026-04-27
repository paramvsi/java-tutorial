"use client"

import { useMDXComponent } from "next-contentlayer2/hooks"
import type { Lesson } from "contentlayer/generated"
import { Callout, Quiz, Flashcard, Playground } from "@/components/mdx"
import { cn } from "@/lib/utils"
import { Clock, BookOpen, CheckCircle } from "lucide-react"
import { useProgressStore } from "@/lib/store"

const mdxComponents = {
  Callout,
  Quiz,
  Flashcard,
  Playground,
}

export function LessonContent({ lesson }: { lesson: Lesson }) {
  const MDXContent = useMDXComponent(lesson.body.code)
  const { getLessonProgress, markLessonComplete, markLessonIncomplete } =
    useProgressStore()
  const progress = getLessonProgress(lesson.slug)

  const difficultyClass =
    lesson.difficulty === "beginner"
      ? "badge-beginner"
      : lesson.difficulty === "advanced"
        ? "badge-advanced"
        : "badge-intermediate"

  return (
    <article className={cn(`topic-${lesson.topic}`, "mx-auto max-w-3xl")}>
      {/* Lesson Header */}
      <header className="mb-8 rounded-xl bg-topic-light p-6 border-b-[3px] border-topic">
        {/* Breadcrumb */}
        <div className="mb-3 flex items-center gap-2 text-sm text-topic-dark opacity-70">
          <span className="capitalize">{lesson.topic.replace(/-/g, " ")}</span>
          <span>/</span>
          <span>{lesson.title}</span>
        </div>

        <h1 className="m-0 text-3xl font-bold text-topic-dark">
          {lesson.title}
        </h1>
        <p className="mt-2 text-base text-topic-text opacity-80 m-0">
          {lesson.description}
        </p>

        {/* Meta */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", difficultyClass)}>
            {lesson.difficulty}
          </span>
          {lesson.estimatedMinutes && (
            <span className="flex items-center gap-1 text-xs text-topic-text opacity-60">
              <Clock className="h-3 w-3" />
              {lesson.estimatedMinutes} min
            </span>
          )}
          <span className="flex items-center gap-1 text-xs text-topic-text opacity-60">
            <BookOpen className="h-3 w-3" />
            {lesson.tags?.join(", ")}
          </span>
        </div>
      </header>

      {/* MDX Content */}
      <div className="prose">
        <MDXContent components={mdxComponents} />
      </div>

      {/* Completion toggle */}
      <div className="mt-12 flex items-center justify-center border-t border-[var(--border-color)] pt-8">
        <button
          onClick={() =>
            progress.completed
              ? markLessonIncomplete(lesson.slug)
              : markLessonComplete(lesson.slug)
          }
          className={cn(
            "flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-all",
            progress.completed
              ? "bg-success-light text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300"
              : "bg-[var(--gray-900)] text-white hover:bg-[var(--gray-800)]"
          )}
        >
          <CheckCircle className="h-4 w-4" />
          {progress.completed ? "Completed" : "Mark as Complete"}
        </button>
      </div>
    </article>
  )
}
