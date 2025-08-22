import app from './app';
import { PrismaClient } from '@prisma/client';
import logger from './utils/logger';

const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

async function main() {
  try {
    // Verificar conexión a la base de datos
    await prisma.$connect();
    logger.info('Conexión a la base de datos establecida');
    
    // Iniciar servidor
    const server = app.listen(PORT, () => {
      logger.info(`Customer Service running on port ${PORT}`);
      logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
    
    // Manejo de señales de terminación
    process.on('SIGTERM', async () => {
      logger.info('SIGTERM signal received: closing HTTP server');
      server.close(async () => {
        await prisma.$disconnect();
        logger.info('HTTP server closed and database disconnected');
      });
    });
    
  } catch (error) {
    logger.error('Error al iniciar el servicio:', error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

main();
