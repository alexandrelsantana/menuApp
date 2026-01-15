# MenuApp - Digital Cafeteria Menu System

A modern web-based digital menu application designed for cafeteria environments. MenuApp enables customers to browse products, add items to a shopping cart with custom observations, and place orders through an intuitive digital interface.

## 🎯 Project Overview

MenuApp is a full-stack web application built with React frontend and Express.js backend, connected to a PostgreSQL database. The application modernizes the cafeteria ordering process by providing:

- **Digital Product Browsing** - View products organized by categories (Cafés, Bebidas, Lanches)
- **Interactive Cart Management** - Add, modify, and remove items with custom observations
- **Seamless Order Placement** - Submit orders directly to the backend system
- **Mobile-Responsive Design** - Works across all devices

## 🏗️ Architecture

### Technology Stack

**Frontend:**
- React 18+ with Vite
- React Router for navigation
- Context API for state management
- Axios for API communication
- CSS Modules for styling

**Backend:**
- Node.js with Express.js
- PostgreSQL database
- RESTful API design
- CORS enabled for cross-origin requests

**Database:**
- PostgreSQL with three main tables:
  - `products` - Cafeteria products catalog
  - `orders` - Customer orders
  - `order_items` - Individual items within orders

## 📁 Project Structure

```
menuapp/
├── frontend/           # React frontend application
│   ├── src/
│   │   ├── components/ # Reusable React components
│   │   ├── pages/      # Page-level components
│   │   ├── context/    # React Context providers
│   │   ├── services/   # API communication
│   │   ├── utils/      # Utility functions
│   │   └── assets/     # Static assets
│   └── package.json
├── backend/            # Express.js backend API
│   ├── src/
│   │   ├── controllers/# Request handlers
│   │   ├── services/   # Business logic
│   │   ├── models/     # Database models
│   │   ├── routes/     # API routes
│   │   ├── middleware/ # Express middleware
│   │   └── config/     # Configuration files
│   └── package.json
├── database/           # Database migrations and seeds
│   ├── migrations/     # SQL migration scripts
│   └── seeds/          # Sample data
├── docs/               # Project documentation
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL (v12 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone git@github.com:alexandrelsantana/menuApp.git
   cd menuapp
   ```

2. **Set up the database**
   ```bash
   # Create PostgreSQL database
   createdb menuapp_dev

   # Run migrations
   cd database/migrations
   psql -d menuapp_dev -f 001_create_products_table.sql
   psql -d menuapp_dev -f 002_create_orders_table.sql
   psql -d menuapp_dev -f 003_create_order_items_table.sql

   # Seed with sample data
   cd ../seeds
   psql -d menuapp_dev -f products.sql
   ```

3. **Set up the backend**
   ```bash
   cd backend
   npm install

   # Create .env file
   cp .env.example .env
   # Edit .env and configure DATABASE_URL and other variables

   # Start backend server
   npm run dev
   ```

4. **Set up the frontend**
   ```bash
   cd frontend
   npm install

   # Create .env file
   cp .env.example .env
   # Edit .env and set VITE_API_URL to your backend URL

   # Start frontend development server
   npm run dev
   ```

5. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000

## 📖 API Documentation

### Endpoints

#### **GET /api/products**
Retrieve all available products

**Response:**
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

#### **GET /api/products/:category**
Retrieve products by category (cafés, bebidas, lanches)

#### **POST /api/orders**
Create a new order

**Request:**
```json
{
  "items": [
    {
      "productId": 1,
      "quantity": 2,
      "observations": "Sem açúcar"
    }
  ],
  "totalAmount": 10.00
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "orderId": 1234,
    "orderNumber": "ORD-2026-001234",
    "status": "pending",
    "totalAmount": 10.00,
    "createdAt": "2026-01-15T14:30:00Z"
  }
}
```

## 🧪 Testing

### Run Frontend Tests
```bash
cd frontend
npm test
```

### Run Backend Tests
```bash
cd backend
npm test
```

### Run E2E Tests
```bash
cd e2e
npx cypress open
```

## 🔧 Development Commands

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run lint` - Run ESLint

### Backend
- `npm run dev` - Start development server with hot reload
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run migrate` - Run database migrations

## 🌟 Features

### ✅ Implemented
- Product listing by category
- Add to cart with custom observations
- Shopping cart management (add, update, remove)
- Order creation and submission
- Responsive design
- Error handling and loading states

### 🔮 Future Enhancements
- User authentication
- Payment processing
- Order tracking and status updates
- Staff management dashboard
- Kitchen display system
- Analytics dashboard

## 📝 Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://user:password@localhost:5432/menuapp_dev
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:3000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is part of a private repository. Contact the project owner for licensing information.

## 👥 Contact

**Project Owner:** Alexandre Lima Santana
**Email:** asantana@sdnadigital.com
**Repository:** git@github.com:alexandrelsantana/menuApp.git

## 🙏 Acknowledgments

- Built with React and Express.js
- Database: PostgreSQL
- Styling: CSS Modules
- Icons: (To be determined)

---

**Last Updated:** 2026-01-15
**Version:** 1.0.0
**Status:** In Development
