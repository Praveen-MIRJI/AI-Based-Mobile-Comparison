// Type definitions for the app
export interface FilterState {
  brands: string[]
  priceRange: [number, number]
  ram: number[]
  storage: number[]
  searchQuery: string
  sortBy: "price-low" | "price-high" | "newest" | "popular"
}

export interface ComparisonPhone {
  id: string
  selected: boolean
}

export interface Phone {
  id: string
  brand: string
  model: string
  series: string
  releaseDate: string
  countryAvailability: string[]
  price: number
  os: string
  ui: string
  warranty: string
  madeIn: string
  
  design: {
    dimensions: string
    weight: string
    material: string[]
    finish: string
    colors: string[]
    waterDustResistance: string
    foldable: string | boolean
    simType: string
    microSDSupport: string | boolean
  }
  
  display: {
    sizeInches: string | number
    resolution: string
    ppi: string | number
    type: string
    refreshRate: string
    touchSamplingRate: string | number
    hdr: string
    brightness: {
      typical: string | number
      peak: string | number
    }
    curved: string | boolean
    notchType: string
    alwaysOn: string | boolean
  }
  
  variants: Array<{
    ram: number
    storage: number
    price: number
  }>
  
  performance: {
    chipset: string
    cpu: string
    gpu: string
    ram: string
    storageType: string
    expandableStorage: string | boolean
    benchmark: {
      antutu: string | number
      geekbench: string | number
    }
    npu: string
  }
  
  camera: {
    rear: Array<{
      type: string
      mp: number
      aperture: string
      pixelSize: string
    }>
    front: {
      mp: string | number
      aperture: string
    }
    video: {
      "4K": string | number
      "8K": string | number
    }
  }
  
  battery: {
    type: string
    capacity: string | number
    fastCharging: string
    wirelessCharging: string
    removable: string | boolean
  }
  
  connectivity: {
    network: string[]
    wifi: string
    bluetooth: string
    nfc: string | boolean
    gps: string[]
  }
  
  sensors: string[]
  audio: {
    speakers: string
    jack3_5mm: string | boolean
    hiResAudio: string | boolean
  }
  softwareFeatures: string[]
  misc: string[]
  
  image: string
  images: string[]
  rating: number
  reviews: number
}
