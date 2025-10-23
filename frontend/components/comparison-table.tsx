"use client"

import type { Phone } from "@/lib/phone-data"
import { ChevronDown, ChevronUp, X } from "lucide-react"
import { useState } from "react"

interface ComparisonTableProps {
  phones: Phone[]
  onRemove: (phoneId: string) => void
}

export function ComparisonTable({ phones, onRemove }: ComparisonTableProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    display: true,
    processor: true,
    camera: true,
    battery: true,
    design: false,
    connectivity: false,
    features: false,
  })

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  if (phones.length === 0) {
    return (
      <div className="bg-background border border-border rounded-lg p-8 text-center">
        <p className="text-muted-foreground">Select phones to compare them side by side</p>
      </div>
    )
  }

  const specSections = [
    {
      title: "Display",
      key: "display",
      specs: [
        { label: "Type", value: (p: Phone) => p.display.type },
        { label: "Size", value: (p: Phone) => `${p.display.sizeInches}"` },
        { label: "Resolution", value: (p: Phone) => p.display.resolution },
        { label: "Refresh Rate", value: (p: Phone) => p.display.refreshRate },
      ],
    },
    {
      title: "Processor & Memory",
      key: "processor",
      specs: [
        { label: "Chipset", value: (p: Phone) => p.performance.chipset },
        { label: "CPU", value: (p: Phone) => p.performance.cpu },
        { label: "RAM", value: (p: Phone) => `${p.variants[0]?.ram || 'No'} GB` },
        { label: "Storage", value: (p: Phone) => `${p.variants[0]?.storage || 'No'} GB` },
      ],
    },
    {
      title: "Camera",
      key: "camera",
      specs: [
        { label: "Main Camera", value: (p: Phone) => `${p.camera.rear[0]?.mp || 'No'} MP` },
        { label: "Front Camera", value: (p: Phone) => `${p.camera.front.mp} MP` },
        { label: "Video Recording", value: (p: Phone) => `4K@${p.camera.video["4K"]}fps` },
      ],
    },
    {
      title: "Battery & Charging",
      key: "battery",
      specs: [
        { label: "Capacity", value: (p: Phone) => `${p.battery.capacity} mAh` },
        { label: "Fast Charging", value: (p: Phone) => p.battery.fastCharging },
        { label: "Wireless Charging", value: (p: Phone) => p.battery.wirelessCharging },
      ],
    },
    {
      title: "Design & Build",
      key: "design",
      specs: [
        { label: "Weight", value: (p: Phone) => p.design.weight },
        { label: "Dimensions", value: (p: Phone) => p.design.dimensions },
        { label: "Water Resistance", value: (p: Phone) => p.design.waterDustResistance },
      ],
    },
    {
      title: "Connectivity",
      key: "connectivity",
      specs: [
        { label: "WiFi", value: (p: Phone) => `WiFi ${p.connectivity.wifi}` },
        { label: "Bluetooth", value: (p: Phone) => `Bluetooth ${p.connectivity.bluetooth}` },
        { label: "NFC", value: (p: Phone) => p.connectivity.nfc ? 'Yes' : 'No' },
      ],
    },
    {
      title: "Features",
      key: "features",
      specs: [
        {
          label: "Software Features",
          value: (p: Phone) => p.softwareFeatures.join(", "),
        },
        {
          label: "Sensors",
          value: (p: Phone) => p.sensors.join(", "),
        },
      ],
    },
  ]

  return (
    <div className="bg-background border border-border rounded-lg overflow-hidden">
      {/* Phone Headers */}
      <div className="grid gap-2 sm:gap-4 p-2 sm:p-4 border-b border-border bg-accent">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4">
          {phones.map((phone) => (
            <div key={phone.id} className="relative">
              <button
                onClick={() => onRemove(phone.id)}
                className="absolute top-0 right-0 p-1 hover:bg-background rounded-lg transition-colors"
              >
                <X className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
              <div className="text-center">
                <img
                  src={phone.image || "/placeholder.svg"}
                  alt={phone.model}
                  className="w-16 h-24 sm:w-20 sm:h-32 object-cover mx-auto mb-2 rounded"
                />
                <h3 className="text-sm sm:text-base font-semibold text-foreground">{phone.model}</h3>
                <p className="text-xs sm:text-sm text-primary font-bold">₹{phone.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Specifications */}
      <div className="divide-y divide-border">
        {specSections.map((section) => (
          <div key={section.key}>
            <button
              onClick={() => toggleSection(section.key)}
              className="w-full px-4 py-3 flex items-center justify-between hover:bg-accent transition-colors"
            >
              <h4 className="font-semibold text-foreground">{section.title}</h4>
              {expandedSections[section.key] ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {expandedSections[section.key] && (
              <div className="divide-y divide-border">
                {section.specs.map((spec, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-4 py-3 bg-background/50"
                  >
                    <div className="font-medium text-muted-foreground text-sm">{spec.label}</div>
                    {phones.map((phone) => (
                      <div key={phone.id} className="text-sm text-foreground break-words">
                        {spec.value(phone)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
