import { Request, Response } from 'express';
import db from '../database';

class HealthController {
  async check(req: Request, res: Response): Promise<void> {
    try {
      const dbHealthy = await this.checkDatabase();
      const status = dbHealthy ? 'healthy' : 'unhealthy';
      const statusCode = dbHealthy ? 200 : 503;

      res.status(statusCode).json({
        status: status,
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.DB_ENV || 'development',
        database: dbHealthy ? 'connected' : 'disconnected',
      });
    } catch (error) {
      res.status(503).json({
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        error: (error as Error).message,
      });
    }
  }

  private async checkDatabase(): Promise<boolean> {
    try {
      const connection = await db.connect();
      await connection.query('SELECT 1');
      connection.release();
      return true;
    } catch (error) {
      return false;
    }
  }
}

export default HealthController;
