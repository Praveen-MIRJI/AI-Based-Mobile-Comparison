# Mobile Comparator Backend API

A comprehensive backend API for the Mobile Phone Comparator application, built with Express.js and MongoDB.

## Features

- **RESTful API** for mobile phone data management
- **MongoDB integration** with comprehensive phone schema
- **Advanced filtering** by brand, price, RAM, storage, and more
- **Search functionality** across phone specifications
- **Pagination support** for large datasets
- **CORS enabled** for frontend integration
- **Rate limiting** for API protection
- **Data validation** and error handling

## API Endpoints

### Phones
- `GET /api/phones` - Get all phones with filtering and pagination
- `GET /api/phones/:id` - Get single phone by ID
- `POST /api/phones` - Create new phone
- `PUT /api/phones/:id` - Update phone
- `DELETE /api/phones/:id` - Delete phone

### Metadata
- `GET /api/phones/meta/brands` - Get all unique brands
- `GET /api/phones/meta/specs` - Get available specs for filtering

### Health
- `GET /api/health` - Health check endpoint

## Phone Data Schema

The API supports comprehensive phone data including:

- **Basic Info**: Brand, model, series, release date, price
- **Design**: Dimensions, weight, materials, colors, water resistance
- **Display**: Size, resolution, type, refresh rate, HDR support
- **Performance**: Chipset, CPU, GPU, RAM, storage, benchmarks
- **Camera**: Rear/front cameras with detailed specifications
- **Battery**: Capacity, charging speeds, wireless charging
- **Connectivity**: Network bands, WiFi, Bluetooth, GPS
- **Sensors**: Fingerprint, accelerometer, gyroscope, etc.
- **Audio**: Speakers, headphone jack, Hi-Res audio
- **Software**: OS, UI, special features

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp env.example .env
# Edit .env with your MongoDB connection string
```

3. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

4. Seed the database (optional):
```bash
npm run seed
```

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `FRONTEND_URL` - Frontend URL for CORS

## Data Format

All null/undefined values are automatically converted to "No" for frontend display, ensuring consistent UI presentation.

## Example Usage

```javascript
// Get all Samsung phones under 50,000
GET /api/phones?brand=Samsung&maxPrice=50000

// Search for phones with "Pro" in the name
GET /api/phones?search=Pro

// Get phones with 8GB RAM, sorted by price
GET /api/phones?ram=8&sortBy=price&sortOrder=asc

// Get paginated results
GET /api/phones?page=2&limit=10
```
