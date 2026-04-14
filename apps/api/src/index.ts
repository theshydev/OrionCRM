/**
 * Orion CRM API Server
 * 
 * This is the main server entry point with proper error handling,
 * validation, and structured logging.
 */

import Fastify from 'fastify';
import cors from '@fastify/cors';
import { PrismaClient } from '@prisma/client';
import 'dotenv/config';
import { config, validateConfig } from './config/index.js';
import { loggerConfig } from './config/logger.js';
import { errorHandler } from './utils/errors.js';
import { registerHealthRoutes } from './routes/health.js';
import { registerLeadRoutes } from './routes/leads.js';
import { registerContactRoutes } from './routes/contacts.js';
import { registerCompanyRoutes } from './routes/companies.js';
import { registerOpportunityRoutes } from './routes/opportunities.js';
import { registerPipelineStageRoutes } from './routes/pipelineStages.js';
import { registerAskOrionRoutes } from './routes/askOrion.js';

/**
 * Initialize and start the server
 */
async function main(): Promise<void> {
  // Validate configuration before starting
  try {
    validateConfig();
  } catch (error) {
    console.error('Configuration validation failed:', error instanceof Error ? error.message : error);
    process.exit(1);
  }

  // Create Prisma client
  const prisma = new PrismaClient();

  // Create Fastify instance with logging
  const fastify = Fastify({
    logger: loggerConfig,
  });

  try {
    // Register global error handler
    fastify.setErrorHandler(errorHandler);

    // Register CORS plugin
    await fastify.register(cors, {
      origin: config.CORS_ORIGIN,
      credentials: true,
    });

    // Register routes
    await registerHealthRoutes(fastify, prisma);
    await registerLeadRoutes(fastify, prisma);
    await registerContactRoutes(fastify, prisma);
    await registerCompanyRoutes(fastify, prisma);
    await registerOpportunityRoutes(fastify, prisma);
    await registerPipelineStageRoutes(fastify, prisma);
    await registerAskOrionRoutes(fastify, prisma);

    // Additional routes can be registered here in the future

    // Handle graceful shutdown
    process.on('SIGTERM', async () => {
      fastify.log.info('SIGTERM signal received: closing HTTP server');
      await fastify.close();
      await prisma.$disconnect();
      process.exit(0);
    });

    process.on('SIGINT', async () => {
      fastify.log.info('SIGINT signal received: closing HTTP server');
      await fastify.close();
      await prisma.$disconnect();
      process.exit(0);
    });

    // Start server
    await fastify.listen({ port: config.PORT, host: config.HOST });

    fastify.log.info(
      `Server running on http://${config.HOST}:${config.PORT} in ${config.NODE_ENV} mode`
    );
  } catch (error) {
    fastify.log.error(error, 'Failed to start server');
    await prisma.$disconnect();
    process.exit(1);
  }
}

// Start the application
main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
