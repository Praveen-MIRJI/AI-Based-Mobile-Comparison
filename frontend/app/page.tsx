"use client"

import { useState, useMemo, useEffect } from "react"
import { Header } from "@/components/header"
import { FilterSidebar } from "@/components/filter-sidebar"
import { PhoneGrid } from "@/components/phone-grid"
import { ComparisonTable } from "@/components/comparison-table"
import { Chatbot } from "@/components/chatbot"
import { RecommendationSection } from "@/components/recommendation-section"
import type { FilterState } from "@/lib/types"
import { phoneApi, type Phone, type PhoneFilters } from "@/lib/api"
import { Menu } from "lucide-react"

export default function Home() {
  const [filters, setFilters] = useState<FilterState>({
    brands: [],
    priceRange: [0, Number.POSITIVE_INFINITY],
    ram: [],
    storage: [],
    searchQuery: "",
    sortBy: "popular",
  })

  const [selectedPhones, setSelectedPhones] = useState<string[]>([])
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [phones, setPhones] = useState<Phone[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch phones from API
  useEffect(() => {
    const fetchPhones = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const apiFilters: PhoneFilters = {
          brand: filters.brands.length > 0 ? filters.brands.join(',') : undefined,
          minPrice: filters.priceRange[0] > 0 ? filters.priceRange[0] : undefined,
          maxPrice: filters.priceRange[1] < Number.POSITIVE_INFINITY ? filters.priceRange[1] : undefined,
          ram: filters.ram.length > 0 ? filters.ram.join(',') : undefined,
          storage: filters.storage.length > 0 ? filters.storage.join(',') : undefined,
          search: filters.searchQuery || undefined,
          sortBy: filters.sortBy === 'popular' ? 'rating' : filters.sortBy,
          sortOrder: filters.sortBy === 'price-high' ? 'desc' : 'asc',
          limit: 50
        }

        const response = await phoneApi.getPhones(apiFilters)
        setPhones(response.data)
      } catch (err) {
        console.error('Error fetching phones:', err)
        setError(err instanceof Error ? err.message : 'Failed to fetch phones')
      } finally {
        setLoading(false)
      }
    }

    fetchPhones()
  }, [filters])

  const filteredPhones = phones

  const handleCompare = (phone: Phone) => {
    setSelectedPhones((prev) => {
      if (prev.includes(phone.id)) {
        return prev.filter((id) => id !== phone.id)
      } else if (prev.length < 3) {
        return [...prev, phone.id]
      }
      return prev
    })
  }

  const handleRemoveFromComparison = (phoneId: string) => {
    setSelectedPhones((prev) => prev.filter((id) => id !== phoneId))
  }

  const comparisonPhones = phones.filter((p) => selectedPhones.includes(p.id))

  return (
    <div className="min-h-screen bg-background">
      <Header
        searchQuery={filters.searchQuery}
        onSearchChange={(query) => setFilters({ ...filters, searchQuery: query })}
      />

      <div className="flex">
        {/* Sidebar - Desktop */}
        <div className="hidden md:block w-64 border-r border-border">
          <FilterSidebar filters={filters} onFilterChange={setFilters} />
        </div>

        {/* Sidebar - Mobile */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-30 md:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
            <div className="absolute left-0 top-0 bottom-0 w-64 bg-background border-r border-border overflow-y-auto">
              <FilterSidebar
                filters={filters}
                onFilterChange={setFilters}
                onClose={() => setSidebarOpen(false)}
                isOpen={true}
              />
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 p-2 sm:p-4 md:p-6">
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden mb-3 sm:mb-4 flex items-center gap-2 px-3 sm:px-4 py-2 text-sm sm:text-base bg-accent rounded-lg hover:bg-accent/80 transition-colors w-full sm:w-auto"
          >
            <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
            Filters
          </button>

          {/* Comparison Section */}
          {selectedPhones.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">Comparison ({selectedPhones.length}/3)</h2>
              <div className="overflow-x-auto">
                <ComparisonTable phones={comparisonPhones} onRemove={handleRemoveFromComparison} />
              </div>
            </div>
          )}

          {/* Recommendation Section */}
          <div className="mb-8">
            <RecommendationSection allPhones={phones} onCompare={handleCompare} selectedPhones={selectedPhones} />
          </div>

          {/* Phone Grid */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              All Phones ({filteredPhones.length})
            </h2>
            
            {loading && (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-muted-foreground">Loading phones...</p>
                </div>
              </div>
            )}
            
            {error && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-4">
                <p className="text-destructive font-medium">Error loading phones</p>
                <p className="text-destructive/80 text-sm">{error}</p>
              </div>
            )}
            
            {!loading && !error && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                <PhoneGrid phones={filteredPhones} selectedPhones={selectedPhones} onCompare={handleCompare} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Chatbot */}
      <Chatbot />
    </div>
  )
}
