import { topicColors, type TopicKey } from "@/design-system/tokens"

export interface TopicGroup {
  name: string
  slug: string
  icon: string
  topics: {
    name: string
    slug: TopicKey
    subsections: string[]
  }[]
}

export const topicGroups: TopicGroup[] = [
  {
    name: "Core Java",
    slug: "core-java",
    icon: "Coffee",
    topics: [
      { name: "Core Java Fundamentals", slug: "core-java", subsections: ["Java Basics", "Data Types", "Variables", "Operators", "Control Flow", "Arrays", "Strings"] },
      { name: "Object-Oriented Programming", slug: "oop", subsections: ["Classes & Objects", "Constructors", "Encapsulation", "Inheritance", "Polymorphism", "Abstraction", "Interfaces", "Inner Classes", "Packages"] },
      { name: "Exception Handling", slug: "exceptions", subsections: ["Exception Basics", "Handling Keywords", "Custom Exceptions", "Best Practices"] },
    ],
  },
  {
    name: "Collections & Data",
    slug: "collections",
    icon: "Database",
    topics: [
      { name: "Collections Framework", slug: "collections", subsections: ["Hierarchy", "List", "Set", "Queue", "Map", "Utilities", "Comparable/Comparator", "Concurrent"] },
      { name: "Generics", slug: "generics", subsections: ["Basics", "Classes", "Methods", "Bounded Types", "Restrictions"] },
      { name: "Functional Programming", slug: "functional", subsections: ["Lambdas", "Functional Interfaces", "Method References", "Optional"] },
      { name: "Streams API", slug: "streams", subsections: ["Basics", "Intermediate Ops", "Terminal Ops", "Collectors", "Parallel"] },
    ],
  },
  {
    name: "Concurrency",
    slug: "concurrency",
    icon: "Zap",
    topics: [
      { name: "Multithreading & Concurrency", slug: "multithreading", subsections: ["Thread Basics", "Synchronization", "Executors", "CompletableFuture", "Locks", "Atomics", "Virtual Threads"] },
      { name: "I/O & NIO", slug: "io", subsections: ["Traditional I/O", "File Handling", "NIO", "NIO.2", "Serialization"] },
      { name: "Date/Time API", slug: "datetime", subsections: ["Legacy", "Modern (Java 8+)"] },
    ],
  },
  {
    name: "Advanced Java",
    slug: "advanced",
    icon: "Cpu",
    topics: [
      { name: "Reflection API", slug: "reflection", subsections: ["Basics", "Inspecting", "Dynamic Ops", "Limitations"] },
      { name: "Annotations", slug: "annotations", subsections: ["Built-in", "Meta", "Custom"] },
      { name: "Memory Management", slug: "memory", subsections: ["Memory Areas", "Garbage Collection", "Memory Leaks"] },
      { name: "JVM Internals", slug: "jvm", subsections: ["Architecture", "Class Loading", "JIT", "JVM Options"] },
    ],
  },
  {
    name: "Spring Ecosystem",
    slug: "spring",
    icon: "Leaf",
    topics: [
      { name: "Spring Core & DI", slug: "spring-core", subsections: ["Basics", "Beans", "DI", "AOP", "Profiles"] },
      { name: "Spring Boot", slug: "spring-boot", subsections: ["Basics", "Config", "Starters", "Web", "Actuator", "Testing"] },
      { name: "Spring Security", slug: "security", subsections: ["Basics", "Config", "Auth", "OAuth", "JWT", "CORS/CSRF"] },
      { name: "Database Access", slug: "databases", subsections: ["JDBC", "JPA", "Hibernate", "Spring Data", "Transactions"] },
    ],
  },
  {
    name: "Architecture",
    slug: "architecture",
    icon: "Network",
    topics: [
      { name: "Microservices", slug: "microservices", subsections: ["Basics", "Spring Cloud", "Service Discovery", "API Gateway", "Circuit Breaker", "Docker", "Kubernetes"] },
      { name: "Design Patterns", slug: "design-patterns", subsections: ["Creational", "Structural", "Behavioral", "Enterprise", "Microservices"] },
      { name: "Messaging", slug: "messaging", subsections: ["JMS", "Kafka", "RabbitMQ", "REST", "GraphQL"] },
    ],
  },
  {
    name: "DevOps & Modern",
    slug: "devops",
    icon: "Cloud",
    topics: [
      { name: "Cloud & DevOps", slug: "cloud-devops", subsections: ["AWS", "Azure", "Infrastructure as Code"] },
      { name: "CI/CD", slug: "cicd", subsections: ["Concepts", "Build Tools", "CI/CD Tools", "Git", "Code Quality"] },
      { name: "Testing", slug: "testing", subsections: ["JUnit", "Mockito", "Integration", "TDD", "BDD"] },
      { name: "Modern Java (9-21)", slug: "modern-java", subsections: ["Java 9", "Java 10", "Java 11", "Java 12-16", "Java 17", "Java 21"] },
    ],
  },
]

export function getTopicColor(slug: TopicKey) {
  return topicColors[slug]
}

export function getTopicClass(slug: TopicKey) {
  return `topic-${slug}`
}

export function getAllTopicSlugs(): TopicKey[] {
  return topicGroups.flatMap((g) => g.topics.map((t) => t.slug))
}
