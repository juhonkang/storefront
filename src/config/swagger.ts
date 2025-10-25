import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Storefront API Documentation',
      version: '1.0.0',
      description:
        'A comprehensive API for managing an online storefront including users, products, and orders.',
      contact: {
        name: 'API Support',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        User: {
          type: 'object',
          required: ['email', 'user_name', 'first_name', 'last_name', 'password'],
          properties: {
            id: {
              type: 'integer',
              description: 'User ID',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'User email address',
            },
            user_name: {
              type: 'string',
              description: 'Username',
            },
            first_name: {
              type: 'string',
              description: 'First name',
            },
            last_name: {
              type: 'string',
              description: 'Last name',
            },
            password: {
              type: 'string',
              description: 'User password (hashed)',
            },
          },
        },
        Product: {
          type: 'object',
          required: ['name', 'price', 'category'],
          properties: {
            id: {
              type: 'integer',
              description: 'Product ID',
            },
            name: {
              type: 'string',
              description: 'Product name',
            },
            price: {
              type: 'number',
              format: 'double',
              description: 'Product price',
            },
            category: {
              type: 'string',
              description: 'Product category',
            },
          },
        },
        Order: {
          type: 'object',
          required: ['product_id', 'user_id', 'quantity', 'status'],
          properties: {
            id: {
              type: 'integer',
              description: 'Order ID',
            },
            product_id: {
              type: 'integer',
              description: 'Product ID',
            },
            user_id: {
              type: 'integer',
              description: 'User ID',
            },
            quantity: {
              type: 'integer',
              description: 'Order quantity',
            },
            status: {
              type: 'string',
              enum: ['active', 'complete'],
              description: 'Order status',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              example: 'error',
            },
            statusCode: {
              type: 'integer',
              example: 400,
            },
            message: {
              type: 'string',
              example: 'Error message',
            },
            path: {
              type: 'string',
              example: '/api/users',
            },
            timestamp: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/api/*.ts', './src/controllers/*.ts'],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
