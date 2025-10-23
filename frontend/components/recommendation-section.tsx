"use client"

import type { Phone } from "@/lib/phone-data"
import { PhoneCard } from "./phone-card"
import { useState } from "react"

interface RecommendationSectionProps {
  allPhones: Phone[]
  onCompare: (phone: Phone) => void
  selectedPhones: string[]
}

export function RecommendationSection({ allPhones, onCompare, selectedPhones }: RecommendationSectionProps) {
  const [userPreference, setUserPreference] = useState("")
  const [recommendations, setRecommendations] = useState<Phone[]>([])
  const [showRecommendations, setShowRecommendations] = useState(false)

  const handleGetRecommendations = () => {
    if (!userPreference.trim()) return

    // Simple recommendation logic based on keywords
    let filtered = allPhones

    if (userPreference.toLowerCase().includes("gaming") || userPreference.toLowerCase().includes("performance")) {
      filtered = filtered.filter((p) =>
        ["Snapdragon 8 Gen 3", "A18 Pro", "Snapdragon 8 Elite"].includes(p.specs.processor),
      )
    }

    if (userPreference.toLowerCase().includes("camera") || userPreference.toLowerCase().includes("photography")) {
      filtered = filtered.sort(
        (a, b) => Number.parseInt(b.specs.camera.split("MP")[0]) - Number.parseInt(a.specs.camera.split("MP")[0]),
      )
    }

    if (
      userPreference.toLowerCase().includes("budget") ||
      userPreference.toLowerCase().includes("cheap") ||
      userPreference.toLowerCase().includes("affordable")
    ) {
      filtered = filtered.sort((a, b) => a.price - b.price)
    }

    if (userPreference.toLowerCase().includes("premium") || userPreference.toLowerCase().includes("flagship")) {
      filtered = filtered.sort((a, b) => b.price - a.price)
    }

    setRecommendations(filtered.slice(0, 3))
    setShowRecommendations(true)
  }

  return (
    <section className="bg-accent rounded-lg p-6 md:p-8 animate-slideInUp">
      <h2 className="text-2xl font-bold text-foreground mb-4">Get Personalized Recommendations</h2>
      <p className="text-muted-foreground mb-6">
        Tell us what you're looking for, and we'll recommend the best phones for you.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          value={userPreference}
          onChange={(e) => setUserPreference(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === "Enter") handleGetRecommendations()
          }}
          placeholder="e.g., Gaming phone under 80K, Best camera phone, Budget flagship..."
          className="flex-1 px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
        />
        <button
          onClick={handleGetRecommendations}
          className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-all duration-300 hover:scale-105 active:scale-95 whitespace-nowrap"
        >
          Get Recommendations
        </button>
      </div>

      {showRecommendations && recommendations.length > 0 && (
        <div className="animate-slideInUp">
          <h3 className="text-lg font-semibold text-foreground mb-4">Recommended for you:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.map((phone, idx) => (
              <div key={phone.id} style={{ animationDelay: `${idx * 100}ms` }} className="animate-slideInUp">
                <PhoneCard phone={phone} onCompare={onCompare} isSelected={selectedPhones.includes(phone.id)} />
              </div>
            ))}
          </div>
        </div>
      )}

      {showRecommendations && recommendations.length === 0 && (
        <div className="text-center py-8 animate-fadeIn">
          <p className="text-muted-foreground">No phones match your preferences. Try a different search!</p>
        </div>
      )}
    </section>
  )
}
