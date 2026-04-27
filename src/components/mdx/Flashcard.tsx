"use client"

import { useState, useCallback } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Shuffle, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

interface Card {
  front: string
  back: string
  code?: string
}

interface FlashcardProps {
  cards: Card[]
  topic?: string
}

export function Flashcard({ cards: initialCards, topic }: FlashcardProps) {
  const [cards, setCards] = useState(initialCards)
  const [current, setCurrent] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const card = cards[current]

  const next = useCallback(() => {
    setFlipped(false)
    setCurrent((c) => (c + 1) % cards.length)
  }, [cards.length])

  const prev = useCallback(() => {
    setFlipped(false)
    setCurrent((c) => (c - 1 + cards.length) % cards.length)
  }, [cards.length])

  const shuffle = useCallback(() => {
    setFlipped(false)
    setCurrent(0)
    setCards((prev) => [...prev].sort(() => Math.random() - 0.5))
  }, [])

  return (
    <div className={cn("my-6", topic && `topic-${topic}`)}>
      {/* Card */}
      <div
        className="perspective-1000 cursor-pointer"
        onClick={() => setFlipped(!flipped)}
        style={{ perspective: "1000px" }}
      >
        <motion.div
          className="relative h-56 w-full"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 200, damping: 25 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Front */}
          <div
            className={cn(
              "absolute inset-0 flex flex-col items-center justify-center rounded-xl border-2 border-[var(--border-color)] bg-[var(--card-bg)] p-6 text-center",
              "backface-hidden"
            )}
            style={{ backfaceVisibility: "hidden" }}
          >
            <p className="text-xs uppercase tracking-wider text-[var(--gray-400)] mb-2">
              Question {current + 1} of {cards.length}
            </p>
            <p className="m-0 text-lg font-medium text-[var(--gray-900)]">
              {card.front}
            </p>
            <p className="mt-4 text-xs text-[var(--gray-400)]">
              Click to reveal answer
            </p>
          </div>

          {/* Back */}
          <div
            className={cn(
              "absolute inset-0 flex flex-col items-center justify-center rounded-xl border-2 p-6 text-center",
              "border-topic bg-topic-light"
            )}
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <p className="text-xs uppercase tracking-wider text-topic-dark mb-2 opacity-70">
              Answer
            </p>
            <p className="m-0 text-base font-medium text-topic-dark">
              {card.back}
            </p>
            {card.code && (
              <pre className="mt-3 w-full rounded-lg bg-[var(--code-bg)] p-3 text-left text-xs leading-relaxed text-[var(--gray-300)] overflow-x-auto">
                <code>{card.code}</code>
              </pre>
            )}
          </div>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={prev}
          className="rounded-lg p-2 text-[var(--gray-500)] hover:bg-[var(--muted-bg)] hover:text-[var(--gray-700)]"
          aria-label="Previous card"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Dots */}
        <div className="flex items-center gap-1">
          {cards.map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-colors",
                i === current ? "bg-topic w-3" : "bg-[var(--gray-300)]"
              )}
            />
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={shuffle}
            className="rounded-lg p-2 text-[var(--gray-500)] hover:bg-[var(--muted-bg)] hover:text-[var(--gray-700)]"
            aria-label="Shuffle cards"
          >
            <Shuffle className="h-4 w-4" />
          </button>
          <button
            onClick={next}
            className="rounded-lg p-2 text-[var(--gray-500)] hover:bg-[var(--muted-bg)] hover:text-[var(--gray-700)]"
            aria-label="Next card"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
