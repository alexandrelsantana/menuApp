# MenuApp - Development Setup Guide

Complete guide to set up the MenuApp development environment.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (v8 or higher) - Comes with Node.js
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- **Git** - [Download](https://git-scm.com/downloads)

## Initial Setup

### 1. Clone the Repository

```bash
git clone git@github.com:alexandrelsantana/menuApp.git
cd menuapp
```

### 2. Install PostgreSQL

#### macOS (using Homebrew)
```bash
brew install postgresql@15
brew services start postgresql@15
```

#### Ubuntu/Debian
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

#### Windows
Download and install from [PostgreSQL Windows installer](https://www.postgresql.org/download/windows/)

### 3. Create Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE menuapp_dev;

# Create user (optional)
CREATE USER menuapp_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE menuapp_dev TO menuapp_user;

# Exit psql
\q
```

### 4. Run Database Migrations

```bash
# Navigate to database migrations directory
cd database/migrations

# Run migrations in order
psql -U postgres -d menuapp_dev -f 001_create_products_table.sql
psql -U postgres -d menuapp_dev -f 002_create_orders_table.sql
psql -U postgres -d menuapp_dev -f 003_create_order_items_table.sql
```

### 5. Seed Database with Sample Data

```bash
# Navigate to seeds directory
cd ../seeds

# Run seed file
psql -U postgres -d menuapp_dev -f products.sql
```

## Backend Setup

### 1. Navigate to Backend Directory

```bash
cd ../../backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

```bash
# Copy example environment file
cp .env.example .env

# Edit .env file with your database credentials
```

Edit the `.env` file:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=menuapp_dev
DB_USER=postgres
DB_PASSWORD=your_password

# CORS Configuration
CORS_ORIGIN=http://localhost:5173
```

### 4. Start Backend Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The backend API will be available at `http://localhost:3000`

### 5. Verify Backend

Open your browser or use curl:

```bash
# Health check
curl http://localhost:3000/health

# Get all products
curl http://localhost:3000/api/products
```

## Frontend Setup

### 1. Navigate to Frontend Directory

Open a new terminal:

```bash
cd frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

```bash
# Copy example environment file
cp .env.example .env
```

Edit the `.env` file:

```env
# API Configuration
VITE_API_URL=http://localhost:3000
```

### 4. Start Frontend Development Server

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 5. Verify Frontend

Open your browser and navigate to `http://localhost:5173`

You should see the MenuApp interface with products loaded from the backend.

## Testing

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend
npm test
```

## Common Issues and Solutions

### Issue: PostgreSQL Connection Error

**Error:** `connection refused` or `authentication failed`

**Solution:**
1. Verify PostgreSQL is running:
   ```bash
   # macOS
   brew services list

   # Ubuntu/Debian
   sudo systemctl status postgresql
   ```

2. Check your database credentials in `.env`
3. Ensure the database exists:
   ```bash
   psql -U postgres -l
   ```

### Issue: Port Already in Use

**Error:** `Port 3000 is already in use`

**Solution:**
1. Find and kill the process using the port:
   ```bash
   # macOS/Linux
   lsof -ti:3000 | xargs kill -9

   # Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   ```

2. Or change the port in `backend/.env`:
   ```env
   PORT=3001
   ```

### Issue: CORS Errors

**Error:** `CORS policy: No 'Access-Control-Allow-Origin' header`

**Solution:**
1. Verify `CORS_ORIGIN` in `backend/.env` matches your frontend URL
2. Restart the backend server

### Issue: Database Migration Failed

**Error:** Migration script errors

**Solution:**
1. Drop and recreate the database:
   ```bash
   psql -U postgres
   DROP DATABASE menuapp_dev;
   CREATE DATABASE menuapp_dev;
   \q
   ```

2. Re-run migrations

### Issue: npm Install Errors

**Error:** `ERESOLVE unable to resolve dependency tree`

**Solution:**
1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```

2. Delete `node_modules` and `package-lock.json`:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

## Development Workflow

### Starting Development

1. Start PostgreSQL (if not running)
2. Start backend server: `cd backend && npm run dev`
3. Start frontend server: `cd frontend && npm run dev`
4. Open `http://localhost:5173` in your browser

### Making Code Changes

**Frontend:**
- Edit files in `frontend/src/`
- Changes will hot-reload automatically
- Check console for errors

**Backend:**
- Edit files in `backend/src/`
- Server will restart automatically with nodemon
- Check terminal for errors

### Adding New Products

1. Connect to database:
   ```bash
   psql -U postgres -d menuapp_dev
   ```

2. Insert product:
   ```sql
   INSERT INTO products (name, description, category, price, available)
   VALUES ('New Product', 'Description', 'cafés', 10.00, true);
   ```

3. Verify in frontend

## Production Deployment

### Backend

1. Set environment variables:
   ```env
   NODE_ENV=production
   PORT=3000
   DB_HOST=your_production_host
   # ... other production values
   ```

2. Build (if needed)
3. Start server:
   ```bash
   npm start
   ```

### Frontend

1. Build for production:
   ```bash
   npm run build
   ```

2. Serve the `dist/` directory with a web server

## Useful Commands

### Database

```bash
# Connect to database
psql -U postgres -d menuapp_dev

# List tables
\dt

# View products
SELECT * FROM products;

# View orders
SELECT * FROM orders;

# Backup database
pg_dump -U postgres menuapp_dev > backup.sql

# Restore database
psql -U postgres -d menuapp_dev < backup.sql
```

### Backend

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start

# Run tests
npm test

# Lint code
npm run lint
```

### Frontend

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Lint code
npm run lint
```

## Additional Resources

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [React Documentation](https://react.dev/)
- [Vite Guide](https://vitejs.dev/guide/)

## Getting Help

If you encounter issues:

1. Check this guide for solutions
2. Review error messages carefully
3. Check application logs
4. Consult the project README.md
5. Contact the project owner: asantana@sdnadigital.com

---

**Last Updated:** 2026-01-15
**Version:** 1.0.0
