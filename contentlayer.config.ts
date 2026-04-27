import { defineDocumentType, makeSource } from "contentlayer2/source-files"
import rehypePrettyCode from "rehype-pretty-code"
import rehypeSlug from "rehype-slug"
import remarkGfm from "remark-gfm"

export const Lesson = defineDocumentType(() => ({
  name: "Lesson",
  filePathPattern: "**/*.mdx",
  contentType: "mdx",
  fields: {
    title: {
      type: "string",
      required: true,
    },
    description: {
      type: "string",
      required: true,
    },
    topic: {
      type: "enum",
      options: [
        "core-java",
        "oop",
        "exceptions",
        "collections",
        "generics",
        "functional",
        "streams",
        "multithreading",
        "io",
        "datetime",
        "reflection",
        "annotations",
        "memory",
        "jvm",
        "spring-core",
        "spring-boot",
        "security",
        "databases",
        "microservices",
        "design-patterns",
        "messaging",
        "cloud-devops",
        "cicd",
        "testing",
        "modern-java",
      ],
      required: true,
    },
    order: {
      type: "number",
      required: true,
    },
    difficulty: {
      type: "enum",
      options: ["beginner", "intermediate", "advanced"],
      default: "intermediate",
    },
    estimatedMinutes: {
      type: "number",
      default: 15,
    },
    tags: {
      type: "list",
      of: { type: "string" },
      default: [],
    },
  },
  computedFields: {
    slug: {
      type: "string",
      resolve: (doc) => doc._raw.flattenedPath.split("/").pop() || "",
    },
    topicSlug: {
      type: "string",
      resolve: (doc) => doc._raw.flattenedPath.split("/")[0] || "",
    },
    url: {
      type: "string",
      resolve: (doc) => `/${doc._raw.flattenedPath}`,
    },
  },
}))

export default makeSource({
  contentDirPath: "content",
  documentTypes: [Lesson],
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: {
            light: "github-light",
            dark: "github-dark",
          },
          keepBackground: true,
          defaultLang: "java",
        },
      ],
    ],
  },
})
