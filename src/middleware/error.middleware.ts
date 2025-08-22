import { Request, Response, NextFunction } from 'express';
import { Prisma } from '@prisma/client';
import logger from '../utils/logger';

// Type guard para errores de Prisma
function isPrismaError(err: unknown): err is { code: string } {
  return typeof err === 'object' && err !== null && 'code' in err;
}

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  logger.error(`Error: ${err instanceof Error ? err.message : err}`, {
    stack: err instanceof Error ? err.stack : undefined
  });

  if (isPrismaError(err)) {
    switch (err.code) {
      case 'P2002':
        return res.status(409).json({
          error: 'Conflict',
          message: 'Un registro con esos datos ya existe'
        });
      case 'P2025':
        return res.status(404).json({
          error: 'Not Found',
          message: 'Registro no encontrado'
        });
    }
  }

  // Error genérico
  res.status(500).json({
    error: 'Internal Server Error',
    message:
      process.env.NODE_ENV === 'development' && err instanceof Error
        ? err.message
        : undefined
  });
};

export const notFoundHandler = (req: Request, res: Response) => {
  logger.warn(`Not found: ${req.method} ${req.originalUrl}`);
  res.status(404).json({ error: 'Resource not found' });
};
