// contentlayer.config.ts
import { defineDocumentType, makeSource } from "contentlayer2/source-files";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
var Lesson = defineDocumentType(() => ({
  name: "Lesson",
  filePathPattern: "**/*.mdx",
  contentType: "mdx",
  fields: {
    title: {
      type: "string",
      required: true
    },
    description: {
      type: "string",
      required: true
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
        "modern-java"
      ],
      required: true
    },
    order: {
      type: "number",
      required: true
    },
    difficulty: {
      type: "enum",
      options: ["beginner", "intermediate", "advanced"],
      default: "intermediate"
    },
    estimatedMinutes: {
      type: "number",
      default: 15
    },
    tags: {
      type: "list",
      of: { type: "string" },
      default: []
    }
  },
  computedFields: {
    slug: {
      type: "string",
      resolve: (doc) => doc._raw.flattenedPath.split("/").pop() || ""
    },
    topicSlug: {
      type: "string",
      resolve: (doc) => doc._raw.flattenedPath.split("/")[0] || ""
    },
    url: {
      type: "string",
      resolve: (doc) => `/${doc._raw.flattenedPath}`
    }
  }
}));
var contentlayer_config_default = makeSource({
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
            dark: "github-dark"
          },
          keepBackground: true,
          defaultLang: "java"
        }
      ]
    ]
  }
});
export {
  Lesson,
  contentlayer_config_default as default
};
//# sourceMappingURL=compiled-contentlayer-config-IS4ORFYK.mjs.map
