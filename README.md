# ApexStore - Full-Stack MERN Product Browsing, Shopping & Inventory System

A production-grade, full-stack application built using the MERN stack (MongoDB, Express.js, React.js, Node.js) with layered backend/frontend architecture, JWT authentication, role-based authorization (Customer vs Admin), dynamic shopping cart, order placement, customer dashboard, and an administrative restocking portal.

---

## 🚀 Key Features

### 🛍️ Customer & Guest Features
- **Guest Product Browsing**: Explore product catalog, view detailed specs, search by keyword, and filter by categories without requiring authentication.
- **JWT Authentication & Authorization**: Secure signup for customer accounts and login functionality.
- **Interactive Shopping Cart**: Add items, update quantities (capped at available stock), view subtotal/totals, and persist cart state in `localStorage`.
- **Server-Verified Checkout**: Orders are calculated and stock availability is verified on the server side to guarantee inventory integrity.
- **Customer Dashboard & Order Tracking**: View user profile, active cart metrics, and historical purchase orders with real-time status indicators (`pending`, `confirmed`, `shipped`, `delivered`, `cancelled`).

### 🛡️ Admin Features
- **Administrative Portal**: Secure dashboard displaying total products, total stock units, out-of-stock metrics, total orders, and pending dispatch counts.
- **Full Inventory CRUD**: Add new products, update prices/images/descriptions, and delete inventory items with confirmation dialogs.
- **Restocking System**: Dedicated restocking modal to add stock units to any product.
- **Order Fulfillment Management**: View all customer orders, inspect ordered item lists, customer emails, and update order statuses.
- **Database Seeding**: Easily wipe and seed starter products and default admin account.

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: React.js (v18), Vite, React Router DOM (v6), Lucide Icons, Vanilla CSS3 (Glassmorphism design, CSS tokens, responsive flex/grid).
- **Backend**: Node.js, Express.js (Modular routes, controllers, services, middleware architecture).
- **Database**: MongoDB & Mongoose ODM.
- **Security & Auth**: JWT (`jsonwebtoken`), Password Hashing (`bcryptjs`), Role Middleware (`authorize('admin')`), Protected Routes (`<ProtectedRoute>`).

---

## 📁 Architecture & Folder Structure

```text
mern-crud-inventory/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection setup
│   ├── models/
│   │   ├── User.js               # User schema with bcrypt password hashing
│   │   ├── Product.js            # Product schema with numeric stock
│   │   └── Order.js              # Order schema with order item snapshots
│   ├── routes/
│   │   ├── authRoutes.js         # /api/auth endpoints
│   │   ├── productRoutes.js      # /api/products endpoints
│   │   └── orderRoutes.js        # /api/orders endpoints
│   ├── controllers/
│   │   ├── authController.js     # Auth route handlers
│   │   ├── productController.js  # Product route handlers
│   │   └── orderController.js    # Order route handlers
│   ├── services/
│   │   ├── authService.js        # Authentication & initial admin logic
│   │   ├── productService.js     # Product CRUD & restocking logic
│   │   └── orderService.js       # Order creation & stock reduction logic
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT Bearer verification
│   │   ├── roleMiddleware.js     # Role-based access control
│   │   └── errorMiddleware.js    # Global error handlers
│   ├── utils/
│   │   └── generateToken.js      # JWT generator utility
│   ├── .env                      # Environment configuration
│   ├── .env.example              # Environment variables template
│   ├── package.json              # Backend dependencies
│   └── server.js                 # Application launcher
├── frontend/
│   ├── src/
│   │   ├── components/           # Navbar, Footer, Hero, ProductCard, ProductGrid, Loading, ProtectedRoute
│   │   ├── pages/                # Home, Products, ProductDetails, Login, Signup, Cart, Checkout, Dashboards
│   │   ├── services/             # Centralized API fetch helpers (api.js, authService, productService, orderService)
│   │   ├── context/              # AuthContext & CartContext
│   │   ├── App.jsx               # Application routes & toast container
│   │   ├── index.css             # Main styling system
│   │   └── main.jsx              # React entry point
│   ├── package.json              # Frontend dependencies
│   └── vite.config.js            # Vite build & API proxy setup
└── render.yaml                   # Cloud deployment blueprint
```

---

## 🔑 Initial Admin & Test Credentials

On server startup, if no admin account exists, an initial admin account is automatically created:

- **Admin Email**: `admin@example.com`
- **Admin Password**: `admin123`

*Note: Public customer registration (`/signup`) automatically sets the `role` to `'customer'`. Admin accounts can only be created via seed/server logic.*

---

## 💻 Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- MongoDB running locally at `mongodb://127.0.0.1:27017/mern_simple_task` (or MongoDB Atlas URI)

### Setup & Execution

#### 1. Backend Setup

```bash
cd backend
npm install
node server.js
```
*Server runs at `http://localhost:5000`.*

#### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
*App runs at `http://localhost:3000` (or `http://localhost:5173`).*

---

## 🔌 Main API Endpoints

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| **POST** | `/api/auth/signup` | Public | Register a new customer account |
| **POST** | `/api/auth/login` | Public | Authenticate user & return JWT |
| **GET** | `/api/auth/me` | Protected | Get authenticated user profile |
| **GET** | `/api/products` | Public | Get all products |
| **GET** | `/api/products/:id` | Public | Get single product by ID |
| **POST** | `/api/products` | Admin | Create a new product |
| **PUT** | `/api/products/:id` | Admin | Update a product |
| **DELETE** | `/api/products/:id` | Admin | Delete a product |
| **PATCH** | `/api/products/:id/restock` | Admin | Add stock units to a product |
| **POST** | `/api/products/seed` | Public / Admin | Seed sample products & initial admin |
| **POST** | `/api/orders` | Customer | Create order & deduct product stock |
| **GET** | `/api/orders/my-orders` | Customer | Get customer's purchase order history |
| **GET** | `/api/orders/:id` | Customer / Admin | Get order details |
| **GET** | `/api/orders` | Admin | Get all customer orders |
| **PATCH** | `/api/orders/:id/status` | Admin | Update order status |
