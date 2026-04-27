# Quality Checklist — "Never Forget Once You Read"

> Every single page on this platform must pass this checklist before it ships.
> No shortcuts. No filler. No "see also" placeholders. If a section feels thin, it's not done.

---

## The Standard

A reader should finish any topic page and think:
- "I finally understand this"
- "I can explain this in an interview confidently"
- "I don't need to Google this anymore"

That is the bar. Everything below serves that bar.

---

## Mandatory Sections Per Topic Page

### 1. HOOK — Why Should I Care? (5-10 lines)

```
What this checks:
- Does the opening sentence make the reader want to keep reading?
- Does it explain WHY this topic matters in real work?
- Does it connect to interview relevance immediately?

BAD:  "HashMap is a class in Java Collections Framework."
GOOD: "HashMap is the #1 most asked Collections topic in Java interviews.
       Understanding its internals separates mid-level answers from senior ones.
       If you can explain what happens when two keys have the same hashCode,
       you've already passed 80% of Collections questions."
```

**Pass criteria:** Reader knows WHY they're reading this before line 10.

---

### 2. CONCEPT — How It Actually Works (40-80 lines)

```
What this checks:
- Is the mechanism explained step-by-step, not just named?
- Would someone with zero prior knowledge understand it?
- Are internal workings exposed, not just the API surface?

BAD:  "HashMap uses hashing to store key-value pairs."
GOOD: "When you call map.put(key, value), here's exactly what happens:
       Step 1: key.hashCode() is called → returns an integer
       Step 2: That integer is passed through a spread function:
               hash = hashCode ^ (hashCode >>> 16)
       Step 3: Bucket index is calculated: index = hash & (capacity - 1)
       Step 4: If bucket is empty → new Node is placed there
       Step 5: If bucket has entries → equals() is checked against each key
       Step 6: If match found → value is replaced
       Step 7: If no match → new Node is added (linked list or tree)"
```

**Pass criteria:** Reader can trace the internal flow from input to output.

---

### 3. VISUAL — Diagram or Mental Model (1-2 diagrams)

```
What this checks:
- Does a visual exist for anything with structure/flow/hierarchy?
- Is it clean and labeled, not a wall of boxes?
- Does it show relationships, not just listing?

Required for:
- Data structures (how they look in memory)
- Architectures (how components connect)
- Flows (request lifecycle, thread states, GC phases)
- Hierarchies (class trees, exception trees)

Format: Mermaid diagrams in MDX (renders in browser)
```

**Pass criteria:** Complex concepts have at least one diagram. Simple concepts (operators, keywords) can skip this.

---

### 4. CODE — Working Example (30-60 lines)

```
What this checks:
- Is the code runnable in the Playground component?
- Does it demonstrate the CORE concept, not a trivial print?
- Are comments explaining the WHY, not restating the code?
- Does the output prove the concept?

BAD:
  Map<String, String> map = new HashMap<>();
  map.put("key", "value");
  System.out.println(map.get("key")); // value

GOOD:
  // Demonstrating HashMap collision and resolution
  Map<String, String> map = new HashMap<>(4, 1.0f); // capacity=4, loadFactor=1.0

  // These two keys have different hashCodes but land in same bucket
  map.put("Aa", "First");   // hashCode=2112 → bucket index = 2112 & 3 = 0
  map.put("BB", "Second");  // hashCode=2112 → bucket index = 2112 & 3 = 0 (collision!)

  System.out.println(map.get("Aa")); // "First" — resolved via equals()
  System.out.println(map.get("BB")); // "Second" — same bucket, different key
```

**Pass criteria:** Code teaches something non-obvious. Reader learns by running it.

---

### 5. REAL WORLD — Production Example (30-50 lines)

```
What this checks:
- Does this show how the concept is used in actual projects?
- Is it in a Spring Boot / microservice / enterprise context?
- Would a developer see this pattern at work?

BAD:  Sorting a list of strings
GOOD: "Using ConcurrentHashMap as a thread-safe cache in a REST API"
      "Using CompletableFuture to call 3 microservices in parallel"
      "Using @Transactional with proper isolation levels for payment processing"
```

**Pass criteria:** Reader thinks "Oh, this is how it's used at work."

---

### 6. GOTCHAS — Common Mistakes and Traps (20-40 lines)

```
What this checks:
- Are real bugs documented, not hypothetical ones?
- Does it show the WRONG code alongside the CORRECT code?
- Are "works in dev, breaks in prod" scenarios covered?

Format:
  MISTAKE: Modifying a HashMap key after insertion
  WRONG:   key.setName("new"); // Changes hashCode, entry becomes unreachable
  RIGHT:   Use immutable keys (String, Integer) or don't modify after insertion
  WHY:     hashCode changes but bucket position doesn't — entry is orphaned
```

**Pass criteria:** Reader avoids the top 3-5 real-world mistakes.

---

### 7. VS — Comparisons Table (10-20 lines)

```
What this checks:
- Is there a clear "when to use X vs Y" table?
- Are trade-offs concrete (not "it depends")?
- Does it cover performance, thread-safety, ordering, null handling?

Format: Markdown table with clear winner per use case

| Criteria        | HashMap      | TreeMap       | LinkedHashMap  |
|-----------------|-------------|---------------|----------------|
| Ordering        | None        | Sorted by key | Insertion order|
| Get/Put time    | O(1)        | O(log n)      | O(1)           |
| Null keys       | 1 allowed   | Not allowed   | 1 allowed      |
| Thread-safe     | No          | No            | No             |
| Best for        | General use | Range queries | LRU cache      |
```

**Pass criteria:** Reader can pick the right tool for their use case.

---

### 8. INTERVIEW — How This Gets Asked (30-50 lines)

```
What this checks:
- Are actual interview questions listed (not generic)?
- Are answers structured (not just "yes/no")?
- Are follow-up questions anticipated?
- Is the "ideal answer" shown?

Format:
  Q: "What happens internally when you put a key-value pair in HashMap?"
  IDEAL ANSWER (structured):
  "When put() is called:
   1. hashCode() of the key is computed
   2. The hash is spread using XOR with its upper 16 bits
   3. Bucket index is calculated using hash & (capacity-1)
   4. If the bucket is empty, a new Node is created
   5. If occupied, equals() checks existing keys
   6. On collision, Java 8+ converts linked list to red-black tree at 8 nodes
   7. If load factor exceeds threshold, the table doubles in size and rehashes"

  FOLLOW-UP: "What is the time complexity when the tree threshold is hit?"
  ANSWER: "O(log n) for tree, vs O(n) for linked list in worst case"
```

**Pass criteria:** Reader can answer the question AND the follow-ups.

---

### 9. QUIZ — 3-5 Tricky Questions

```
What this checks:
- Do questions test UNDERSTANDING, not memorization?
- Is every wrong answer plausible (not obviously wrong)?
- Does every option have an explanation?
- Is at least 1 question code-based (what does this output)?

BAD:  "Which interface does HashMap implement?" (memorization)
GOOD: "What is the output of this code?"
      Map<Integer, String> map = new HashMap<>();
      map.put(1, "One");
      map.put(new Integer(1), "Two");
      System.out.println(map.size());
      → Answer: 1 (because Integer(1).equals(1) is true)
```

**Pass criteria:** A reader who truly understands gets 80%+. Surface knowledge gets caught.

---

### 10. FLASHCARDS — 5-8 Key Facts

```
What this checks:
- Front: Clear, specific question (not vague)
- Back: Concise, memorable answer (not paragraph)
- Cards cover the most interview-critical facts

BAD FRONT:  "Tell me about HashMap"
GOOD FRONT: "What is the default initial capacity and load factor of HashMap?"
GOOD BACK:  "Capacity: 16, Load factor: 0.75. Rehashing occurs at 12 entries (16 x 0.75)"
```

**Pass criteria:** Cards are the "night before interview" revision tool.

---

### 11. KEY TAKEAWAYS — 3-5 Bullets

```
What this checks:
- Can the reader recall the essentials in 30 seconds?
- Are these the points an interviewer EXPECTS to hear?
- Is each bullet self-contained (no need to re-read the article)?
```

**Pass criteria:** If the reader remembers ONLY this section, they can still answer a basic interview question.

---

## Minimum Metrics Per Page

| Metric | Minimum | Target |
|--------|---------|--------|
| Total lines of MDX | 400 | 500-600 |
| Code examples | 2 (working + real-world) | 3-4 |
| Diagrams | 1 (if concept has flow/structure) | 2 |
| Quiz questions | 3 | 5 |
| Flashcards | 5 | 8 |
| Comparison entries | 1 table | 2 tables |
| Interview Q&A pairs | 2 | 3-5 |

---

## Quality Gate — Before Moving to Next Topic

```
SELF-CHECK (must all be YES):

[ ] Would I pay money for this article?
[ ] Could a beginner follow it without external resources?
[ ] Could a senior developer learn something new from it?
[ ] Does every code block compile and run?
[ ] Is the "Interview" section specific enough to practice with?
[ ] Did I explain WHY, not just WHAT?
[ ] Are the quizzes hard enough to catch surface-level understanding?
[ ] Is the "Real World" example something I'd see in a production codebase?
```

If ANY answer is NO — fix it before moving on.

---

## Batch Rules

| Rule | Why |
|------|-----|
| Max 3-5 topics per session | Prevents quality drift |
| Review checkpoint after every batch | Catches thinning early |
| No copy-paste between topics | Each topic gets fresh research |
| Re-read the topic after writing | Catches gaps you missed while writing |
| Compare depth against Topic 1 | Ensures consistency across the batch |

---

*This checklist is the contract. Every page ships against this standard.*
