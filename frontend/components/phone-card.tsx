"use client"

import type { Phone } from "@/lib/phone-data"
import { Star, Plus } from "lucide-react"

interface PhoneCardProps {
  phone: Phone
  onCompare: (phone: Phone) => void
  isSelected?: boolean
}

export function PhoneCard({ phone, onCompare, isSelected = false }: PhoneCardProps) {
  return (
    <div
      className={`bg-background border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 animate-fadeIn ${
        isSelected ? "border-border" : "ring-2 ring-primary border-primary"
      }`}
    >
      {/* Image */}
      <div className="relative bg-accent h-40 sm:h-48 flex items-center justify-center overflow-hidden">
        <img
          src={phone.image || "/placeholder.svg"}
          alt={phone.model}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        {isSelected && (
          <div className="absolute top-1.5 sm:top-2 right-1.5 sm:right-2 bg-primary text-primary-foreground rounded-full p-1.5 sm:p-2 animate-scaleIn">
            <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{phone.brand}</p>
        <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2 line-clamp-2">{phone.model}</h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-xs sm:text-sm font-medium text-foreground">{phone.rating}</span>
          </div>
          <span className="text-xs text-muted-foreground">({phone.reviews} reviews)</span>
        </div>

        {/* Price */}
        <p className="text-lg sm:text-xl md:text-2xl font-bold text-primary mb-3 sm:mb-4">₹{phone.price.toLocaleString()}</p>

        {/* Quick Specs */}
        <div className="space-y-1 sm:space-y-2 mb-3 sm:mb-4 text-xs sm:text-sm text-muted-foreground">
          <p className="truncate">📱 {phone.display.type}</p>
          <p className="truncate">💾 {phone.variants[0]?.ram || 'No'} GB RAM</p>
          <p className="truncate">📷 {phone.camera.rear[0]?.mp || 'No'} MP</p>
        </div>

        {/* Compare Button */}
        <button
          onClick={() => onCompare(phone)}
          className={`w-full py-2 px-3 sm:px-4 rounded-lg font-medium transition-all duration-300 hover:scale-105 active:scale-95 text-sm sm:text-base ${
            isSelected
              ? "bg-accent text-foreground hover:bg-accent/80"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          }`}
        >
          {isSelected ? "Remove from Compare" : "Add to Compare"}
        </button>
      </div>
    </div>
  )
}
