"use client"

import { ChevronDown, X } from "lucide-react"
import { useState } from "react"
import type { FilterState } from "@/lib/types"
import { BRANDS, PRICE_RANGES } from "@/lib/phone-data"

interface FilterSidebarProps {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
  onClose?: () => void
  isOpen?: boolean
}

export function FilterSidebar({ filters, onFilterChange, onClose, isOpen = true }: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    brand: true,
    price: true,
    ram: false,
    storage: false,
  })

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const handleBrandChange = (brand: string) => {
    const newBrands = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand]
    onFilterChange({ ...filters, brands: newBrands })
  }

  const handlePriceChange = (min: number, max: number) => {
    onFilterChange({ ...filters, priceRange: [min, max] })
  }

  const handleRamChange = (ram: string) => {
    const newRam = filters.ram.includes(ram) ? filters.ram.filter((r) => r !== ram) : [...filters.ram, ram]
    onFilterChange({ ...filters, ram: newRam })
  }

  const handleStorageChange = (storage: string) => {
    const newStorage = filters.storage.includes(storage)
      ? filters.storage.filter((s) => s !== storage)
      : [...filters.storage, storage]
    onFilterChange({ ...filters, storage: newStorage })
  }

  const handleSortChange = (sortBy: "price-low" | "price-high" | "newest" | "popular") => {
    onFilterChange({ ...filters, sortBy })
  }

  if (!isOpen) return null

  return (
    <div className="bg-background border-r border-border p-4 h-full overflow-y-auto">
      {/* Close button for mobile */}
      {onClose && (
        <button onClick={onClose} className="md:hidden mb-4 p-2 hover:bg-accent rounded-lg">
          <X className="w-5 h-5" />
        </button>
      )}

      {/* Sort Options */}
      <div className="mb-6">
        <h3 className="font-semibold text-foreground mb-3">Sort By</h3>
        <div className="space-y-2">
          {[
            { value: "popular", label: "Popular" },
            { value: "price-low", label: "Price: Low to High" },
            { value: "price-high", label: "Price: High to Low" },
            { value: "newest", label: "Newest" },
          ].map((option) => (
            <label key={option.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="sort"
                value={option.value}
                checked={filters.sortBy === option.value}
                onChange={() => handleSortChange(option.value as "price-low" | "price-high" | "newest" | "popular")}
                className="w-4 h-4"
              />
              <span className="text-sm text-foreground">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brand Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection("brand")}
          className="flex items-center justify-between w-full mb-3 font-semibold text-foreground hover:text-primary transition-colors"
        >
          Brand
          <ChevronDown className={`w-4 h-4 transition-transform ${expandedSections.brand ? "rotate-180" : ""}`} />
        </button>
        {expandedSections.brand && (
          <div className="space-y-2 pl-2">
            {BRANDS.map((brand) => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() => handleBrandChange(brand)}
                  className="w-4 h-4 rounded"
                />
                <span className="text-sm text-foreground">{brand}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection("price")}
          className="flex items-center justify-between w-full mb-3 font-semibold text-foreground hover:text-primary transition-colors"
        >
          Price Range
          <ChevronDown className={`w-4 h-4 transition-transform ${expandedSections.price ? "rotate-180" : ""}`} />
        </button>
        {expandedSections.price && (
          <div className="space-y-2 pl-2">
            {PRICE_RANGES.map((range) => (
              <label key={range.label} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  checked={filters.priceRange[0] === range.min && filters.priceRange[1] === range.max}
                  onChange={() => handlePriceChange(range.min, range.max)}
                  className="w-4 h-4"
                />
                <span className="text-sm text-foreground">{range.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* RAM Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection("ram")}
          className="flex items-center justify-between w-full mb-3 font-semibold text-foreground hover:text-primary transition-colors"
        >
          RAM
          <ChevronDown className={`w-4 h-4 transition-transform ${expandedSections.ram ? "rotate-180" : ""}`} />
        </button>
        {expandedSections.ram && (
          <div className="space-y-2 pl-2">
            {["8GB", "12GB", "16GB"].map((ram) => (
              <label key={ram} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.ram.includes(ram)}
                  onChange={() => handleRamChange(ram)}
                  className="w-4 h-4 rounded"
                />
                <span className="text-sm text-foreground">{ram}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Storage Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection("storage")}
          className="flex items-center justify-between w-full mb-3 font-semibold text-foreground hover:text-primary transition-colors"
        >
          Storage
          <ChevronDown className={`w-4 h-4 transition-transform ${expandedSections.storage ? "rotate-180" : ""}`} />
        </button>
        {expandedSections.storage && (
          <div className="space-y-2 pl-2">
            {["128GB", "256GB", "512GB"].map((storage) => (
              <label key={storage} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.storage.includes(storage)}
                  onChange={() => handleStorageChange(storage)}
                  className="w-4 h-4 rounded"
                />
                <span className="text-sm text-foreground">{storage}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
