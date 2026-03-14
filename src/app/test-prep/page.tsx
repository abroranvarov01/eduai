'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'

const EDUCATION_LEVELS = [
  'Elementary School',
  'Middle School',
  'University',
]

const QUESTION_COUNTS = [5, 10, 15, 20]

export default function TestPrepPage() {
  const [testTopic, setTestTopic] = useState('')
  const [selectedQuestionCount, setSelectedQuestionCount] = useState(10)
  const [selectedLevel, setSelectedLevel] = useState(EDUCATION_LEVELS[1])

  const handleCreateTest = () => {
    if (testTopic.trim()) {
      console.log({
        topic: testTopic,
        questionCount: selectedQuestionCount,
        level: selectedLevel,
      })
    }
  }

  return (
    <div className="flex flex-col h-[100dvh] overflow-hidden bg-background">

      <Header />

      <main className="flex-1 flex flex-col justify-center max-w-3xl mx-auto w-full px-4 sm:px-6">

        {/* Back */}
        <Link
          href="/"
          className="text-xs text-muted-foreground mb-4"
        >
          ← Back
        </Link>


        {/* Title */}
        <div className="mb-6">

          <h1 className="text-3xl sm:text-5xl font-light mb-2">
            Prepare for your test
          </h1>

          <p className="text-sm text-muted-foreground">
            Create custom practice tests
          </p>

        </div>


        {/* Form */}
        <div className="border rounded-lg p-4 sm:p-6 space-y-4">


          {/* Topic */}
          <div>

            <label className="text-xs mb-2 block">
              Topic
            </label>

            <input
              value={testTopic}
              onChange={(e) => setTestTopic(e.target.value)}
              placeholder="Enter topic"
              className="w-full px-3 py-2 rounded-full border text-sm"
            />

          </div>


          {/* Question count */}
          <div>

            <label className="text-xs mb-2 block">
              Questions
            </label>

            <div className="grid grid-cols-4 gap-2">

              {QUESTION_COUNTS.map((count) => (
                <button
                  key={count}
                  onClick={() => setSelectedQuestionCount(count)}
                  className={`py-2 rounded-full border text-sm
                  ${
                    selectedQuestionCount === count
                      ? 'bg-primary text-white'
                      : ''
                  }`}
                >
                  {count}
                </button>
              ))}

            </div>

          </div>


          {/* Level */}
          <div className="space-y-2">

            {EDUCATION_LEVELS.map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`w-full p-3 rounded-full border text-left text-sm
                ${
                  selectedLevel === level
                    ? 'bg-primary text-white'
                    : ''
                }`}
              >
                {level}
              </button>
            ))}

          </div>


          {/* Button */}
          <Button
            onClick={handleCreateTest}
            disabled={!testTopic.trim()}
            className="w-full rounded-full"
          >
            Create Test
          </Button>

        </div>

      </main>

      <Footer />

    </div>
  )
}