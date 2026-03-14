'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'

const SUBJECTS = [
  'Uzbek',
  'Math',
  'Russian',
  'English',
  'Biology',
  'Chemistry',
  'Physics',
  'History',
  'Other',
]

const ANSWER_FORMATS = [
  {
    id: 'concise',
    label: 'Concise',
    description: 'Short answer',
  },
  {
    id: 'detailed',
    label: 'Detailed',
    description: 'Step by step',
  },
]

export default function HomeworkPage() {
  const [selectedSubject, setSelectedSubject] = useState(SUBJECTS[0])
  const [selectedFormat, setSelectedFormat] = useState(
    ANSWER_FORMATS[0].id
  )
  const [problem, setProblem] = useState('')

  const handleSolve = () => {
    if (problem.trim()) {
      console.log({
        subject: selectedSubject,
        format: selectedFormat,
        problem,
      })
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">

      <Header />

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-10">

        {/* Back */}
        <Link
          href="/"
          className="text-xs text-muted-foreground"
        >
          ← Back
        </Link>


        {/* Title */}
        <div className="mt-4 mb-6">

          <h1 className="text-3xl sm:text-5xl font-light">
            Homework Helper
          </h1>

          <p className="text-sm text-muted-foreground">
            Solve any problem with explanation
          </p>

        </div>


        {/* Form */}
        <div className="border rounded-lg p-4 sm:p-6 space-y-6">


          {/* Subject */}
          <div>

            <label className="text-xs mb-2 block">
              Subject
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">

              {SUBJECTS.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSubject(s)}
                  className={`py-2 rounded-full border text-sm
                  ${
                    selectedSubject === s
                      ? 'bg-primary text-white'
                      : ''
                  }`}
                >
                  {s}
                </button>
              ))}

            </div>

          </div>


          {/* Format */}
          <div className="space-y-2">

            {ANSWER_FORMATS.map((f) => (
              <button
                key={f.id}
                onClick={() => setSelectedFormat(f.id)}
                className={`w-full p-3 rounded-full border text-sm text-left
                ${
                  selectedFormat === f.id
                    ? 'bg-primary text-white'
                    : ''
                }`}
              >
                {f.label}
              </button>
            ))}

          </div>


          {/* Problem */}
          <div>

            <label className="text-xs mb-2 block">
              Problem
            </label>

            <textarea
              value={problem}
              onChange={(e) =>
                setProblem(e.target.value)
              }
              rows={5}
              className="w-full border rounded-xl p-3 text-sm"
            />

          </div>


          <Button
            onClick={handleSolve}
            disabled={!problem.trim()}
            className="w-full rounded-full"
          >
            Solve
          </Button>

        </div>

      </main>

      <Footer />

    </div>
  )
}