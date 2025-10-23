"use client"

import type { Phone } from "@/lib/phone-data"
import { PhoneCard } from "./phone-card"

interface PhoneGridProps {
  phones: Phone[]
  selectedPhones: string[]
  onCompare: (phone: Phone) => void
}

export function PhoneGrid({ phones, selectedPhones, onCompare }: PhoneGridProps) {
  if (phones.length === 0) {
    return (
      <div className="col-span-full flex flex-col items-center justify-center py-12">
        <p className="text-lg text-muted-foreground mb-2">No phones found</p>
        <p className="text-sm text-muted-foreground">Try adjusting your filters or search query</p>
      </div>
    )
  }

  return (
    <>
      {phones.map((phone) => (
        <PhoneCard key={phone.id} phone={phone} onCompare={onCompare} isSelected={selectedPhones.includes(phone.id)} />
      ))}
    </>
  )
}
