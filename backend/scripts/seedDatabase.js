const mongoose = require('mongoose');
const Phone = require('../models/Phone');
require('dotenv').config();

const samplePhones = [
  {
    brand: "Samsung",
    model: "Galaxy S25",
    series: "Ultra",
    releaseDate: new Date("2025-10-01"),
    countryAvailability: ["IN", "US", "UK"],
    price: 75000,
    os: "Android 15",
    ui: "One UI 6",
    warranty: "1 Year",
    madeIn: "Vietnam",
    
    design: {
      dimensions: "165 x 75 x 8 mm",
      weight: "210g",
      material: ["Glass", "Aluminium"],
      finish: "Matte",
      colors: ["Black", "Silver", "Blue"],
      waterDustResistance: "IP68",
      foldable: false,
      simType: "Dual SIM (Nano + eSIM)",
      microSDSupport: false
    },
    
    display: {
      sizeInches: 6.9,
      resolution: "3200x1440",
      ppi: 525,
      type: "Dynamic AMOLED 2X",
      refreshRate: "120Hz",
      touchSamplingRate: 240,
      hdr: "HDR10+",
      brightness: { typical: 1200, peak: 1750 },
      curved: true,
      notchType: "Punch-Hole",
      alwaysOn: true
    },
    
    variants: [
      { ram: 8, storage: 128, price: 75000 },
      { ram: 12, storage: 256, price: 85000 }
    ],
    
    performance: {
      chipset: "Snapdragon 8 Gen 3",
      cpu: "Octa-core",
      gpu: "Adreno 750",
      ram: "LPDDR5",
      storageType: "UFS 4.0",
      expandableStorage: false,
      benchmark: { antutu: 1200000, geekbench: 4500 },
      npu: "Hexagon AI Engine"
    },
    
    camera: {
      rear: [
        { type: "Main", mp: 200, aperture: "f/1.7", pixelSize: "1.2µm" },
        { type: "UltraWide", mp: 12, aperture: "f/2.2" }
      ],
      front: { mp: 40, aperture: "f/2.0" },
      video: { "4K": 60, "8K": 30 }
    },
    
    battery: {
      type: "Li-ion",
      capacity: 5000,
      fastCharging: "45W",
      wirelessCharging: "15W",
      removable: false
    },
    
    connectivity: {
      network: ["2G", "3G", "4G", "5G"],
      wifi: "6E",
      bluetooth: "5.3",
      nfc: true,
      gps: ["A-GPS", "GLONASS", "Galileo"]
    },
    
    sensors: ["Fingerprint", "Accelerometer", "Gyroscope", "Proximity", "Compass"],
    audio: { speakers: "Stereo", jack3_5mm: false, hiResAudio: true },
    softwareFeatures: ["AI Camera", "Gesture Navigation", "Split Screen"],
    misc: ["S Pen support", "Charger included", "CE Certified"],
    
    image: "https://res.cloudinary.com/demo/image/upload/v1640995123/samsung-galaxy-s25-ultra.jpg",
    images: [
      "https://res.cloudinary.com/demo/image/upload/v1640995123/samsung-galaxy-s25-ultra-front.jpg",
      "https://res.cloudinary.com/demo/image/upload/v1640995123/samsung-galaxy-s25-ultra-back.jpg",
      "https://res.cloudinary.com/demo/image/upload/v1640995123/samsung-galaxy-s25-ultra-side.jpg",
      "https://res.cloudinary.com/demo/image/upload/v1640995123/samsung-galaxy-s25-ultra-camera.jpg"
    ],
    rating: 4.8,
    reviews: 1250
  },
  {
    brand: "Apple",
    model: "iPhone 16 Pro",
    series: "Pro",
    releaseDate: new Date("2024-09-20"),
    countryAvailability: ["IN", "US", "UK", "CA"],
    price: 120000,
    os: "iOS 18",
    ui: "iOS",
    warranty: "1 Year",
    madeIn: "China",
    
    design: {
      dimensions: "159.3 x 76.1 x 8.3 mm",
      weight: "187g",
      material: ["Glass", "Titanium"],
      finish: "Matte",
      colors: ["Space Black", "White", "Natural Titanium", "Blue Titanium"],
      waterDustResistance: "IP68",
      foldable: false,
      simType: "Dual SIM (Nano + eSIM)",
      microSDSupport: false
    },
    
    display: {
      sizeInches: 6.3,
      resolution: "2556x1179",
      ppi: 460,
      type: "Super Retina XDR",
      refreshRate: "120Hz",
      touchSamplingRate: 120,
      hdr: "HDR10",
      brightness: { typical: 1000, peak: 2000 },
      curved: false,
      notchType: "Dynamic Island",
      alwaysOn: true
    },
    
    variants: [
      { ram: 8, storage: 128, price: 120000 },
      { ram: 8, storage: 256, price: 135000 },
      { ram: 8, storage: 512, price: 165000 }
    ],
    
    performance: {
      chipset: "A18 Pro",
      cpu: "Hexa-core",
      gpu: "6-core GPU",
      ram: "LPDDR5",
      storageType: "NVMe",
      expandableStorage: false,
      benchmark: { antutu: 1100000, geekbench: 4200 },
      npu: "Neural Engine"
    },
    
    camera: {
      rear: [
        { type: "Main", mp: 48, aperture: "f/1.78", pixelSize: "1.2µm" },
        { type: "UltraWide", mp: 12, aperture: "f/2.2" },
        { type: "Telephoto", mp: 12, aperture: "f/2.8" }
      ],
      front: { mp: 12, aperture: "f/1.9" },
      video: { "4K": 60, "8K": 30 }
    },
    
    battery: {
      type: "Li-ion",
      capacity: 3350,
      fastCharging: "20W",
      wirelessCharging: "15W",
      removable: false
    },
    
    connectivity: {
      network: ["2G", "3G", "4G", "5G"],
      wifi: "6E",
      bluetooth: "5.3",
      nfc: true,
      gps: ["A-GPS", "GLONASS", "Galileo", "QZSS"]
    },
    
    sensors: ["Face ID", "Accelerometer", "Gyroscope", "Proximity", "Compass", "Barometer"],
    audio: { speakers: "Stereo", jack3_5mm: false, hiResAudio: true },
    softwareFeatures: ["Face ID", "Siri", "AirDrop", "Continuity"],
    misc: ["MagSafe", "Lightning port", "CE Certified"],
    
    image: "https://res.cloudinary.com/demo/image/upload/v1640995123/apple-iphone-16-pro.jpg",
    images: [
      "https://res.cloudinary.com/demo/image/upload/v1640995123/apple-iphone-16-pro-front.jpg",
      "https://res.cloudinary.com/demo/image/upload/v1640995123/apple-iphone-16-pro-back.jpg",
      "https://res.cloudinary.com/demo/image/upload/v1640995123/apple-iphone-16-pro-side.jpg",
      "https://res.cloudinary.com/demo/image/upload/v1640995123/apple-iphone-16-pro-camera.jpg"
    ],
    rating: 4.9,
    reviews: 2100
  },
  {
    brand: "Google",
    model: "Pixel 9 Pro",
    series: "Pro",
    releaseDate: new Date("2024-10-15"),
    countryAvailability: ["IN", "US", "UK", "AU"],
    price: 85000,
    os: "Android 15",
    ui: "Pixel UI",
    warranty: "1 Year",
    madeIn: "China",
    
    design: {
      dimensions: "162.6 x 76.5 x 8.5 mm",
      weight: "213g",
      material: ["Glass", "Aluminium"],
      finish: "Matte",
      colors: ["Obsidian", "Porcelain", "Bay"],
      waterDustResistance: "IP68",
      foldable: false,
      simType: "Dual SIM (Nano + eSIM)",
      microSDSupport: false
    },
    
    display: {
      sizeInches: 6.3,
      resolution: "2400x1080",
      ppi: 416,
      type: "LTPO OLED",
      refreshRate: "120Hz",
      touchSamplingRate: 240,
      hdr: "HDR10+",
      brightness: { typical: 1000, peak: 2000 },
      curved: false,
      notchType: "Punch-Hole",
      alwaysOn: true
    },
    
    variants: [
      { ram: 12, storage: 128, price: 85000 },
      { ram: 12, storage: 256, price: 95000 },
      { ram: 12, storage: 512, price: 115000 }
    ],
    
    performance: {
      chipset: "Google Tensor G4",
      cpu: "Octa-core",
      gpu: "Mali-G715",
      ram: "LPDDR5X",
      storageType: "UFS 4.0",
      expandableStorage: false,
      benchmark: { antutu: 950000, geekbench: 3800 },
      npu: "Google AI"
    },
    
    camera: {
      rear: [
        { type: "Main", mp: 50, aperture: "f/1.68", pixelSize: "1.2µm" },
        { type: "UltraWide", mp: 48, aperture: "f/2.0" },
        { type: "Telephoto", mp: 48, aperture: "f/2.8" }
      ],
      front: { mp: 10.5, aperture: "f/2.2" },
      video: { "4K": 60, "8K": 30 }
    },
    
    battery: {
      type: "Li-ion",
      capacity: 5050,
      fastCharging: "30W",
      wirelessCharging: "23W",
      removable: false
    },
    
    connectivity: {
      network: ["2G", "3G", "4G", "5G"],
      wifi: "7",
      bluetooth: "5.3",
      nfc: true,
      gps: ["A-GPS", "GLONASS", "Galileo", "QZSS"]
    },
    
    sensors: ["Fingerprint", "Accelerometer", "Gyroscope", "Proximity", "Compass", "Barometer"],
    audio: { speakers: "Stereo", jack3_5mm: false, hiResAudio: true },
    softwareFeatures: ["Google Assistant", "Call Screen", "Magic Eraser", "Real Tone"],
    misc: ["Titan M security", "USB-C", "CE Certified"],
    
    image: "https://res.cloudinary.com/demo/image/upload/v1640995123/google-pixel-9-pro.jpg",
    images: [
      "https://res.cloudinary.com/demo/image/upload/v1640995123/google-pixel-9-pro-front.jpg",
      "https://res.cloudinary.com/demo/image/upload/v1640995123/google-pixel-9-pro-back.jpg",
      "https://res.cloudinary.com/demo/image/upload/v1640995123/google-pixel-9-pro-side.jpg",
      "https://res.cloudinary.com/demo/image/upload/v1640995123/google-pixel-9-pro-camera.jpg"
    ],
    rating: 4.7,
    reviews: 890
  },
  {
    brand: "OnePlus",
    model: "12 Pro",
    series: "Pro",
    releaseDate: new Date("2024-01-23"),
    countryAvailability: ["IN", "US", "UK", "EU"],
    price: 65000,
    os: "Android 14",
    ui: "OxygenOS 14",
    warranty: "1 Year",
    madeIn: "China",
    
    design: {
      dimensions: "163.3 x 75.8 x 8.9 mm",
      weight: "210g",
      material: ["Glass", "Aluminium"],
      finish: "Matte",
      colors: ["Silky Black", "Emerald Forest"],
      waterDustResistance: "IP65",
      foldable: false,
      simType: "Dual SIM (Nano + eSIM)",
      microSDSupport: false
    },
    
    display: {
      sizeInches: 6.82,
      resolution: "3168x1440",
      ppi: 510,
      type: "LTPO AMOLED",
      refreshRate: "120Hz",
      touchSamplingRate: 240,
      hdr: "HDR10+",
      brightness: { typical: 1000, peak: 1600 },
      curved: true,
      notchType: "Punch-Hole",
      alwaysOn: true
    },
    
    variants: [
      { ram: 12, storage: 256, price: 65000 },
      { ram: 16, storage: 512, price: 75000 }
    ],
    
    performance: {
      chipset: "Snapdragon 8 Gen 3",
      cpu: "Octa-core",
      gpu: "Adreno 750",
      ram: "LPDDR5X",
      storageType: "UFS 4.0",
      expandableStorage: false,
      benchmark: { antutu: 1100000, geekbench: 4200 },
      npu: "Hexagon AI Engine"
    },
    
    camera: {
      rear: [
        { type: "Main", mp: 50, aperture: "f/1.8", pixelSize: "1.0µm" },
        { type: "UltraWide", mp: 48, aperture: "f/2.2" },
        { type: "Telephoto", mp: 64, aperture: "f/2.6" }
      ],
      front: { mp: 32, aperture: "f/2.4" },
      video: { "4K": 60, "8K": 30 }
    },
    
    battery: {
      type: "Li-ion",
      capacity: 5400,
      fastCharging: "100W",
      wirelessCharging: "50W",
      removable: false
    },
    
    connectivity: {
      network: ["2G", "3G", "4G", "5G"],
      wifi: "7",
      bluetooth: "5.4",
      nfc: true,
      gps: ["A-GPS", "GLONASS", "Galileo", "BDS"]
    },
    
    sensors: ["Fingerprint", "Accelerometer", "Gyroscope", "Proximity", "Compass", "Barometer"],
    audio: { speakers: "Stereo", jack3_5mm: false, hiResAudio: true },
    softwareFeatures: ["Always On Display", "Gaming Mode", "Zen Mode"],
    misc: ["Alert Slider", "Charger included", "CE Certified"],
    
    image: "https://res.cloudinary.com/demo/image/upload/v1640995123/oneplus-12-pro.jpg",
    images: [
      "https://res.cloudinary.com/demo/image/upload/v1640995123/oneplus-12-pro-front.jpg",
      "https://res.cloudinary.com/demo/image/upload/v1640995123/oneplus-12-pro-back.jpg",
      "https://res.cloudinary.com/demo/image/upload/v1640995123/oneplus-12-pro-side.jpg",
      "https://res.cloudinary.com/demo/image/upload/v1640995123/oneplus-12-pro-camera.jpg"
    ],
    rating: 4.6,
    reviews: 750
  },
  {
    brand: "Xiaomi",
    model: "14 Ultra",
    series: "Ultra",
    releaseDate: new Date("2024-02-22"),
    countryAvailability: ["IN", "CN", "EU"],
    price: 95000,
    os: "Android 14",
    ui: "MIUI 15",
    warranty: "1 Year",
    madeIn: "China",
    
    design: {
      dimensions: "161.4 x 75.3 x 9.2 mm",
      weight: "224g",
      material: ["Glass", "Titanium"],
      finish: "Matte",
      colors: ["Black", "White", "Blue"],
      waterDustResistance: "IP68",
      foldable: false,
      simType: "Dual SIM (Nano + eSIM)",
      microSDSupport: false
    },
    
    display: {
      sizeInches: 6.73,
      resolution: "3200x1440",
      ppi: 522,
      type: "LTPO AMOLED",
      refreshRate: "120Hz",
      touchSamplingRate: 240,
      hdr: "HDR10+",
      brightness: { typical: 1000, peak: 3000 },
      curved: true,
      notchType: "Punch-Hole",
      alwaysOn: true
    },
    
    variants: [
      { ram: 12, storage: 256, price: 95000 },
      { ram: 16, storage: 512, price: 105000 },
      { ram: 16, storage: 1024, price: 125000 }
    ],
    
    performance: {
      chipset: "Snapdragon 8 Gen 3",
      cpu: "Octa-core",
      gpu: "Adreno 750",
      ram: "LPDDR5X",
      storageType: "UFS 4.0",
      expandableStorage: false,
      benchmark: { antutu: 1200000, geekbench: 4500 },
      npu: "Hexagon AI Engine"
    },
    
    camera: {
      rear: [
        { type: "Main", mp: 50, aperture: "f/1.63", pixelSize: "1.6µm" },
        { type: "UltraWide", mp: 50, aperture: "f/1.8" },
        { type: "Telephoto", mp: 50, aperture: "f/2.5" },
        { type: "Periscope", mp: 50, aperture: "f/2.6" }
      ],
      front: { mp: 32, aperture: "f/2.0" },
      video: { "4K": 60, "8K": 30 }
    },
    
    battery: {
      type: "Li-ion",
      capacity: 5300,
      fastCharging: "90W",
      wirelessCharging: "50W",
      removable: false
    },
    
    connectivity: {
      network: ["2G", "3G", "4G", "5G"],
      wifi: "7",
      bluetooth: "5.4",
      nfc: true,
      gps: ["A-GPS", "GLONASS", "Galileo", "BDS", "QZSS"]
    },
    
    sensors: ["Fingerprint", "Accelerometer", "Gyroscope", "Proximity", "Compass", "Barometer"],
    audio: { speakers: "Stereo", jack3_5mm: false, hiResAudio: true },
    softwareFeatures: ["Leica Camera", "AI Photography", "Gaming Mode"],
    misc: ["Leica Partnership", "Charger included", "CE Certified"],
    
    image: "https://res.cloudinary.com/demo/image/upload/v1640995123/xiaomi-14-ultra.jpg",
    images: [
      "https://res.cloudinary.com/demo/image/upload/v1640995123/xiaomi-14-ultra-front.jpg",
      "https://res.cloudinary.com/demo/image/upload/v1640995123/xiaomi-14-ultra-back.jpg",
      "https://res.cloudinary.com/demo/image/upload/v1640995123/xiaomi-14-ultra-side.jpg",
      "https://res.cloudinary.com/demo/image/upload/v1640995123/xiaomi-14-ultra-camera.jpg"
    ],
    rating: 4.5,
    reviews: 420
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://praveen:praveen%402004@phones.be6jzgh.mongodb.net/?retryWrites=true&w=majority&appName=phones');
    
    console.log('Connected to MongoDB');
    
    // Clear existing data
    await Phone.deleteMany({});
    console.log('Cleared existing phone data');
    
    // Insert sample data
    const phones = await Phone.insertMany(samplePhones);
    console.log(`Inserted ${phones.length} phones`);
    
    // Display summary
    console.log('\n=== Database Seeded Successfully ===');
    console.log('Sample phones added:');
    phones.forEach(phone => {
      console.log(`- ${phone.brand} ${phone.model} (₹${phone.price.toLocaleString()})`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seeder
seedDatabase();
