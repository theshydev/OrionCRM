/**
 * Pipeline stage-related API routes
 */

import { FastifyInstance } from 'fastify';
import { PrismaClient } from '@prisma/client';
import { ApiError } from '../utils/errors.js';

interface PipelineStageRequest {
  name: string;
  order: number;
  probability?: number;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '';
}

function validateProbability(probability: unknown): boolean {
  return typeof probability === 'number' && probability >= 0 && probability <= 100;
}

export async function registerPipelineStageRoutes(
  fastify: FastifyInstance,
  prisma: PrismaClient
): Promise<void> {
  fastify.get('/api/pipeline-stages', async (_request, reply) => {
    const stages = await prisma.pipelineStage.findMany({
      orderBy: { order: 'asc' },
      include: { _count: { select: { opportunities: true } } },
    });

    return reply.send({
      success: true,
      data: stages,
      timestamp: new Date().toISOString(),
    });
  });

  fastify.post<{ Body: PipelineStageRequest }>('/api/pipeline-stages', async (request, reply) => {
    const body = request.body as PipelineStageRequest;

    if (!isNonEmptyString(body.name)) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'name is required');
    }

    if (!Number.isInteger(body.order) || body.order < 0) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'order must be a positive integer');
    }

    if (body.probability !== undefined && !validateProbability(body.probability)) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'probability must be between 0 and 100');
    }

    const existingOrder = await prisma.pipelineStage.findUnique({
      where: { order: body.order },
    });

    if (existingOrder) {
      throw new ApiError(409, 'ORDER_ALREADY_EXISTS', `A stage with order ${body.order} already exists`);
    }

    const stage = await prisma.pipelineStage.create({
      data: {
        name: body.name.trim(),
        order: body.order,
        probability: body.probability ?? 0,
      },
    });

    return reply.status(201).send({
      success: true,
      data: stage,
      timestamp: new Date().toISOString(),
    });
  });

  fastify.patch<{ Params: { id: string }; Body: Partial<PipelineStageRequest> }>(
    '/api/pipeline-stages/:id',
    async (request, reply) => {
      const existing = await prisma.pipelineStage.findUnique({ where: { id: request.params.id } });

      if (!existing) {
        throw new ApiError(404, 'PIPELINE_STAGE_NOT_FOUND', `Stage with ID ${request.params.id} not found`);
      }

      const body = request.body as Partial<PipelineStageRequest>;
      const updateData: Record<string, unknown> = {};

      if (body.name !== undefined) {
        if (!isNonEmptyString(body.name)) {
          throw new ApiError(400, 'VALIDATION_ERROR', 'name must be a non-empty string');
        }
        updateData.name = body.name.trim();
      }

      if (body.order !== undefined) {
        if (!Number.isInteger(body.order) || body.order < 0) {
          throw new ApiError(400, 'VALIDATION_ERROR', 'order must be a positive integer');
        }

        if (body.order !== existing.order) {
          const duplicateOrder = await prisma.pipelineStage.findUnique({ where: { order: body.order } });
          if (duplicateOrder) {
            throw new ApiError(409, 'ORDER_ALREADY_EXISTS', 'order value is already in use');
          }
        }

        updateData.order = body.order;
      }

      if (body.probability !== undefined) {
        if (!validateProbability(body.probability)) {
          throw new ApiError(400, 'VALIDATION_ERROR', 'probability must be between 0 and 100');
        }
        updateData.probability = body.probability;
      }

      const updated = await prisma.pipelineStage.update({
        where: { id: request.params.id },
        data: updateData,
      });

      return reply.send({
        success: true,
        data: updated,
        timestamp: new Date().toISOString(),
      });
    }
  );

  fastify.delete<{ Params: { id: string } }>('/api/pipeline-stages/:id', async (request, reply) => {
    const existing = await prisma.pipelineStage.findUnique({
      where: { id: request.params.id },
      include: { _count: { select: { opportunities: true } } },
    });

    if (!existing) {
      throw new ApiError(404, 'PIPELINE_STAGE_NOT_FOUND', `Stage with ID ${request.params.id} not found`);
    }

    if (existing._count.opportunities > 0) {
      throw new ApiError(409, 'PIPELINE_STAGE_IN_USE', 'Cannot delete stage that has opportunities');
    }

    await prisma.pipelineStage.delete({ where: { id: request.params.id } });

    return reply.send({
      success: true,
      data: null,
      timestamp: new Date().toISOString(),
    });
  });

  fastify.post('/api/pipeline-stages/bootstrap-defaults', async (_request, reply) => {
    const defaults = [
      { name: 'Prospecting', order: 1, probability: 10 },
      { name: 'Qualified', order: 2, probability: 30 },
      { name: 'Proposal', order: 3, probability: 60 },
      { name: 'Negotiation', order: 4, probability: 80 },
      { name: 'Closed Won', order: 5, probability: 100 },
    ];

    const existingCount = await prisma.pipelineStage.count();
    if (existingCount > 0) {
      throw new ApiError(409, 'PIPELINE_ALREADY_INITIALIZED', 'Pipeline stages already exist');
    }

    await prisma.pipelineStage.createMany({
      data: defaults,
    });

    const created = await prisma.pipelineStage.findMany({
      orderBy: { order: 'asc' },
    });

    return reply.status(201).send({
      success: true,
      data: created,
      timestamp: new Date().toISOString(),
    });
  });
}
