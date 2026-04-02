# 🛒 ShopLite – Full Stack E-Commerce Platform

A production-ready full-stack e-commerce web application built with **React.js**, **Node.js**, **Express**, and **PostgreSQL**. Features complete authentication, product catalog with filters, cart management, and order processing with database transactions.

---

## 🚀 Features

- **Authentication** — Register/login with bcrypt password hashing and JWT tokens
- **Product Catalog** — Browse products with category filters, price range, search, and pagination
- **Shopping Cart** — Add/remove items, update quantities (persisted in localStorage)
- **Order Management** — Place orders with PostgreSQL transactions and stock deduction
- **Responsive UI** — Mobile-friendly React.js frontend with Tailwind-inspired CSS
- **Secure APIs** — Protected routes, input validation, and structured error handling

---

## 🛠 Tech Stack

| Layer     | Technology                                      |
|-----------|-------------------------------------------------|
| Frontend  | React.js, React Router v6, Context API, CSS3    |
| Backend   | Node.js, Express.js, REST APIs                  |
| Database  | PostgreSQL — indexed queries, transactions       |
| Auth      | JWT, bcryptjs                                   |
| Tools     | Git, dotenv, express-validator, morgan, helmet  |

---

## 📁 Project Structure

```
ecommerce-platform/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js           # PostgreSQL connection pool
│   │   │   └── schema.sql      # DB schema + seed data
│   │   ├── routes/
│   │   │   ├── auth.routes.js      # Register, Login
│   │   │   ├── product.routes.js   # Products with filters
│   │   │   ├── order.routes.js     # Order placement + history
│   │   │   └── cart.routes.js      # Cart validation
│   │   ├── middleware/
│   │   │   ├── auth.js         # JWT protect middleware
│   │   │   └── errorHandler.js
│   │   └── index.js
│   └── .env.example
├── frontend/
│   └── src/
│       ├── components/         # Navbar, ProductCard
│       ├── context/            # AuthContext, CartContext
│       ├── pages/              # Home, Products, Cart, Orders, Auth
│       └── utils/api.js        # Axios client
└── README.md
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v18+
- PostgreSQL installed and running
- Git

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/ecommerce-platform.git
cd ecommerce-platform
```

### 2. Setup Database
```bash
psql -U postgres -c "CREATE DATABASE ecommerce_db;"
psql -U postgres -d ecommerce_db -f backend/src/config/schema.sql
```

### 3. Setup Backend
```bash
cd backend
npm install
cp .env.example .env
# Fill in your DB credentials in .env
npm run dev
```

### 4. Setup Frontend
```bash
cd frontend
npm install
npm start
```

---

## 🔑 Environment Variables

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ecommerce_db
DB_USER=postgres
DB_PASSWORD=your_password_here
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
PORT=5000
CLIENT_URL=http://localhost:3000
```

---

## 📡 API Endpoints

| Method | Endpoint              | Auth | Description               |
|--------|-----------------------|------|---------------------------|
| POST   | `/api/auth/register`  | No   | Register new user         |
| POST   | `/api/auth/login`     | No   | Login and get JWT token   |
| GET    | `/api/products`       | No   | List products with filters|
| GET    | `/api/products/:id`   | No   | Get single product        |
| POST   | `/api/orders`         | Yes  | Place an order            |
| GET    | `/api/orders/my`      | Yes  | Get user's order history  |
| POST   | `/api/cart/validate`  | No   | Validate cart items       |

---

## 👤 Author

**Sujeet Yadav**
- 📧 sujeetydv185@gmail.com
- 🔗 [LinkedIn](https://linkedin.com/in/sujeet-yadav-1a9006326)
- 🐙 [GitHub](https://github.com/18sujeet)
