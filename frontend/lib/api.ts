const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface Phone {
  id: string;
  brand: string;
  model: string;
  series: string;
  releaseDate: string;
  countryAvailability: string[];
  price: number;
  os: string;
  ui: string;
  warranty: string;
  madeIn: string;
  
  design: {
    dimensions: string;
    weight: string;
    material: string[];
    finish: string;
    colors: string[];
    waterDustResistance: string;
    foldable: string | boolean;
    simType: string;
    microSDSupport: string | boolean;
  };
  
  display: {
    sizeInches: string | number;
    resolution: string;
    ppi: string | number;
    type: string;
    refreshRate: string;
    touchSamplingRate: string | number;
    hdr: string;
    brightness: {
      typical: string | number;
      peak: string | number;
    };
    curved: string | boolean;
    notchType: string;
    alwaysOn: string | boolean;
  };
  
  variants: Array<{
    ram: number;
    storage: number;
    price: number;
  }>;
  
  performance: {
    chipset: string;
    cpu: string;
    gpu: string;
    ram: string;
    storageType: string;
    expandableStorage: string | boolean;
    benchmark: {
      antutu: string | number;
      geekbench: string | number;
    };
    npu: string;
  };
  
  camera: {
    rear: Array<{
      type: string;
      mp: number;
      aperture: string;
      pixelSize: string;
    }>;
    front: {
      mp: string | number;
      aperture: string;
    };
    video: {
      "4K": string | number;
      "8K": string | number;
    };
  };
  
  battery: {
    type: string;
    capacity: string | number;
    fastCharging: string;
    wirelessCharging: string;
    removable: string | boolean;
  };
  
  connectivity: {
    network: string[];
    wifi: string;
    bluetooth: string;
    nfc: string | boolean;
    gps: string[];
  };
  
  sensors: string[];
  audio: {
    speakers: string;
    jack3_5mm: string | boolean;
    hiResAudio: string | boolean;
  };
  softwareFeatures: string[];
  misc: string[];
  
  image: string;
  images: string[];
  rating: number;
  reviews: number;
}

export interface FilterState {
  brands: string[];
  priceRange: [number, number];
  ram: number[];
  storage: number[];
  searchQuery: string;
  sortBy: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  pagination?: {
    current: number;
    pages: number;
    total: number;
    limit: number;
  };
  message?: string;
}

export interface PhoneFilters {
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  ram?: string;
  storage?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  page?: number;
}

class PhoneApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_BASE_URL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      console.log(`Making API request to: ${url}`);
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error(`API request failed with status ${response.status}:`, errorText);
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      console.log(`API request successful:`, data);
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      
      // Provide more specific error messages
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Cannot connect to backend server. Please make sure the backend is running on port 5000.');
      }
      
      throw error;
    }
  }

  async getPhones(filters: PhoneFilters = {}): Promise<ApiResponse<Phone[]>> {
    const params = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString());
      }
    });

    const queryString = params.toString();
    const endpoint = `/phones${queryString ? `?${queryString}` : ''}`;
    
    return this.request<Phone[]>(endpoint);
  }

  async getPhoneById(id: string): Promise<ApiResponse<Phone>> {
    return this.request<Phone>(`/phones/${id}`);
  }

  async getBrands(): Promise<ApiResponse<string[]>> {
    return this.request<string[]>(`/phones/meta/brands`);
  }

  async getSpecs(): Promise<ApiResponse<{
    ram: number[];
    storage: number[];
    priceRange: { min: number; max: number };
  }>> {
    return this.request<{
      ram: number[];
      storage: number[];
      priceRange: { min: number; max: number };
    }>(`/phones/meta/specs`);
  }

  async createPhone(phone: Partial<Phone>): Promise<ApiResponse<Phone>> {
    return this.request<Phone>('/phones', {
      method: 'POST',
      body: JSON.stringify(phone),
    });
  }

  async updatePhone(id: string, phone: Partial<Phone>): Promise<ApiResponse<Phone>> {
    return this.request<Phone>(`/phones/${id}`, {
      method: 'PUT',
      body: JSON.stringify(phone),
    });
  }

  async deletePhone(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/phones/${id}`, {
      method: 'DELETE',
    });
  }

  async healthCheck(): Promise<ApiResponse<{
    status: string;
    message: string;
    timestamp: string;
  }>> {
    return this.request<{
      status: string;
      message: string;
      timestamp: string;
    }>('/health');
  }
}

export const phoneApi = new PhoneApiService();
