import { Request, Response, Router } from 'express';
import * as controller from '../../controllers/users.controller';
import authenticationMiddleware from '../../middleware/authenticate.middleware';
import {
  userValidationRules,
  validateRequest,
  idParamValidation,
} from '../../middleware/validation.middleware';
import { authLimiter, createLimiter } from '../../middleware/rateLimiter.middleware';

const routes = Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management endpoints
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     description: Retrieve a list of all users (requires authentication)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users
 *       401:
 *         description: Unauthorized
 *   post:
 *     summary: Create a new user
 *     description: Register a new user account
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Validation error
 */
routes
  .route('/')
  .get(authenticationMiddleware, controller.getUsers)
  .post(createLimiter, userValidationRules.create, validateRequest, controller.create);

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get user by ID
 *     description: Retrieve a specific user by ID (requires authentication)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: User ID
 *     responses:
 *       200:
 *         description: User details
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 *   patch:
 *     summary: Update user
 *     description: Update user information (requires authentication)
 *     tags: [Users]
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
 *         description: User updated successfully
 *   delete:
 *     summary: Delete user
 *     description: Delete a user account (requires authentication)
 *     tags: [Users]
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
 *         description: User deleted successfully
 */
routes
  .route('/:id')
  .get(authenticationMiddleware, idParamValidation, validateRequest, controller.findUser)
  .patch(authenticationMiddleware, idParamValidation, validateRequest, controller.update)
  .delete(authenticationMiddleware, idParamValidation, validateRequest, controller.deleteUser);

/**
 * @swagger
 * /api/users/authenticate:
 *   post:
 *     summary: User login
 *     description: Authenticate user and receive JWT token
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Authentication successful
 *       401:
 *         description: Invalid credentials
 */
routes.route('/authenticate').post(authLimiter, userValidationRules.authenticate, validateRequest, controller.authenticate);

export default routes;
