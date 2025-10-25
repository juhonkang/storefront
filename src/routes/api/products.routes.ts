import { Router } from 'express';
import * as controller from '../../controllers/products.controller';
import authenticationMiddleware from '../../middleware/authenticate.middleware';
import {
  productValidationRules,
  validateRequest,
  idParamValidation,
} from '../../middleware/validation.middleware';
import { createLimiter } from '../../middleware/rateLimiter.middleware';

const routes = Router();

/**
 * @swagger
 * tags:
 *   name: Products
 *   description: Product management endpoints
 */

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Get all products
 *     description: Retrieve a list of all products (requires authentication)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of products
 *       401:
 *         description: Unauthorized
 *   post:
 *     summary: Create a new product
 *     description: Add a new product to the catalog (requires authentication)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       201:
 *         description: Product created successfully
 *       400:
 *         description: Validation error
 */
routes
  .route('/')
  .get(authenticationMiddleware, controller.getProducts)
  .post(authenticationMiddleware, createLimiter, productValidationRules.create, validateRequest, controller.create);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Get product by ID
 *     description: Retrieve a specific product by ID (requires authentication)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Product ID
 *     responses:
 *       200:
 *         description: Product details
 *       404:
 *         description: Product not found
 *   patch:
 *     summary: Update product
 *     description: Update product information (requires authentication)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product updated successfully
 *   delete:
 *     summary: Delete product
 *     description: Remove a product from the catalog (requires authentication)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product deleted successfully
 */
routes
  .route('/:id')
  .get(authenticationMiddleware, idParamValidation, validateRequest, controller.getProduct)
  .patch(authenticationMiddleware, idParamValidation, validateRequest, controller.update)
  .delete(authenticationMiddleware, idParamValidation, validateRequest, controller.deleteProduct);

export default routes;
