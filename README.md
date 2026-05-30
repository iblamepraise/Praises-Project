# Ecommerce API

A complete REST API for an ecommerce platform built with Express.js and MongoDB. Includes user authentication, product management, shopping cart, and order processing with Stripe payment integration.

## Features

- **User Authentication**: JWT-based user registration and login
- **Products**: Create, read, update, delete products with reviews and ratings
- **Shopping Cart**: Add/remove items, manage cart
- **Orders**: Create orders, track order status, process payments
- **Payments**: Stripe integration for payment processing
- **Reviews & Ratings**: Users can leave reviews on products

## Tech Stack

- **Backend**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Payments**: Stripe
- **Environment Management**: dotenv

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- Stripe account (for payment processing)

### Setup Steps

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Edit `.env` file with your settings:
   ```
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   STRIPE_SECRET_KEY=your_stripe_secret_key
   NODE_ENV=development
   ```

3. **Start the server**:
   ```bash
   npm start        # Production
   npm run dev      # Development with nodemon
   ```

## API Endpoints

### Authentication

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}

Response: { token, user }
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: { token, user }
```

#### Get Profile
```
GET /api/auth/profile
Authorization: Bearer <token>

Response: User object
```

#### Update Profile
```
PUT /api/auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Doe",
  "phone": "1234567890",
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  }
}

Response: { message, user }
```

### Products

#### Get All Products
```
GET /api/products?category=electronics&search=laptop&page=1&limit=10

Response: { products, pagination }
```

#### Get Product by ID
```
GET /api/products/:id

Response: Product object
```

#### Create Product
```
POST /api/products
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Laptop",
  "description": "High performance laptop",
  "price": 999.99,
  "category": "electronics",
  "stock": 50,
  "image": "image_url"
}

Response: { message, product }
```

#### Update Product
```
PUT /api/products/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Laptop",
  "price": 899.99,
  "stock": 40
}

Response: { message, product }
```

#### Delete Product
```
DELETE /api/products/:id
Authorization: Bearer <token>

Response: { message }
```

#### Add Review
```
POST /api/products/:id/reviews
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Doe",
  "rating": 5,
  "comment": "Great product!"
}

Response: { message, product }
```

### Shopping Cart

#### Get Cart
```
GET /api/cart
Authorization: Bearer <token>

Response: Cart object
```

#### Add to Cart
```
POST /api/cart/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "product_id",
  "quantity": 2
}

Response: { message, cart }
```

#### Update Cart Item
```
PUT /api/cart/update
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "product_id",
  "quantity": 3
}

Response: { message, cart }
```

#### Remove from Cart
```
DELETE /api/cart/:productId
Authorization: Bearer <token>

Response: { message, cart }
```

#### Clear Cart
```
DELETE /api/cart
Authorization: Bearer <token>

Response: { message, cart }
```

### Orders

#### Create Order
```
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "shippingAddress": {
    "street": "Afe Babalola University",
    "city": "Ado-Ekiti",
    "state": "Ekiti",
    "zipCode": "32100",
    "country": "Nigeria"
  },
  "paymentMethod": "transfer"
}

Response: { message, order, clientSecret }
```

#### Get All Orders
```
GET /api/orders
Authorization: Bearer <token>

Response: Array of orders
```

#### Get Order by ID
```
GET /api/orders/:id
Authorization: Bearer <token>

Response: Order object
```

#### Update Order Status
```
PUT /api/orders/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "orderStatus": "shipped"
}

Response: { message, order }
```

#### Process Stripe Payment
```
POST /api/orders/payment/transfer
Authorization: Bearer <token>
Content-Type: application/json

{
  "orderId": "order_id",
  "token": "transfer_token"
}

Response: { message, order, chargeId }
```

#### Cancel Order
```
DELETE /api/orders/:id
Authorization: Bearer <token>

Response: { message, order }
```

## Project Structure

```
ecommerce-api/
├── models/
│   ├── User.js
│   ├── Product.js
│   ├── Cart.js
│   └── Order.js
├── controllers/
│   ├── authController.js
│   ├── productController.js
│   ├── cartController.js
│   └── orderController.js
├── routes/
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   └── orderRoutes.js
├── middleware/
│   └── auth.js
├── config/
│   └── database.js
├── app.js
├── package.json
├── .env
└── .gitignore
```

## Error Handling

All endpoints return consistent error responses:

```json
{
  "message": "Error description"
}
```

HTTP Status Codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `500`: Server Error

## Security Considerations

- Passwords are hashed using bcryptjs
- JWT tokens expire after 7 days
- Protected routes require valid authentication token
- User authorization checks for product and order operations
- Environment variables store sensitive data

## Future Enhancements

- Admin dashboard for order management
- Email notifications
- Inventory management
- Wishlist feature
- Advanced search and filtering
- Product images upload
- Return/Refund management
- Analytics and reporting

## License

This project is open source and available under the MIT License.
