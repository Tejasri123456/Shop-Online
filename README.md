# ShopEZ - Online Shopping Platform

Welcome to **ShopEZ**, a modern full-stack e-commerce web application built using the MERN stack (MongoDB, Express, React, Node.js). 

This project has been restructured to separate the concerns of the client-side user interface and the backend REST API, utilizing a strict **Model-View-Controller (MVC) architecture**.

---

## 🏗️ Project Architecture & Folder Structure

The project is structured into two main independent directories:
- **`client/`**: The frontend application built with React, Vite, and React Router.
- **`server/`**: The backend REST API built with Node.js, Express, and Mongoose.

```
Shop-Online/
├── client/                      # Frontend Application (React)
│   ├── public/                  # Static assets
│   ├── src/
│   │   ├── assets/              # Images, SVG icons
│   │   ├── components/          # Reusable React components (Navbar, ProductCard, etc.)
│   │   ├── context/             # React Context providers (AuthContext, CartContext)
│   │   ├── pages/               # Page views (Home, Login, Register, Cart, Dashboard)
│   │   ├── services/            # API call service modules (axios calls to backend)
│   │   ├── App.jsx              # Main App layout & Routing structure
│   │   └── main.jsx             # Entry point
│   ├── package.json
│   └── vite.config.js
│
├── server/                      # Backend API (Node + Express + MongoDB)
│   ├── config/                  # Configuration files (DB connection)
│   ├── controllers/             # Request handlers (MVC Controller Layer)
│   │   ├── authController.js    # User authentication & session management
│   │   ├── cartController.js    # Shopping cart actions
│   │   ├── orderController.js   # Order creation & checkout management
│   │   └── productController.js # Product catalog CRUD actions
│   ├── middlewares/             # Security, Auth verification & Error handlers
│   ├── models/                  # Mongoose Schema Definitions (MVC Model Layer)
│   │   ├── User.js              # User Schema & Password Hashing hooks
│   │   ├── Product.js           # Product Schema
│   │   ├── Cart.js              # Cart Schema
│   │   └── Order.js             # Order Schema
│   ├── routes/                  # API Routing Layer
│   │   ├── authRoutes.js        # /api/auth
│   │   ├── cartRoutes.js        # /api/cart
│   │   ├── orderRoutes.js       # /api/orders
│   │   └── productRoutes.js     # /api/products
│   ├── server.js                # API entry point
│   ├── seedAdmin.js             # Seed database with admin user
│   ├── seedProducts.js          # Seed database with initial catalog
│   ├── testConnection.js        # Database connection test script
│   └── package.json
│
└── README.md                    # Project Documentation
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/) (running locally or a remote MongoDB Atlas URI)

### Backend Setup
1. Open a terminal and navigate to the `server` folder:
   ```bash
   cd server
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Configure your environment variables in a `.env` file (based on `.env.example`):
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/shopez
   JWT_SECRET=your_jwt_secret_key_here
   ```
4. Seed the database with initial products and an admin user:
   ```bash
   node seedProducts.js
   node seedAdmin.js
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```
   The backend API will run on `http://localhost:5000`.

### Frontend Setup
1. Open another terminal and navigate to the `client` folder:
   ```bash
   cd client
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

---

## ⚙️ REST API Endpoints

### 🔐 Authentication (`/api/auth`)
* `POST /api/auth/register` - Register a new user
* `POST /api/auth/login` - Authenticate user & get JWT token
* `GET /api/auth/profile` - Get authenticated user profile (Requires authentication)

### 📦 Products (`/api/products`)
* `GET /api/products` - Retrieve all products
* `GET /api/products/:id` - Retrieve a single product
* `POST /api/products` - Add a new product (Requires Admin authorization)
* `PUT /api/products/:id` - Update product details (Requires Admin authorization)
* `DELETE /api/products/:id` - Delete a product (Requires Admin authorization)

### 🛒 Shopping Cart (`/api/cart`)
* `GET /api/cart` - View user's shopping cart (Requires authentication)
* `POST /api/cart` - Add an item to the cart (Requires authentication)
* `PUT /api/cart` - Update item quantity (Requires authentication)
* `DELETE /api/cart/:productId` - Remove an item from the cart (Requires authentication)

### 🧾 Orders (`/api/orders`)
* `POST /api/orders` - Place a new order (Requires authentication)
* `GET /api/orders/my-orders` - View user's order history (Requires authentication)
* `GET /api/orders` - View all orders (Requires Admin authorization)
