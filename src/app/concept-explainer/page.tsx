'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'

const EXPLANATION_LEVELS = [
  {
    id: 'beginner',
    label: 'Beginner',
    description: 'Simple explanation',
  },
  {
    id: 'intermediate',
    label: 'Intermediate',
    description: 'Balanced explanation',
  },
  {
    id: 'advanced',
    label: 'Advanced',
    description: 'Deep explanation',
  },
]

export default function ConceptExplainerPage() {
  const [concept, setConcept] = useState('')
  const [selectedLevel, setSelectedLevel] = useState(
    EXPLANATION_LEVELS[1].id
  )

  const handleExplain = () => {
    if (concept.trim()) {
      console.log({
        concept,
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
            Learn any concept
          </h1>

          <p className="text-sm text-muted-foreground">
            Explanation for your level
          </p>
        </div>


        {/* Form */}
        <div className="border rounded-lg p-4 sm:p-6 space-y-4">

          {/* Input */}
          <div>
            <label className="text-xs mb-2 block">
              Concept
            </label>

            <input
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
              placeholder="Enter concept"
              className="w-full px-3 py-2 rounded-full border text-sm"
            />
          </div>


          {/* Levels */}
          <div className="space-y-2">

            {EXPLANATION_LEVELS.map(level => (
              <button
                key={level.id}
                onClick={() => setSelectedLevel(level.id)}
                className={`w-full p-3 rounded-full text-left border text-sm
                ${
                  selectedLevel === level.id
                    ? 'bg-primary text-white'
                    : ''
                }`}
              >

                <div>
                  {level.label}
                </div>

                <div className="text-xs opacity-70">
                  {level.description}
                </div>

              </button>
            ))}

          </div>


          {/* Button */}
          <Button
            onClick={handleExplain}
            disabled={!concept.trim()}
            className="w-full rounded-full"
          >
            Explain
          </Button>

        </div>

      </main>

      <Footer />

    </div>
  )
}