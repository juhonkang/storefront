import { Router } from 'express';
import userRouter from './api/users.routes';
import productsRouter from './api/products.routes';
import ordersRouter from './api/orders.routes';
import healthRouter from './api/health.routes';
const routes = Router();

// Health check endpoint
routes.use('/health', healthRouter);

// Original routes (preserved)
routes.use('/users', userRouter);
routes.use('/products', productsRouter);
routes.use('/orders', ordersRouter);

export default routes;
