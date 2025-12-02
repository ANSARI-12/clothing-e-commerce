# Clothing E-Commerce Platform

A full-stack e-commerce application for clothing built with Node.js, Express, MongoDB, and React.

## Features

- User authentication and authorization
- Product catalog with categories
- Shopping cart functionality
- Order management
- Email notifications

## Tech Stack

### Backend

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Nodemailer for emails

### Frontend

- React
- Context API for state management

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Install frontend dependencies:

   ```bash
   cd ../frontend
   npm install
   ```

4. Set up environment variables:

   - Copy `backend/.env.example` to `backend/.env`
   - Fill in your MongoDB URI, JWT secret, and email credentials

5. Seed the database:

   ```bash
   cd backend
   npm run seed
   ```

6. Start the backend:

   ```bash
   npm start
   ```

7. Start the frontend:
   ```bash
   cd ../frontend
   npm start
   ```

## API Endpoints

### Authentication

- POST /api/auth/register
- POST /api/auth/login

### Products

- GET /api/products
- GET /api/products/:id

### Cart

- GET /api/cart (protected)
- POST /api/cart (protected)
- DELETE /api/cart/:itemId (protected)

### Orders

- POST /api/orders (protected)
- GET /api/orders (protected)

## Project Structure

```
clothing-ecommerce/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.js
│   └── public/
└── README.md
```
