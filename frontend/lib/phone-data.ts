// Placeholder phone data for the comparison website
export interface Phone {
  id: string
  brand: string
  model: string
  price: number
  image: string
  rating: number
  reviews: number
  specs: {
    display: string
    processor: string
    ram: string
    storage: string
    camera: string
    battery: string
    weight: string
    dimensions: string
    os: string
    connectivity: string
    sensors: string
    audio: string
    features: string[]
  }
}

export const PHONES: Phone[] = [
  {
    id: "1",
    brand: "Samsung",
    model: "Galaxy S25 Ultra",
    price: 129999,
    image: "/samsung-galaxy-s25-ultra-phone.jpg",
    rating: 4.8,
    reviews: 2543,
    specs: {
      display: '6.8" Dynamic AMOLED 2X, 120Hz',
      processor: "Snapdragon 8 Elite",
      ram: "12GB",
      storage: "256GB",
      camera: "200MP Main, 50MP Ultra-wide, 10MP 3x, 10MP 10x",
      battery: "5000mAh, 45W Fast Charging",
      weight: "218g",
      dimensions: "162.8 x 77.6 x 8.3mm",
      os: "Android 15",
      connectivity: "5G, WiFi 7, Bluetooth 5.4",
      sensors: "Fingerprint, Face Unlock, Accelerometer, Gyro",
      audio: "Stereo Speakers, Dolby Atmos",
      features: ["IP68 Water Resistant", "Gorilla Glass Armor", "Vision Engine AI"],
    },
  },
  {
    id: "2",
    brand: "Apple",
    model: "iPhone 16 Pro Max",
    price: 139999,
    image: "/apple-iphone-16-pro-max-phone.jpg",
    rating: 4.9,
    reviews: 3102,
    specs: {
      display: '6.9" Super Retina XDR, 120Hz ProMotion',
      processor: "A18 Pro",
      ram: "8GB",
      storage: "256GB",
      camera: "48MP Main, 12MP Ultra-wide, 12MP 5x Telephoto",
      battery: "4685mAh, 45W Fast Charging",
      weight: "221g",
      dimensions: "163 x 77.8 x 8.25mm",
      os: "iOS 18",
      connectivity: "5G, WiFi 7, Bluetooth 5.3",
      sensors: "Face ID, Accelerometer, Gyro, Compass",
      audio: "Spatial Audio, Dolby Atmos",
      features: ["IP69 Water Resistant", "Ceramic Shield", "Action Button"],
    },
  },
  {
    id: "3",
    brand: "OnePlus",
    model: "12 Pro",
    price: 79999,
    image: "/oneplus-12-pro-phone.jpg",
    rating: 4.6,
    reviews: 1876,
    specs: {
      display: '6.7" AMOLED, 120Hz',
      processor: "Snapdragon 8 Gen 3",
      ram: "12GB",
      storage: "256GB",
      camera: "50MP Main, 48MP Ultra-wide, 50MP 3x Telephoto",
      battery: "5400mAh, 100W Fast Charging",
      weight: "220g",
      dimensions: "163.1 x 73.9 x 8.8mm",
      os: "OxygenOS 14",
      connectivity: "5G, WiFi 7, Bluetooth 5.4",
      sensors: "Fingerprint, Accelerometer, Gyro",
      audio: "Stereo Speakers, Dolby Atmos",
      features: ["IP69 Water Resistant", "Gorilla Glass Victus 2", "Alert Slider"],
    },
  },
  {
    id: "4",
    brand: "Google",
    model: "Pixel 9 Pro XL",
    price: 109999,
    image: "/google-pixel-9-pro-xl-phone.jpg",
    rating: 4.7,
    reviews: 2156,
    specs: {
      display: '6.8" OLED, 120Hz',
      processor: "Google Tensor G4",
      ram: "16GB",
      storage: "256GB",
      camera: "50MP Main, 42MP Ultra-wide, 10MP 5x Telephoto",
      battery: "5550mAh, 37W Fast Charging",
      weight: "221g",
      dimensions: "162.8 x 72 x 8.5mm",
      os: "Android 15",
      connectivity: "5G, WiFi 7, Bluetooth 5.3",
      sensors: "Fingerprint, Face Unlock, Accelerometer",
      audio: "Stereo Speakers, Spatial Audio",
      features: ["IP68 Water Resistant", "Gorilla Glass Victus 2", "Magic Eraser"],
    },
  },
  {
    id: "5",
    brand: "Xiaomi",
    model: "14 Ultra",
    price: 89999,
    image: "/xiaomi-14-ultra-phone.jpg",
    rating: 4.5,
    reviews: 1654,
    specs: {
      display: '6.73" AMOLED, 120Hz',
      processor: "Snapdragon 8 Gen 3",
      ram: "16GB",
      storage: "512GB",
      camera: "50MP Main, 50MP Ultra-wide, 50MP 3.2x, 50MP 5x",
      battery: "5300mAh, 90W Fast Charging",
      weight: "234g",
      dimensions: "161.5 x 75.3 x 9.2mm",
      os: "HyperOS",
      connectivity: "5G, WiFi 7, Bluetooth 5.4",
      sensors: "Fingerprint, Accelerometer, Gyro",
      audio: "Stereo Speakers, Dolby Atmos",
      features: ["IP68 Water Resistant", "Gorilla Glass Victus", "Leica Optics"],
    },
  },
  {
    id: "6",
    brand: "Vivo",
    model: "X100 Pro",
    price: 99999,
    image: "/vivo-x100-pro-phone.jpg",
    rating: 4.6,
    reviews: 1432,
    specs: {
      display: '6.78" AMOLED, 120Hz',
      processor: "Snapdragon 8 Gen 3",
      ram: "12GB",
      storage: "256GB",
      camera: "50MP Main, 50MP Ultra-wide, 50MP 3.5x, 12MP 10x",
      battery: "5400mAh, 80W Fast Charging",
      weight: "228g",
      dimensions: "162.17 x 75.25 x 8.26mm",
      os: "FuntouchOS",
      connectivity: "5G, WiFi 7, Bluetooth 5.4",
      sensors: "Fingerprint, Accelerometer, Gyro",
      audio: "Stereo Speakers, Dolby Atmos",
      features: ["IP68 Water Resistant", "Gorilla Glass Victus 2", "Zeiss Optics"],
    },
  },
]

export const BRANDS = Array.from(new Set(PHONES.map((p) => p.brand))).sort()

export const PRICE_RANGES = [
  { label: "Under 50K", min: 0, max: 50000 },
  { label: "50K - 75K", min: 50000, max: 75000 },
  { label: "75K - 100K", min: 75000, max: 100000 },
  { label: "100K - 150K", min: 100000, max: 150000 },
  { label: "Above 150K", min: 150000, max: Number.POSITIVE_INFINITY },
]

export const FILTER_CATEGORIES = ["Brand", "Price Range", "RAM", "Storage", "Display", "Camera", "Battery", "Processor"]
