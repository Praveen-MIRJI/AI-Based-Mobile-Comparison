const express = require('express');
const router = express.Router();
const Phone = require('../models/Phone');

// Helper function to format phone data for frontend
const formatPhoneForFrontend = (phone) => {
  return {
    id: phone._id.toString(),
    brand: phone.brand,
    model: phone.model,
    series: phone.series || 'No',
    releaseDate: phone.releaseDate || 'No',
    countryAvailability: phone.countryAvailability.length > 0 ? phone.countryAvailability : ['No'],
    price: phone.price,
    os: phone.os || 'No',
    ui: phone.ui || 'No',
    warranty: phone.warranty || 'No',
    madeIn: phone.madeIn || 'No',
    
    // Design
    design: {
      dimensions: phone.design?.dimensions || 'No',
      weight: phone.design?.weight || 'No',
      material: phone.design?.material?.length > 0 ? phone.design.material : ['No'],
      finish: phone.design?.finish || 'No',
      colors: phone.design?.colors?.length > 0 ? phone.design.colors : ['No'],
      waterDustResistance: phone.design?.waterDustResistance || 'No',
      foldable: phone.design?.foldable !== null ? phone.design.foldable : 'No',
      simType: phone.design?.simType || 'No',
      microSDSupport: phone.design?.microSDSupport !== null ? phone.design.microSDSupport : 'No'
    },
    
    // Display
    display: {
      sizeInches: phone.display?.sizeInches || 'No',
      resolution: phone.display?.resolution || 'No',
      ppi: phone.display?.ppi || 'No',
      type: phone.display?.type || 'No',
      refreshRate: phone.display?.refreshRate || 'No',
      touchSamplingRate: phone.display?.touchSamplingRate || 'No',
      hdr: phone.display?.hdr || 'No',
      brightness: {
        typical: phone.display?.brightness?.typical || 'No',
        peak: phone.display?.brightness?.peak || 'No'
      },
      curved: phone.display?.curved !== null ? phone.display.curved : 'No',
      notchType: phone.display?.notchType || 'No',
      alwaysOn: phone.display?.alwaysOn !== null ? phone.display.alwaysOn : 'No'
    },
    
    // Variants
    variants: phone.variants || [],
    
    // Performance
    performance: {
      chipset: phone.performance?.chipset || 'No',
      cpu: phone.performance?.cpu || 'No',
      gpu: phone.performance?.gpu || 'No',
      ram: phone.performance?.ram || 'No',
      storageType: phone.performance?.storageType || 'No',
      expandableStorage: phone.performance?.expandableStorage !== null ? phone.performance.expandableStorage : 'No',
      benchmark: {
        antutu: phone.performance?.benchmark?.antutu || 'No',
        geekbench: phone.performance?.benchmark?.geekbench || 'No'
      },
      npu: phone.performance?.npu || 'No'
    },
    
    // Camera
    camera: {
      rear: phone.camera?.rear || [],
      front: {
        mp: phone.camera?.front?.mp || 'No',
        aperture: phone.camera?.front?.aperture || 'No'
      },
      video: {
        "4K": phone.camera?.video?.["4K"] || 'No',
        "8K": phone.camera?.video?.["8K"] || 'No'
      }
    },
    
    // Battery
    battery: {
      type: phone.battery?.type || 'No',
      capacity: phone.battery?.capacity || 'No',
      fastCharging: phone.battery?.fastCharging || 'No',
      wirelessCharging: phone.battery?.wirelessCharging || 'No',
      removable: phone.battery?.removable !== null ? phone.battery.removable : 'No'
    },
    
    // Connectivity
    connectivity: {
      network: phone.connectivity?.network?.length > 0 ? phone.connectivity.network : ['No'],
      wifi: phone.connectivity?.wifi || 'No',
      bluetooth: phone.connectivity?.bluetooth || 'No',
      nfc: phone.connectivity?.nfc !== null ? phone.connectivity.nfc : 'No',
      gps: phone.connectivity?.gps?.length > 0 ? phone.connectivity.gps : ['No']
    },
    
    // Other fields
    sensors: phone.sensors?.length > 0 ? phone.sensors : ['No'],
    audio: {
      speakers: phone.audio?.speakers || 'No',
      jack3_5mm: phone.audio?.jack3_5mm !== null ? phone.audio.jack3_5mm : 'No',
      hiResAudio: phone.audio?.hiResAudio !== null ? phone.audio.hiResAudio : 'No'
    },
    softwareFeatures: phone.softwareFeatures?.length > 0 ? phone.softwareFeatures : ['No'],
    misc: phone.misc?.length > 0 ? phone.misc : ['No'],
    
    // Frontend compatibility
    image: phone.image || '/placeholder.svg',
    images: phone.images || [],
    rating: phone.rating || 0,
    reviews: phone.reviews || 0
  };
};

// GET /api/phones - Get all phones with optional filtering
router.get('/', async (req, res) => {
  try {
    const {
      brand,
      minPrice,
      maxPrice,
      ram,
      storage,
      search,
      sortBy = 'price',
      sortOrder = 'asc',
      limit = 50,
      page = 1
    } = req.query;

    // Build filter object
    const filter = {};
    
    if (brand) {
      filter.brand = { $in: brand.split(',') };
    }
    
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseInt(minPrice);
      if (maxPrice) filter.price.$lte = parseInt(maxPrice);
    }
    
    if (ram) {
      filter['variants.ram'] = { $in: ram.split(',').map(Number) };
    }
    
    if (storage) {
      filter['variants.storage'] = { $in: storage.split(',').map(Number) };
    }
    
    if (search) {
      filter.$or = [
        { brand: { $regex: search, $options: 'i' } },
        { model: { $regex: search, $options: 'i' } },
        { series: { $regex: search, $options: 'i' } }
      ];
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const phones = await Phone.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Phone.countDocuments(filter);

    // Format phones for frontend
    const formattedPhones = phones.map(formatPhoneForFrontend);

    res.json({
      success: true,
      data: formattedPhones,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total,
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Error fetching phones:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching phones',
      error: error.message
    });
  }
});

// GET /api/phones/:id - Get single phone by ID
router.get('/:id', async (req, res) => {
  try {
    const phone = await Phone.findById(req.params.id);
    
    if (!phone) {
      return res.status(404).json({
        success: false,
        message: 'Phone not found'
      });
    }

    res.json({
      success: true,
      data: formatPhoneForFrontend(phone)
    });
  } catch (error) {
    console.error('Error fetching phone:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching phone',
      error: error.message
    });
  }
});

// POST /api/phones - Create new phone
router.post('/', async (req, res) => {
  try {
    const phone = new Phone(req.body);
    await phone.save();
    
    res.status(201).json({
      success: true,
      data: formatPhoneForFrontend(phone),
      message: 'Phone created successfully'
    });
  } catch (error) {
    console.error('Error creating phone:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating phone',
      error: error.message
    });
  }
});

// PUT /api/phones/:id - Update phone
router.put('/:id', async (req, res) => {
  try {
    const phone = await Phone.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!phone) {
      return res.status(404).json({
        success: false,
        message: 'Phone not found'
      });
    }

    res.json({
      success: true,
      data: formatPhoneForFrontend(phone),
      message: 'Phone updated successfully'
    });
  } catch (error) {
    console.error('Error updating phone:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating phone',
      error: error.message
    });
  }
});

// DELETE /api/phones/:id - Delete phone
router.delete('/:id', async (req, res) => {
  try {
    const phone = await Phone.findByIdAndDelete(req.params.id);
    
    if (!phone) {
      return res.status(404).json({
        success: false,
        message: 'Phone not found'
      });
    }

    res.json({
      success: true,
      message: 'Phone deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting phone:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting phone',
      error: error.message
    });
  }
});

// GET /api/phones/brands - Get all unique brands
router.get('/meta/brands', async (req, res) => {
  try {
    const brands = await Phone.distinct('brand');
    res.json({
      success: true,
      data: brands
    });
  } catch (error) {
    console.error('Error fetching brands:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching brands',
      error: error.message
    });
  }
});

// GET /api/phones/specs - Get available specs for filtering
router.get('/meta/specs', async (req, res) => {
  try {
    const [ramOptions, storageOptions, priceRange] = await Promise.all([
      Phone.distinct('variants.ram'),
      Phone.distinct('variants.storage'),
      Phone.aggregate([
        { $group: { _id: null, min: { $min: '$price' }, max: { $max: '$price' } } }
      ])
    ]);

    res.json({
      success: true,
      data: {
        ram: ramOptions.sort((a, b) => a - b),
        storage: storageOptions.sort((a, b) => a - b),
        priceRange: priceRange[0] ? { min: priceRange[0].min, max: priceRange[0].max } : { min: 0, max: 0 }
      }
    });
  } catch (error) {
    console.error('Error fetching specs:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching specs',
      error: error.message
    });
  }
});

module.exports = router;
