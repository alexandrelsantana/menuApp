# MenuApp - Technical Architecture

## Architecture Overview

MenuApp follows a modern three-tier web application architecture with clear separation between presentation, business logic, and data layers. The system employs a client-server model with a React-based frontend communicating with a RESTful backend API.

### Architecture Pattern
**Pattern:** Three-Tier Architecture with REST API
**Style:** Client-Server with RESTful Communication
**Frontend Pattern:** Component-Based Architecture (React)

### High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                     CLIENT TIER                          │
│                                                          │
│  ┌────────────────────────────────────────────────┐    │
│  │         React Frontend Application              │    │
│  │                                                 │    │
│  │  Components:                                    │    │
│  │  - Product List (by Category)                   │    │
│  │  - Product Card with Add Button                 │    │
│  │  - Observation Modal                            │    │
│  │  - Shopping Cart                                │    │
│  │  - Order Checkout                               │    │
│  │                                                 │    │
│  │  State Management:                              │    │
│  │  - Cart State                                   │    │
│  │  - Product State                                │    │
│  │  - UI State                                     │    │
│  └────────────────────────────────────────────────┘    │
└───────────────────┬─────────────────────────────────────┘
                    │
                    │ HTTPS/REST API
                    │ (JSON)
                    │
┌───────────────────▼─────────────────────────────────────┐
│                   API TIER (Backend)                     │
│                                                          │
│  ┌────────────────────────────────────────────────┐    │
│  │         REST API Server                         │    │
│  │                                                 │    │
│  │  Endpoints:                                     │    │
│  │  - GET  /api/products                           │    │
│  │  - GET  /api/products/:category                 │    │
│  │  - POST /api/orders                             │    │
│  │                                                 │    │
│  │  Business Logic:                                │    │
│  │  - Request validation                           │    │
│  │  - Data transformation                          │    │
│  │  - Order processing                             │    │
│  └────────────────────────────────────────────────┘    │
└───────────────────┬─────────────────────────────────────┘
                    │
                    │ Database Protocol
                    │
┌───────────────────▼─────────────────────────────────────┐
│                   DATA TIER                              │
│                                                          │
│  ┌────────────────────────────────────────────────┐    │
│  │         Database                                │    │
│  │                                                 │    │
│  │  Tables:                                        │    │
│  │  - products                                     │    │
│  │  - orders                                       │    │
│  │  - order_items                                  │    │
│  └────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
```

## System Components

### Frontend Components (React)

#### Core Components

**1. App Component**
- Root component
- Routing setup
- Global state provider
- Theme/style provider

**2. ProductList Component**
- Displays products organized by category
- Props: category filter
- State: loading, error handling
- Fetches data from API on mount

**3. CategoryTabs Component**
- Navigation between categories (Cafés, Bebidas, Lanches)
- Active state management
- Filters ProductList based on selection

**4. ProductCard Component**
- Individual product display
- Props: product data (name, description, price, image)
- Add to cart button with (+) icon
- Triggers observation modal on click

**5. ObservationModal Component**
- Modal dialog for custom observations
- Text input for customer notes
- Confirm/Cancel actions
- Props: product, onConfirm, onCancel

**6. ShoppingCart Component**
- Displays cart items
- Cart item list with quantities
- Quantity adjustment controls (+/-)
- Remove item functionality
- Total price calculation
- Finalize order button

**7. CartItem Component**
- Individual cart item display
- Shows product, quantity, observations, subtotal
- Quantity controls
- Remove button

**8. OrderConfirmation Component**
- Success message after order placement
- Order ID display
- Return to menu button

#### State Management Structure

```javascript
// Global State (Context API or Redux)
{
  products: {
    items: [],
    loading: boolean,
    error: string | null,
    categories: ['cafés', 'bebidas', 'lanches']
  },
  cart: {
    items: [
      {
        productId: number,
        product: Product,
        quantity: number,
        observations: string,
        subtotal: number
      }
    ],
    total: number,
    itemCount: number
  },
  ui: {
    activeCategory: string,
    isModalOpen: boolean,
    selectedProduct: Product | null,
    isCartOpen: boolean
  },
  order: {
    submitting: boolean,
    lastOrderId: string | null,
    error: string | null
  }
}
```

### Backend Components

#### API Layer

**1. Product Controller**
- Handle product-related requests
- Methods:
  - `getAllProducts()` - Return all products
  - `getProductsByCategory(category)` - Filter by category
  - `getProductById(id)` - Single product details

**2. Order Controller**
- Handle order-related requests
- Methods:
  - `createOrder(orderData)` - Process new order
  - `getOrderById(id)` - Retrieve order details

**3. Middleware**
- Request validation
- Error handling
- CORS configuration
- Request logging
- Rate limiting (optional)

#### Business Logic Layer

**1. Product Service**
- Business logic for product operations
- Data transformation
- Cache management (optional)

**2. Order Service**
- Order validation logic
- Order total calculation verification
- Order data formatting
- Transaction management

### Database Layer

#### Data Models

**Products Table**
```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(50) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  image_url VARCHAR(500),
  available BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index for category filtering
CREATE INDEX idx_products_category ON products(category);
```

**Orders Table**
```sql
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  order_number VARCHAR(50) UNIQUE NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Order Items Table**
```sql
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id),
  product_name VARCHAR(255) NOT NULL,
  product_price DECIMAL(10, 2) NOT NULL,
  quantity INTEGER NOT NULL,
  observations TEXT,
  subtotal DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index for order lookups
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
```

## Technology Stack

### Frontend Stack

**Core Framework**
- **React** (v18+) - Component-based UI library
- **React Router** (v6) - Client-side routing
- **React Hooks** - State and lifecycle management

**State Management**
- **React Context API** (recommended for this scope) OR
- **Redux Toolkit** (if more complex state needed)

**HTTP Client**
- **Axios** or **Fetch API** - REST API communication

**UI/Styling**
- **CSS Modules** or **Styled Components** - Component styling
- **CSS Flexbox/Grid** - Layout
- **Material-UI** or **Ant Design** (optional) - Component library

**Build Tools**
- **Vite** or **Create React App** - Development environment
- **ESLint** - Code linting
- **Prettier** - Code formatting

### Backend Stack (Recommended)

**Runtime & Framework**
- **Node.js** (v18+) with **Express.js** OR
- **Python** with **FastAPI/Flask** OR
- **Java** with **Spring Boot**

**Database**
- **PostgreSQL** (recommended) - Relational database
- **MySQL** (alternative)
- **MongoDB** (if document-based approach preferred)

**ORM/Database Client**
- **Prisma** (Node.js)
- **TypeORM** (Node.js)
- **SQLAlchemy** (Python)
- **Hibernate** (Java)

### DevOps & Tools

**Version Control**
- **Git** - Source control
- **GitHub** - Repository hosting (git@github.com:alexandrelsantana/menuApp.git)

**Package Management**
- **npm** or **yarn** - Frontend dependencies
- **npm** or **pip** or **Maven** - Backend dependencies

**Development Tools**
- **VS Code** - IDE
- **Postman/Insomnia** - API testing
- **Chrome DevTools** - Frontend debugging

## Security Design

### Frontend Security

**1. Input Validation**
- Sanitize user inputs (observations field)
- Validate quantities (positive integers only)
- Prevent XSS attacks through proper escaping

**2. API Communication**
- Use HTTPS only
- Implement request timeouts
- Handle errors gracefully without exposing sensitive info

**3. State Protection**
- Validate cart data before submission
- Verify total calculations client-side

### Backend Security

**1. Input Validation & Sanitization**
- Validate all incoming request data
- Sanitize SQL inputs (use parameterized queries)
- Implement request size limits

**2. API Security**
- CORS configuration (whitelist frontend domain)
- Rate limiting to prevent abuse
- Request validation middleware
- SQL injection prevention (ORM usage)

**3. Error Handling**
- Generic error messages to clients
- Detailed logging server-side
- No stack traces in production responses

**4. Data Security**
- Database connection encryption
- Environment variables for sensitive config
- Regular security updates

### Authentication (Future Enhancement)
- JWT-based authentication
- Session management
- Role-based access control (staff vs. customers)

## API Contract Specification

### GET /api/products

**Description:** Retrieve all available products

**Request:**
```http
GET /api/products HTTP/1.1
Host: api.menuapp.com
Accept: application/json
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Café Expresso",
      "description": "Café expresso tradicional",
      "category": "cafés",
      "price": 5.00,
      "imageUrl": "/images/expresso.jpg",
      "available": true
    },
    {
      "id": 2,
      "name": "Cappuccino",
      "description": "Café com leite vaporizado",
      "category": "cafés",
      "price": 7.50,
      "imageUrl": "/images/cappuccino.jpg",
      "available": true
    }
  ]
}
```

### GET /api/products/:category

**Description:** Retrieve products by category

**Request:**
```http
GET /api/products/cafés HTTP/1.1
Host: api.menuapp.com
Accept: application/json
```

**Response (200 OK):**
```json
{
  "success": true,
  "category": "cafés",
  "data": [...]
}
```

### POST /api/orders

**Description:** Create a new order

**Request:**
```http
POST /api/orders HTTP/1.1
Host: api.menuapp.com
Content-Type: application/json

{
  "items": [
    {
      "productId": 1,
      "quantity": 2,
      "observations": "Sem açúcar"
    },
    {
      "productId": 5,
      "quantity": 1,
      "observations": "Bem quente"
    }
  ],
  "totalAmount": 17.50
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "orderId": 1234,
    "orderNumber": "ORD-2026-001234",
    "status": "pending",
    "totalAmount": 17.50,
    "createdAt": "2026-01-15T14:30:00Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "error": {
    "code": "INVALID_REQUEST",
    "message": "Invalid order data",
    "details": ["items array is required"]
  }
}
```

## Testing Strategy

### Frontend Testing

**1. Unit Tests**
- Component rendering tests
- State management logic
- Utility function tests
- **Tool:** Jest + React Testing Library

**2. Integration Tests**
- API integration tests
- Component interaction tests
- Cart flow tests
- **Tool:** Jest + React Testing Library

**3. E2E Tests**
- Complete user flows
- Order placement workflow
- Cart management
- **Tool:** Cypress or Playwright

**Test Coverage Goals:** 80%+ for critical paths

### Backend Testing

**1. Unit Tests**
- Controller logic
- Service layer functions
- Validation functions
- **Tool:** Jest (Node.js) / pytest (Python) / JUnit (Java)

**2. Integration Tests**
- API endpoint tests
- Database operations
- External service integration
- **Tool:** Supertest (Node.js) / pytest (Python)

**3. API Contract Tests**
- Request/response validation
- Schema validation
- **Tool:** Postman/Newman

**Test Coverage Goals:** 85%+ overall

### Testing Checklist

**Frontend:**
- [ ] Product list renders correctly
- [ ] Category filtering works
- [ ] Add to cart opens modal
- [ ] Cart updates with correct items
- [ ] Quantity changes update totals
- [ ] Order submission succeeds
- [ ] Error states display properly
- [ ] Loading states work correctly
- [ ] Mobile responsive design

**Backend:**
- [ ] All endpoints return correct status codes
- [ ] Invalid requests are rejected
- [ ] Database transactions are atomic
- [ ] Error handling is consistent
- [ ] Validation works for all inputs
- [ ] Performance under load

**Integration:**
- [ ] Frontend successfully fetches products
- [ ] Order creation end-to-end works
- [ ] Error messages display correctly
- [ ] Network failures are handled

## Performance Considerations

### Frontend Optimization
- Code splitting by route
- Lazy loading of images
- Debouncing search/filter inputs
- Memoization of expensive calculations
- Virtual scrolling for long lists (if needed)

### Backend Optimization
- Database query optimization
- Connection pooling
- Response caching (products list)
- Pagination for large datasets
- Compression (gzip)

### Monitoring
- Frontend: Web Vitals, error tracking
- Backend: Response times, error rates
- Database: Query performance, connection stats

## Deployment Architecture

### Development Environment
- Local development servers
- Mock API / API development server
- Local database instance

### Production Environment (Recommended)
- **Frontend:** Vercel, Netlify, or AWS S3 + CloudFront
- **Backend:** AWS EC2, Heroku, or DigitalOcean
- **Database:** AWS RDS, Heroku Postgres, or managed database service
- **CDN:** CloudFront or Cloudflare (for static assets)

### CI/CD Pipeline
1. Code push to GitHub
2. Automated tests run
3. Build process
4. Deployment to staging
5. Manual approval
6. Production deployment

---

**Document Version:** 1.0
**Last Updated:** 2026-01-15
**Status:** Planning Phase
