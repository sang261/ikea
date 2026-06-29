# IKEA E-Commerce App

Full-stack e-commerce application built with React, Node.js/Express, and PostgreSQL.

## Tech Stack

- **Frontend:** React + TypeScript
- **Backend:** Node.js + Express + TypeScript
- **Database:** PostgreSQL
- **Auth:** JWT + bcrypt

## Features

- 🛍️ Product browsing with search, filter, and sort
- 🛒 Shopping cart management
- 👤 User registration and login
- 📦 Order checkout
- 🔐 JWT authentication

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL

### Setup

1. Clone the repo:
   ```bash
   git clone https://github.com/sang261/ikea.git
   cd ikea
   ```

2. Install all dependencies:
   ```bash
   npm run install-all
   ```

3. Set up the database:
   ```bash
   createdb ikea_db
   ```

4. Configure environment:
   ```bash
   cp server/.env.example server/.env
   # Edit server/.env with your database URL
   ```

5. Run the app (both frontend + backend):
   ```bash
   npm run dev
   ```

   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## API Endpoints

- `GET /api/products` — List products (query: category, search, sort)
- `GET /api/products/:id` — Get single product
- `POST /api/auth/register` — Register user
- `POST /api/auth/login` — Login
- `GET /api/cart` — Get cart items (auth required)
- `POST /api/cart` — Add to cart (auth required)
- `PUT /api/cart/:id` — Update quantity (auth required)
- `DELETE /api/cart/:id` — Remove item (auth required)
- `POST /api/cart/checkout` — Place order (auth required)

## Project Structure

```
ikea/
├── client/          # React frontend
│   └── src/
│       ├── components/   # Reusable UI components
│       ├── pages/        # Page components
│       ├── context/      # React context (auth)
│       └── services/     # API client
├── server/          # Express backend
│   └── src/
│       ├── routes/       # API routes
│       ├── models/       # Database setup
│       └── middleware/   # Auth middleware
└── package.json     # Root config with dev scripts
```
