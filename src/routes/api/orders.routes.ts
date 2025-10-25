import { Router } from 'express';
import * as controller from '../../controllers/orders.controller';
import authenticationMiddleware from '../../middleware/authenticate.middleware';
import {
  orderValidationRules,
  validateRequest,
  idParamValidation,
} from '../../middleware/validation.middleware';
import { createLimiter } from '../../middleware/rateLimiter.middleware';

const routes = Router();

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Order management endpoints
 */

/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Get all orders
 *     description: Retrieve a list of all orders (requires authentication)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of orders
 *       401:
 *         description: Unauthorized
 *   post:
 *     summary: Create a new order
 *     description: Place a new order (requires authentication)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Order'
 *     responses:
 *       201:
 *         description: Order created successfully
 *       400:
 *         description: Validation error
 */
routes
  .route('/')
  .get(authenticationMiddleware, controller.getOrders)
  .post(authenticationMiddleware, createLimiter, orderValidationRules.create, validateRequest, controller.create);

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Get order by ID
 *     description: Retrieve a specific order by ID (requires authentication)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Order ID
 *     responses:
 *       200:
 *         description: Order details
 *       404:
 *         description: Order not found
 *   patch:
 *     summary: Update order status
 *     description: Update order information (requires authentication)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [active, complete]
 *     responses:
 *       200:
 *         description: Order updated successfully
 *   delete:
 *     summary: Delete order
 *     description: Cancel/delete an order (requires authentication)
 *     tags: [Orders]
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
 *         description: Order deleted successfully
 */
routes
  .route('/:id')
  .get(authenticationMiddleware, idParamValidation, validateRequest, controller.getOrder)
  .patch(authenticationMiddleware, orderValidationRules.update, validateRequest, controller.update)
  .delete(authenticationMiddleware, idParamValidation, validateRequest, controller.deleteOrder);

export default routes;
