# MenuApp API Documentation

Complete API documentation for the MenuApp backend REST API.

## Base URL

```
http://localhost:3000/api
```

## Response Format

All API responses follow a standard format:

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description",
    "details": ["Additional error details"]
  }
}
```

## Authentication

Currently, the API does not require authentication. This will be added in future versions.

---

## Product Endpoints

### Get All Products

Retrieve all available products from all categories.

**Endpoint:** `GET /api/products`

**Response:** `200 OK`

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
      "available": true,
      "created_at": "2026-01-15T10:00:00Z",
      "updated_at": "2026-01-15T10:00:00Z"
    }
  ]
}
```

---

### Get Products by Category

Retrieve products filtered by category.

**Endpoint:** `GET /api/products/:category`

**Parameters:**
- `category` (string, required): One of `cafés`, `bebidas`, or `lanches`

**Example:** `GET /api/products/cafés`

**Response:** `200 OK`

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
    }
  ]
}
```

**Error Response:** `400 Bad Request`

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": ["Invalid category. Must be one of: cafés, bebidas, lanches"]
  }
}
```

---

### Get Product by ID

Retrieve a single product by its ID.

**Endpoint:** `GET /api/products/id/:id`

**Parameters:**
- `id` (integer, required): Product ID

**Example:** `GET /api/products/id/1`

**Response:** `200 OK`

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Café Expresso",
    "description": "Café expresso tradicional",
    "category": "cafés",
    "price": 5.00,
    "imageUrl": "/images/expresso.jpg",
    "available": true
  }
}
```

**Error Response:** `404 Not Found`

```json
{
  "success": false,
  "error": {
    "code": "PRODUCT_NOT_FOUND",
    "message": "Product not found"
  }
}
```

---

## Order Endpoints

### Create Order

Create a new order with items.

**Endpoint:** `POST /api/orders`

**Request Body:**

```json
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
      "observations": ""
    }
  ],
  "totalAmount": 17.50
}
```

**Request Fields:**
- `items` (array, required): Array of order items
  - `productId` (integer, required): Product ID
  - `quantity` (integer, required): Quantity (must be > 0)
  - `observations` (string, optional): Customer notes/observations
- `totalAmount` (number, required): Total order amount

**Response:** `201 Created`

```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "id": 1234,
    "orderNumber": "ORD-2026-001234",
    "totalAmount": 17.50,
    "status": "pending",
    "createdAt": "2026-01-15T14:30:00Z",
    "updatedAt": "2026-01-15T14:30:00Z"
  }
}
```

**Error Response:** `400 Bad Request` (Validation Error)

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": [
      "Items array is required and must not be empty",
      "Item 1: Invalid quantity"
    ]
  }
}
```

**Error Response:** `400 Bad Request` (Product Not Available)

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Product validation failed",
    "details": [
      "Product with ID 999 not found"
    ]
  }
}
```

---

### Get Order by ID

Retrieve an order with all its items.

**Endpoint:** `GET /api/orders/:id`

**Parameters:**
- `id` (integer, required): Order ID

**Example:** `GET /api/orders/1234`

**Response:** `200 OK`

```json
{
  "success": true,
  "data": {
    "id": 1234,
    "orderNumber": "ORD-2026-001234",
    "totalAmount": 17.50,
    "status": "pending",
    "createdAt": "2026-01-15T14:30:00Z",
    "updatedAt": "2026-01-15T14:30:00Z",
    "items": [
      {
        "id": 1,
        "productId": 1,
        "productName": "Café Expresso",
        "productPrice": 5.00,
        "quantity": 2,
        "observations": "Sem açúcar",
        "subtotal": 10.00,
        "createdAt": "2026-01-15T14:30:00Z"
      },
      {
        "id": 2,
        "productId": 5,
        "productName": "Macchiato",
        "productPrice": 6.50,
        "quantity": 1,
        "observations": "",
        "subtotal": 6.50,
        "createdAt": "2026-01-15T14:30:00Z"
      }
    ]
  }
}
```

**Error Response:** `404 Not Found`

```json
{
  "success": false,
  "error": {
    "code": "ORDER_NOT_FOUND",
    "message": "Order not found"
  }
}
```

---

### Get All Orders

Retrieve a list of all orders (with pagination).

**Endpoint:** `GET /api/orders`

**Query Parameters:**
- `limit` (integer, optional, default: 50): Maximum number of results
- `offset` (integer, optional, default: 0): Number of results to skip

**Example:** `GET /api/orders?limit=10&offset=0`

**Response:** `200 OK`

```json
{
  "success": true,
  "data": [
    {
      "id": 1234,
      "orderNumber": "ORD-2026-001234",
      "totalAmount": 17.50,
      "status": "pending",
      "createdAt": "2026-01-15T14:30:00Z",
      "updatedAt": "2026-01-15T14:30:00Z"
    }
  ]
}
```

---

## Error Codes

| Code | Description |
|------|-------------|
| `VALIDATION_ERROR` | Request validation failed |
| `INVALID_REQUEST` | Invalid request data |
| `NOT_FOUND` | Resource not found |
| `PRODUCT_NOT_FOUND` | Product not found |
| `ORDER_NOT_FOUND` | Order not found |
| `DATABASE_ERROR` | Database error occurred |
| `INTERNAL_ERROR` | Internal server error |

---

## Status Codes

| Code | Description |
|------|-------------|
| `200` | Success |
| `201` | Created |
| `400` | Bad Request (validation error) |
| `404` | Not Found |
| `500` | Internal Server Error |

---

## Data Types

### Product Object

```typescript
{
  id: number,
  name: string,
  description: string,
  category: "cafés" | "bebidas" | "lanches",
  price: number,
  imageUrl: string | null,
  available: boolean,
  created_at: string (ISO 8601),
  updated_at: string (ISO 8601)
}
```

### Order Object

```typescript
{
  id: number,
  orderNumber: string,
  totalAmount: number,
  status: "pending" | "confirmed" | "preparing" | "ready" | "completed" | "cancelled",
  createdAt: string (ISO 8601),
  updatedAt: string (ISO 8601),
  items?: OrderItem[]
}
```

### Order Item Object

```typescript
{
  id: number,
  productId: number,
  productName: string,
  productPrice: number,
  quantity: number,
  observations: string | null,
  subtotal: number,
  createdAt: string (ISO 8601)
}
```

---

## Testing the API

### Using cURL

**Get all products:**
```bash
curl http://localhost:3000/api/products
```

**Get products by category:**
```bash
curl http://localhost:3000/api/products/cafés
```

**Create an order:**
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "productId": 1,
        "quantity": 2,
        "observations": "Sem açúcar"
      }
    ],
    "totalAmount": 10.00
  }'
```

### Using Postman

1. Import the endpoints into Postman
2. Set the base URL to `http://localhost:3000/api`
3. Test each endpoint with the examples above

---

**Last Updated:** 2026-01-15
**API Version:** 1.0.0
