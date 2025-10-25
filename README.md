# Storefront Backend API

A robust and secure RESTful API for managing an online storefront with users, products, and orders. Built with Node.js, Express, TypeScript, and PostgreSQL.

## Features

### Core Functionality
- **User Management**: Registration, authentication, and profile management with JWT tokens
- **Product Catalog**: CRUD operations for managing product inventory
- **Order Processing**: Create and manage customer orders with status tracking

### Enhanced Security & Performance
- **Security Headers**: Helmet.js for secure HTTP headers
- **CORS Support**: Cross-Origin Resource Sharing enabled
- **Rate Limiting**: Protection against brute force and DDoS attacks
- **Input Validation**: Express-validator for request validation
- **Error Handling**: Centralized error handling with detailed logging
- **Response Compression**: Gzip compression for improved performance

### Developer Experience
- **API Documentation**: Interactive Swagger/OpenAPI documentation at `/api-docs`
- **Health Check**: Endpoint to monitor API and database status at `/api/health`
- **Advanced Logging**: Winston logger with console and file outputs
- **TypeScript**: Full type safety and IDE support

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup

Create a PostgreSQL user and databases:

```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create databases
CREATE DATABASE udacity_store;
CREATE DATABASE udacity_store_dev;
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
PORT=3000
DB_ENV=dev

POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=udacity_store
POSTGRES_DB_TEST=udacity_store_dev
POSTGRES_USER=postgres
POSTGRES_PASSWORD=123

BCRYPT_PASSWORD=your-secret-pepper
SALT_ROUNDS=10
TOKEN_SECRET=your-jwt-secret

LOG_LEVEL=info
```

**Security Note**: Change the default values for production use!

### 4. Run Migrations

```bash
npm run migration:run
```

## Usage

### Development Mode

```bash
npm run watch
```

The server will start on `http://localhost:3000` with auto-reload on file changes.

### Production Mode

```bash
npm run build
npm start
```

### Testing

```bash
npm run test
```

This will:
1. Run migrations on the test database
2. Execute all test suites
3. Roll back test database migrations

## API Documentation

Once the server is running, visit:
- **Interactive API Docs**: `http://localhost:3000/api-docs`
- **Health Check**: `http://localhost:3000/api/health`

## API Endpoints

### Health
- `GET /api/health` - Check API and database health status

### Users
- `GET /api/users` - Get all users [Token Required]
- `GET /api/users/:id` - Get user by ID [Token Required]
- `POST /api/users` - Create new user
- `PATCH /api/users/:id` - Update user [Token Required]
- `DELETE /api/users/:id` - Delete user [Token Required]
- `POST /api/users/authenticate` - User login

### Products
- `GET /api/products` - Get all products [Public Access - No Token Required]
- `GET /api/products/:id` - Get product by ID [Public Access - No Token Required]
- `POST /api/products` - Create new product [Token Required]
- `PATCH /api/products/:id` - Update product [Token Required]
- `DELETE /api/products/:id` - Delete product [Token Required]

### Orders
- `GET /api/orders` - Get all orders [Token Required]
- `GET /api/orders/:id` - Get order by ID [Token Required]
- `POST /api/orders` - Create new order [Token Required]
- `PATCH /api/orders/:id` - Update order status [Token Required]
- `DELETE /api/orders/:id` - Delete order [Token Required]

## Rate Limits

- **General API**: 100 requests per 15 minutes per IP
- **Authentication**: 5 attempts per 15 minutes per IP
- **Create Operations**: 50 requests per hour per IP

## Database Schema

### Users Table
```sql
id SERIAL PRIMARY KEY
email VARCHAR(50) UNIQUE
user_name VARCHAR(50) NOT NULL
first_name VARCHAR(50) NOT NULL
last_name VARCHAR(50) NOT NULL
password VARCHAR(250) NOT NULL
```

### Products Table
```sql
id SERIAL PRIMARY KEY
name VARCHAR(50)
price DOUBLE PRECISION
category VARCHAR(50)
```

### Orders Table
```sql
id SERIAL PRIMARY KEY
product_id INTEGER
user_id INTEGER
quantity INTEGER
status VARCHAR(50) -- 'active' or 'complete'
```

## Scripts

- `npm run watch` - Development mode with auto-reload
- `npm run dev` - Development mode with nodemon
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Build and start the server
- `npm run test` - Run test suite
- `npm run format` - Format code with Prettier
- `npm run lint` - Lint code with ESLint
- `npm run lint:fix` - Fix linting issues
- `npm run migration:run` - Run database migrations

## Project Structure

```
storefront/
├── src/
│   ├── config/           # Configuration files (Swagger, etc.)
│   ├── controllers/      # Request handlers
│   ├── database/         # Database connection
│   ├── interfaces/       # TypeScript interfaces
│   ├── middleware/       # Custom middleware (auth, validation, etc.)
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── specs/            # Test files
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions (logger, etc.)
│   └── index.ts          # Application entry point
├── migrations/           # Database migrations
├── logs/                 # Application logs
└── build/                # Compiled JavaScript (generated)
```

## Enhancements Over Base Implementation

This enhanced version includes:

1. **Security Improvements**
   - Helmet.js for security headers
   - Rate limiting on all endpoints
   - Enhanced input validation
   - CORS configuration

2. **Developer Tools**
   - Swagger/OpenAPI documentation
   - Health check endpoint
   - Advanced logging with Winston
   - Better error handling

3. **Performance**
   - Response compression
   - Optimized database pooling
   - Request validation to prevent bad data

4. **Code Quality**
   - Comprehensive input validation
   - Centralized error handling
   - Type-safe implementations
   - Well-documented API

## Logging

Logs are stored in the `logs/` directory:
- `combined.log` - All logs
- `error.log` - Error logs only

Console output is colorized and formatted for development.

## Testing

### Test Suite Overview

The project includes comprehensive tests covering:
- **Unit Tests**: All database model methods tested with actual data
- **Integration Tests**: All API endpoints tested with proper authentication

### Running Tests

```bash
npm test
```

### Test Structure

#### Model Tests
- `users/userSpec.ts` - User model CRUD operations and authentication
- `products/productSpec.ts` - Product model CRUD operations
- `orders/orderSpec.ts` - Order model CRUD operations with relationships

#### API Tests
- `api/userApiSpec.ts` - User endpoints with JWT authentication
- `api/productApiSpec.ts` - Product endpoints (GET routes are public)
- `api/orderApiSpec.ts` - Order endpoints with authentication

### Test Coverage

✅ All model methods tested with actual functionality (not just `toBeDefined()`)
✅ All API endpoints have passing tests
✅ JWT authentication properly tested on protected routes
✅ Public routes (product GET endpoints) tested without authentication
✅ Input validation tested
✅ Data relationships tested (orders → users, products)

For detailed testing documentation, see [TESTING.md](TESTING.md)

## Security Considerations

- All passwords are hashed using bcrypt with salt
- JWT tokens for authentication
- Rate limiting to prevent abuse
- Input validation on all endpoints
- Security headers via Helmet.js
- Environment variables for sensitive data
- Product browsing is public (GET routes), all modifications require authentication

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `npm run test`
5. Run linter: `npm run lint:fix`
6. Submit a pull request

## License

ISC
