/**
 * Health check and system routes
 */

import { FastifyInstance } from 'fastify';
import { PrismaClient } from '@prisma/client';

export async function registerHealthRoutes(
  fastify: FastifyInstance,
  prisma: PrismaClient
): Promise<void> {
  /**
   * GET /health - Health check endpoint
   */
  fastify.get('/health', async (request, reply) => {
    try {
      // Verify database connectivity
      await prisma.$queryRaw`SELECT 1`;

      return reply.send({
        success: true,
        data: {
          status: 'healthy',
          service: 'Orion CRM API',
          timestamp: new Date().toISOString(),
        },
      });
    } catch (error) {
      request.log.error(error, 'Health check failed');
      return reply.status(503).send({
        success: false,
        error: {
          code: 'HEALTH_CHECK_FAILED',
          message: 'Database connection failed',
        },
        timestamp: new Date().toISOString(),
      });
    }
  });

  /**
   * GET /api/status - API status endpoint
   */
  fastify.get('/api/status', async (request, reply) => {
    return reply.send({
      success: true,
      data: {
        status: 'operational',
        version: '1.0.0',
        timestamp: new Date().toISOString(),
      },
    });
  });
}
