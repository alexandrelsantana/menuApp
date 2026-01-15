# Integration Technical Documentation Summary

## Document Classification
**Project Type:** Frontend Application - Café/Coffee Shop Menu
**Integration Category:** REST API Integration (Currently Mocked)
**Development Phase:** Initial Development (Backend Not Yet Available)

---

## Executive Summary

This document outlines the technical requirements for a frontend café menu application. The application will display products categorized into coffees, general beverages, and snacks. **Important:** All backend integrations must be mocked during initial development, with the architecture designed to support future REST API integration.

---

## Architecture Overview

### Application Type
- **Frontend Application:** Café/Cafeteria digital menu
- **Primary Function:** Product listing and display
- **Integration Approach:** REST API (future implementation)

### Current Development Phase
⚠️ **Critical:** Backend is not yet developed. All data and API responses must be mocked.

---

## Product Categories

The application organizes products into three main categories:

1. **Cafés** (Coffees)
2. **Bebidas Gerais** (General Beverages)
3. **Lanches** (Snacks)

---

## Integration Architecture

### Backend Integration Strategy

#### REST API Configuration
- **Protocol:** REST endpoints
- **Configuration Method:** Environment variables (`.env` file)
- **Configurable Parameters:**
  - Backend IP address
  - Port number

#### Environment Configuration Structure

Create a `.env` file with the following structure:

```env
BACKEND_IP=<ip_address>
BACKEND_PORT=<port_number>
BACKEND_URL=http://${BACKEND_IP}:${BACKEND_PORT}
```

**Example:**
```env
BACKEND_IP=192.168.1.100
BACKEND_PORT=3000
BACKEND_URL=http://192.168.1.100:3000
```

Or for production:
```env
BACKEND_URL=https://api.cafemenu.com
```

---

## Data Mocking Requirements

### What Needs to be Mocked

All backend communication must be mocked during initial development, including:

1. **Product Data**
   - Product listings
   - Product details
   - Categories
   - Pricing information

2. **Media Assets**
   - Product images
   - Category icons
   - Any other visual assets

3. **API Responses**
   - Success responses
   - Error responses
   - Loading states

### Mock Implementation Approach

#### Recommended Mock Data Structure

```javascript
// mock/products.js
export const mockProducts = {
  cafes: [
    {
      id: 1,
      name: "Espresso",
      description: "Strong and aromatic coffee",
      price: 3.50,
      image: "/mock-images/espresso.jpg",
      category: "cafes",
      available: true
    },
    {
      id: 2,
      name: "Cappuccino",
      description: "Espresso with steamed milk and foam",
      price: 4.50,
      image: "/mock-images/cappuccino.jpg",
      category: "cafes",
      available: true
    },
    {
      id: 3,
      name: "Latte",
      description: "Espresso with steamed milk",
      price: 4.00,
      image: "/mock-images/latte.jpg",
      category: "cafes",
      available: true
    }
  ],
  bebidasGerais: [
    {
      id: 4,
      name: "Suco de Laranja",
      description: "Fresh orange juice",
      price: 5.00,
      image: "/mock-images/orange-juice.jpg",
      category: "bebidas",
      available: true
    },
    {
      id: 5,
      name: "Refrigerante",
      description: "Soft drink",
      price: 3.00,
      image: "/mock-images/soda.jpg",
      category: "bebidas",
      available: true
    }
  ],
  lanches: [
    {
      id: 6,
      name: "Croissant",
      description: "Butter croissant",
      price: 4.00,
      image: "/mock-images/croissant.jpg",
      category: "lanches",
      available: true
    },
    {
      id: 7,
      name: "Sanduíche Natural",
      description: "Natural sandwich with vegetables",
      price: 6.50,
      image: "/mock-images/sandwich.jpg",
      category: "lanches",
      available: true
    }
  ]
};
```

#### Mock Image Handling

**Option 1: Placeholder Images**
```javascript
// utils/mockImages.js
export const getMockImage = (productName) => {
  return `https://via.placeholder.com/300x200?text=${encodeURIComponent(productName)}`;
};
```

**Option 2: Local Mock Images**
```javascript
// Place actual images in public/mock-images/ directory
export const getMockImage = (imagePath) => {
  return `/mock-images/${imagePath}`;
};
```

**Option 3: Remote Placeholder Service**
```javascript
// Using a service like Lorem Picsum
export const getMockImage = (seed) => {
  return `https://picsum.photos/seed/${seed}/300/200`;
};
```

---

## Future API Endpoints (To Be Mocked)

### Recommended REST API Structure

While the backend is not yet implemented, design your frontend to work with these anticipated endpoints:

#### Get All Products
```
GET /api/products
```

**Mock Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Espresso",
      "description": "Strong and aromatic coffee",
      "price": 3.50,
      "imageUrl": "https://api.example.com/images/espresso.jpg",
      "category": "cafes",
      "available": true
    }
  ]
}
```

#### Get Products by Category
```
GET /api/products?category={category}
```

**Example:** `GET /api/products?category=cafes`

**Mock Response:**
```json
{
  "success": true,
  "category": "cafes",
  "data": [
    {
      "id": 1,
      "name": "Espresso",
      "price": 3.50,
      "imageUrl": "/images/espresso.jpg"
    }
  ]
}
```

#### Get Product by ID
```
GET /api/products/{id}
```

**Mock Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Espresso",
    "description": "Strong and aromatic coffee",
    "price": 3.50,
    "imageUrl": "/images/espresso.jpg",
    "category": "cafes",
    "available": true,
    "ingredients": ["Coffee beans", "Water"],
    "allergens": []
  }
}
```

#### Get Categories
```
GET /api/categories
```

**Mock Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "cafes",
      "name": "Cafés",
      "displayName": "Coffees",
      "icon": "/icons/coffee.svg"
    },
    {
      "id": "bebidas",
      "name": "Bebidas Gerais",
      "displayName": "General Beverages",
      "icon": "/icons/drinks.svg"
    },
    {
      "id": "lanches",
      "name": "Lanches",
      "displayName": "Snacks",
      "icon": "/icons/snacks.svg"
    }
  ]
}
```

---

## Mock Service Implementation

### API Service Layer

Create an abstraction layer that can easily switch between mock and real API:

```javascript
// services/api.js
const USE_MOCK = process.env.REACT_APP_USE_MOCK === 'true' || !process.env.REACT_APP_BACKEND_URL;

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:3000';

import { mockProducts } from '../mock/products';

class ApiService {
  async getProducts(category = null) {
    if (USE_MOCK) {
      return this.getMockProducts(category);
    }

    const url = category
      ? `${BACKEND_URL}/api/products?category=${category}`
      : `${BACKEND_URL}/api/products`;

    const response = await fetch(url);
    return response.json();
  }

  async getMockProducts(category = null) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    if (category) {
      return {
        success: true,
        data: mockProducts[category] || []
      };
    }

    const allProducts = [
      ...mockProducts.cafes,
      ...mockProducts.bebidasGerais,
      ...mockProducts.lanches
    ];

    return {
      success: true,
      data: allProducts
    };
  }

  async getProductById(id) {
    if (USE_MOCK) {
      return this.getMockProductById(id);
    }

    const response = await fetch(`${BACKEND_URL}/api/products/${id}`);
    return response.json();
  }

  async getMockProductById(id) {
    await new Promise(resolve => setTimeout(resolve, 300));

    const allProducts = [
      ...mockProducts.cafes,
      ...mockProducts.bebidasGerais,
      ...mockProducts.lanches
    ];

    const product = allProducts.find(p => p.id === parseInt(id));

    return {
      success: !!product,
      data: product || null
    };
  }
}

export default new ApiService();
```

### Environment Configuration

```env
# .env.development
REACT_APP_USE_MOCK=true
REACT_APP_BACKEND_URL=

# .env.production (future)
REACT_APP_USE_MOCK=false
REACT_APP_BACKEND_URL=http://YOUR_IP:YOUR_PORT
```

---

## Data Models

### Product Model

```typescript
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: 'cafes' | 'bebidas' | 'lanches';
  available: boolean;
  ingredients?: string[];
  allergens?: string[];
}
```

### Category Model

```typescript
interface Category {
  id: string;
  name: string;
  displayName: string;
  icon?: string;
}
```

### API Response Model

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}
```

---

## Implementation Guidelines

### 1. Project Structure

```
src/
├── components/
│   ├── ProductList/
│   ├── ProductCard/
│   └── CategoryFilter/
├── services/
│   └── api.js
├── mock/
│   ├── products.js
│   └── images.js
├── types/
│   └── models.ts
└── utils/
    └── config.js
```

### 2. Component Example

```javascript
// components/ProductList/ProductList.jsx
import React, { useState, useEffect } from 'react';
import ApiService from '../../services/api';
import ProductCard from '../ProductCard/ProductCard';

const ProductList = ({ category }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await ApiService.getProducts(category);

        if (response.success) {
          setProducts(response.data);
        } else {
          setError('Failed to load products');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
```

### 3. Migration Strategy

When the backend becomes available:

1. Update `.env` file:
   ```env
   REACT_APP_USE_MOCK=false
   REACT_APP_BACKEND_URL=http://YOUR_IP:YOUR_PORT
   ```

2. No code changes needed in components
3. API service automatically switches to real endpoints

---

## Testing Considerations

### Mock Data Testing

```javascript
// __tests__/api.test.js
import ApiService from '../services/api';

describe('ApiService', () => {
  test('should fetch all products', async () => {
    const response = await ApiService.getProducts();

    expect(response.success).toBe(true);
    expect(Array.isArray(response.data)).toBe(true);
    expect(response.data.length).toBeGreaterThan(0);
  });

  test('should fetch products by category', async () => {
    const response = await ApiService.getProducts('cafes');

    expect(response.success).toBe(true);
    expect(response.data.every(p => p.category === 'cafes')).toBe(true);
  });
});
```

---

## Error Handling

### Mock Error Scenarios

Implement mock error responses for robust testing:

```javascript
// mock/errors.js
export const mockErrors = {
  networkError: () => {
    throw new Error('Network request failed');
  },

  serverError: () => ({
    success: false,
    error: 'Internal server error',
    statusCode: 500
  }),

  notFound: () => ({
    success: false,
    error: 'Resource not found',
    statusCode: 404
  })
};
```

---

## Performance Considerations

### Image Loading

```javascript
// components/ProductCard/ProductCard.jsx
const ProductCard = ({ product }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="product-card">
      <div className="image-container">
        {!imageLoaded && <div className="skeleton-loader" />}
        <img
          src={product.imageUrl}
          alt={product.name}
          onLoad={() => setImageLoaded(true)}
          style={{ display: imageLoaded ? 'block' : 'none' }}
        />
      </div>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <span className="price">R$ {product.price.toFixed(2)}</span>
    </div>
  );
};
```

---

## Key Technical Requirements Summary

### Must Have
- ✅ Product listing by category (cafés, bebidas gerais, lanches)
- ✅ Mock data for all backend communications
- ✅ Configurable backend URL via `.env` (IP and port)
- ✅ Mock image handling
- ✅ Separation of concerns (API service layer)
- ✅ Easy migration path to real backend

### Development Phase
- 🔄 **Current:** Full mock implementation
- 🔜 **Future:** REST API integration with configurable backend

### Configuration
- 📝 `.env` file for backend configuration
- 🔧 Environment variables for IP and port
- 🎛️ Toggle between mock and real API

---

## Migration Checklist

When backend becomes available:

- [ ] Update `.env` with actual backend IP and port
- [ ] Set `REACT_APP_USE_MOCK=false`
- [ ] Test all endpoints with real backend
- [ ] Verify image URLs and paths
- [ ] Update error handling for real API responses
- [ ] Remove or disable mock data (optional, can keep for development)
- [ ] Update CORS configuration if needed
- [ ] Test authentication if implemented
- [ ] Verify data format matches mock structure

---

## Additional Recommendations

### State Management
Consider implementing a state management solution (Redux, Context API, Zustand) for:
- Product data caching
- Category filtering
- Cart functionality (if needed in future)

### Caching Strategy
```javascript
// Simple cache implementation
class CachedApiService {
  constructor() {
    this.cache = new Map();
    this.cacheDuration = 5 * 60 * 1000; // 5 minutes
  }

  async getProducts(category = null) {
    const cacheKey = `products_${category || 'all'}`;
    const cached = this.cache.get(cacheKey);

    if (cached && Date.now() - cached.timestamp < this.cacheDuration) {
      return cached.data;
    }

    const data = await ApiService.getProducts(category);
    this.cache.set(cacheKey, {
      data,
      timestamp: Date.now()
    });

    return data;
  }
}
```

### Responsive Design
Ensure the product list is responsive across devices:
- Mobile: Single column layout
- Tablet: 2-column grid
- Desktop: 3-4 column grid

---

## Warnings and Limitations

⚠️ **Important Considerations:**

1. **Mock Data Scope:** All data is currently mocked. Do not rely on data persistence.
2. **Image Paths:** Ensure mock images are properly handled and paths are consistent.
3. **Backend Contract:** Define API contract early to avoid refactoring later.
4. **No Authentication:** Current specification doesn't mention auth; plan for it if needed.
5. **Currency:** Prices appear to be in Brazilian Reais (R$) - ensure proper formatting.
6. **Language:** Application appears to be in Portuguese - consider i18n if multilingual support needed.

---

## Document Limitations

**Note:** This technical documentation is minimal and lacks detailed specifications. The following information is **NOT** provided and should be clarified:

- Exact API endpoint paths and naming conventions
- Authentication and authorization requirements
- Error response formats
- Rate limiting specifications
- Image size and format requirements
- Data validation rules
- Pagination implementation
- Search and filter functionality details
- Order/cart functionality (if applicable)
- Payment integration (if applicable)

Developers should work with product owners and backend team to define these specifications before production implementation.

---

## Conclusion

This frontend application requires a well-structured mock implementation that can seamlessly transition to REST API integration. The key is maintaining a clean separation between the UI layer and data layer, allowing for easy switching between mock and real data sources through environment configuration.