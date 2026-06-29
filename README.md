# 🛒 Simple E-Commerce Store

A simple full-stack e-commerce web application built using the MERN Stack. The project demonstrates the basic functionality of an online shopping platform where users can register, log in, browse products, view product details, add items to the cart, and place orders.

## Features

- User Registration & Login
- Product Listing
- Product Details Page
- Shopping Cart
- Order Placement
- MongoDB Database Integration

## Tech Stack

**Frontend**

- React.js
- React Router DOM
- Axios
- CSS

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs

## Project Structure

```text
simple-ecommerce-store/
├── client/
├── server/
└── README.md
```

## Installation

### Backend

```bash
cd server
npm install
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

## Environment Variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=Your_MongoDB_Connection_String
```

## API Endpoints

### Authentication

- POST `/api/auth/register`
- POST `/api/auth/login`

### Products

- GET `/api/products`
- GET `/api/products/:id`

### Orders

- POST `/api/orders`

## License

This project is developed for learning purposes as part of a full-stack web development task.
