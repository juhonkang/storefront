import { Request, Response, NextFunction } from 'express';
import ErrorInterface from '../interfaces/error.interface';

class ErrorHandler {
  static handle(
    err: ErrorInterface,
    req: Request,
    res: Response,
    next: NextFunction,
  ): void {
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';

    console.error(`[Error] ${status} - ${message}`, {
      path: req.path,
      method: req.method,
      timestamp: new Date().toISOString(),
    });

    res.status(status).json({
      status: 'error',
      statusCode: status,
      message: message,
      path: req.path,
      timestamp: new Date().toISOString(),
    });
  }

  static notFound(req: Request, res: Response, next: NextFunction): void {
    const error: ErrorInterface = new Error(
      `Route ${req.originalUrl} not found`,
    ) as ErrorInterface;
    error.status = 404;
    next(error);
  }
}

export default ErrorHandler;
