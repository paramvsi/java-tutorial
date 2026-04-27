"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle, XCircle, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

interface QuizOption {
  text: string
  correct?: boolean
  explanation?: string
}

interface QuizProps {
  question: string
  options: QuizOption[]
  hint?: string
}

export function Quiz({ question, options, hint }: QuizProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const correctIndex = options.findIndex((o) => o.correct)
  const isCorrect = selected === correctIndex

  function handleSubmit() {
    if (selected === null) return
    setSubmitted(true)
  }

  function handleReset() {
    setSelected(null)
    setSubmitted(false)
  }

  return (
    <div className="my-6 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5">
      {/* Question */}
      <p className="m-0 mb-4 text-base font-semibold text-[var(--gray-900)]">
        {question}
      </p>

      {hint && !submitted && (
        <p className="mb-3 text-xs text-[var(--gray-400)] italic">
          Hint: {hint}
        </p>
      )}

      {/* Options */}
      <div className="space-y-2">
        {options.map((option, i) => {
          const isSelected = selected === i
          const showCorrect = submitted && option.correct
          const showWrong = submitted && isSelected && !option.correct

          return (
            <button
              key={i}
              disabled={submitted}
              onClick={() => setSelected(i)}
              className={cn(
                "flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-all",
                !submitted && !isSelected &&
                  "border-[var(--border-color)] hover:border-[var(--gray-300)] hover:bg-[var(--muted-bg)]",
                !submitted && isSelected &&
                  "border-topic bg-topic-light",
                showCorrect &&
                  "border-success bg-success-light",
                showWrong &&
                  "border-error bg-error-light",
                submitted && !showCorrect && !showWrong &&
                  "border-[var(--border-color)] opacity-50"
              )}
            >
              {/* Radio */}
              <span
                className={cn(
                  "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2",
                  !submitted && !isSelected && "border-[var(--gray-300)]",
                  !submitted && isSelected && "border-topic bg-topic",
                  showCorrect && "border-success bg-success",
                  showWrong && "border-error bg-error"
                )}
              >
                {(isSelected && !submitted) && (
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                )}
                {showCorrect && <CheckCircle className="h-3 w-3 text-white" />}
                {showWrong && <XCircle className="h-3 w-3 text-white" />}
              </span>

              <div className="flex-1">
                <span className={cn(
                  "text-[var(--gray-700)]",
                  showCorrect && "text-emerald-800 dark:text-emerald-300 font-medium",
                  showWrong && "text-red-800 dark:text-red-300"
                )}>
                  {option.text}
                </span>

                {/* Explanation */}
                <AnimatePresence>
                  {submitted && (showCorrect || showWrong) && option.explanation && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className="mt-2 text-xs leading-relaxed text-[var(--gray-500)]"
                    >
                      {option.explanation}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </button>
          )
        })}
      </div>

      {/* Actions */}
      <div className="mt-4 flex items-center gap-3">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={selected === null}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors",
              selected === null
                ? "cursor-not-allowed bg-[var(--gray-300)]"
                : "bg-[var(--gray-900)] hover:bg-[var(--gray-800)]"
            )}
          >
            Check Answer
          </button>
        ) : (
          <>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
                isCorrect
                  ? "bg-success-light text-emerald-800 dark:text-emerald-300"
                  : "bg-error-light text-red-800 dark:text-red-300"
              )}
            >
              {isCorrect ? (
                <>
                  <CheckCircle className="h-3 w-3" /> Correct
                </>
              ) : (
                <>
                  <XCircle className="h-3 w-3" /> Incorrect
                </>
              )}
            </motion.div>

            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-[var(--gray-500)] hover:bg-[var(--muted-bg)] hover:text-[var(--gray-700)]"
            >
              <RotateCcw className="h-3 w-3" /> Try Again
            </button>
          </>
        )}
      </div>
    </div>
  )
}
