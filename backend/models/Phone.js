const mongoose = require('mongoose');

// Design Schema
const designSchema = new mongoose.Schema({
  dimensions: { type: String, default: null },
  weight: { type: String, default: null },
  material: { type: [String], default: [] },
  finish: { type: String, default: null },
  colors: { type: [String], default: [] },
  waterDustResistance: { type: String, default: null },
  foldable: { type: Boolean, default: null },
  simType: { type: String, default: null },
  microSDSupport: { type: Boolean, default: null }
});

// Display Schema
const displaySchema = new mongoose.Schema({
  sizeInches: { type: Number, default: null },
  resolution: { type: String, default: null },
  ppi: { type: Number, default: null },
  type: { type: String, default: null },
  refreshRate: { type: String, default: null },
  touchSamplingRate: { type: Number, default: null },
  hdr: { type: String, default: null },
  brightness: {
    typical: { type: Number, default: null },
    peak: { type: Number, default: null }
  },
  curved: { type: Boolean, default: null },
  notchType: { type: String, default: null },
  alwaysOn: { type: Boolean, default: null }
});

// Variant Schema
const variantSchema = new mongoose.Schema({
  ram: { type: Number, required: true },
  storage: { type: Number, required: true },
  price: { type: Number, required: true }
});

// Performance Schema
const performanceSchema = new mongoose.Schema({
  chipset: { type: String, default: null },
  cpu: { type: String, default: null },
  gpu: { type: String, default: null },
  ram: { type: String, default: null },
  storageType: { type: String, default: null },
  expandableStorage: { type: Boolean, default: null },
  benchmark: {
    antutu: { type: Number, default: null },
    geekbench: { type: Number, default: null }
  },
  npu: { type: String, default: null }
});

// Camera Schema
const cameraSchema = new mongoose.Schema({
  rear: [{
    type: { type: String, required: true },
    mp: { type: Number, required: true },
    aperture: { type: String, default: null },
    pixelSize: { type: String, default: null }
  }],
  front: {
    mp: { type: Number, default: null },
    aperture: { type: String, default: null }
  },
  video: {
    "4K": { type: Number, default: null },
    "8K": { type: Number, default: null }
  }
});

// Battery Schema
const batterySchema = new mongoose.Schema({
  type: { type: String, default: null },
  capacity: { type: Number, default: null },
  fastCharging: { type: String, default: null },
  wirelessCharging: { type: String, default: null },
  removable: { type: Boolean, default: null }
});

// Connectivity Schema
const connectivitySchema = new mongoose.Schema({
  network: { type: [String], default: [] },
  wifi: { type: String, default: null },
  bluetooth: { type: String, default: null },
  nfc: { type: Boolean, default: null },
  gps: { type: [String], default: [] }
});

// Audio Schema
const audioSchema = new mongoose.Schema({
  speakers: { type: String, default: null },
  jack3_5mm: { type: Boolean, default: null },
  hiResAudio: { type: Boolean, default: null }
});

// Main Phone Schema
const phoneSchema = new mongoose.Schema({
  brand: { type: String, required: true, index: true },
  model: { type: String, required: true, index: true },
  series: { type: String, default: null },
  releaseDate: { type: Date, default: null },
  countryAvailability: { type: [String], default: [] },
  price: { type: Number, required: true, index: true },
  os: { type: String, default: null },
  ui: { type: String, default: null },
  warranty: { type: String, default: null },
  madeIn: { type: String, default: null },
  
  design: designSchema,
  display: displaySchema,
  variants: [variantSchema],
  performance: performanceSchema,
  camera: cameraSchema,
  battery: batterySchema,
  connectivity: connectivitySchema,
  sensors: { type: [String], default: [] },
  audio: audioSchema,
  softwareFeatures: { type: [String], default: [] },
  misc: { type: [String], default: [] },
  
  // Additional fields for frontend compatibility
  image: { type: String, default: null },
  images: { 
    type: [String], 
    default: [],
    validate: {
      validator: function(v) {
        return v.every(url => url.startsWith('http'));
      },
      message: 'All image URLs must be valid HTTP URLs'
    }
  },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviews: { type: Number, default: 0, min: 0 },
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Update the updatedAt field before saving
phoneSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Create indexes for better query performance
phoneSchema.index({ brand: 1, model: 1 });
phoneSchema.index({ price: 1 });
phoneSchema.index({ 'performance.chipset': 1 });
phoneSchema.index({ 'display.sizeInches': 1 });

module.exports = mongoose.model('Phone', phoneSchema);
