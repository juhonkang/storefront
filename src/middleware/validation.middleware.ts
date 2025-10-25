import { Request, Response, NextFunction } from 'express';
import { validationResult, body, param } from 'express-validator';

export const validateRequest = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: 'error',
      statusCode: 400,
      message: 'Validation failed',
      errors: errors.array(),
    });
  }
  next();
};

// User validation rules
export const userValidationRules = {
  create: [
    body('email').isEmail().withMessage('Valid email is required'),
    body('user_name')
      .isLength({ min: 3, max: 50 })
      .withMessage('Username must be between 3 and 50 characters'),
    body('first_name')
      .notEmpty()
      .withMessage('First name is required')
      .isLength({ max: 50 })
      .withMessage('First name must not exceed 50 characters'),
    body('last_name')
      .notEmpty()
      .withMessage('Last name is required')
      .isLength({ max: 50 })
      .withMessage('Last name must not exceed 50 characters'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
  ],
  authenticate: [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
};

// Product validation rules
export const productValidationRules = {
  create: [
    body('name')
      .notEmpty()
      .withMessage('Product name is required')
      .isLength({ max: 50 })
      .withMessage('Product name must not exceed 50 characters'),
    body('price')
      .isFloat({ min: 0 })
      .withMessage('Price must be a positive number'),
    body('category')
      .notEmpty()
      .withMessage('Category is required')
      .isLength({ max: 50 })
      .withMessage('Category must not exceed 50 characters'),
  ],
};

// Order validation rules
export const orderValidationRules = {
  create: [
    body('product_id').isInt({ min: 1 }).withMessage('Valid product ID is required'),
    body('user_id').isInt({ min: 1 }).withMessage('Valid user ID is required'),
    body('quantity')
      .isInt({ min: 1 })
      .withMessage('Quantity must be at least 1'),
    body('status')
      .isIn(['active', 'complete'])
      .withMessage('Status must be either active or complete'),
  ],
  update: [
    param('id').isInt({ min: 1 }).withMessage('Valid order ID is required'),
    body('status')
      .isIn(['active', 'complete'])
      .withMessage('Status must be either active or complete'),
  ],
};

// ID parameter validation
export const idParamValidation = [
  param('id').isInt({ min: 1 }).withMessage('Valid ID is required'),
];
