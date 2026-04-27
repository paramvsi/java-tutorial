import { notFound } from "next/navigation"
import { allLessons } from "contentlayer/generated"
import { LessonContent } from "./LessonContent"

interface PageProps {
  params: Promise<{
    topic: string
    slug: string
  }>
}

export async function generateStaticParams() {
  return allLessons.map((lesson) => ({
    topic: lesson.topicSlug,
    slug: lesson.slug,
  }))
}

export async function generateMetadata({ params }: PageProps) {
  const { topic, slug } = await params
  const lesson = allLessons.find(
    (l) => l.topicSlug === topic && l.slug === slug
  )

  if (!lesson) return { title: "Not Found" }

  return {
    title: `${lesson.title} — Java Interview Prep`,
    description: lesson.description,
  }
}

export default async function LessonPage({ params }: PageProps) {
  const { topic, slug } = await params
  const lesson = allLessons.find(
    (l) => l.topicSlug === topic && l.slug === slug
  )

  if (!lesson) notFound()

  return <LessonContent lesson={lesson} />
}
