/**
 * Opportunity-related API routes
 */

import { FastifyInstance } from 'fastify';
import { PrismaClient } from '@prisma/client';
import { ApiError } from '../utils/errors.js';
import type { CreateOpportunityRequest, UpdateOpportunityRequest } from '../types/index.js';

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '';
}

function isNonNegativeNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function isProbability(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100;
}

export async function registerOpportunityRoutes(
  fastify: FastifyInstance,
  prisma: PrismaClient
): Promise<void> {
  fastify.get<{ Querystring: { skip?: string; take?: string; stageId?: string } }>(
    '/api/opportunities',
    async (request, reply) => {
      const skip = request.query.skip ? parseInt(request.query.skip, 10) : 0;
      const take = request.query.take ? parseInt(request.query.take, 10) : 50;

      const where = request.query.stageId ? { stageId: request.query.stageId } : undefined;

      const [opportunities, total] = await Promise.all([
        prisma.opportunity.findMany({
          where,
          include: {
            company: true,
            contact: true,
            stage: true,
          },
          skip,
          take,
          orderBy: { createdAt: 'desc' },
        }),
        prisma.opportunity.count({ where }),
      ]);

      return reply.send({
        success: true,
        data: { items: opportunities, total, skip, take },
        timestamp: new Date().toISOString(),
      });
    }
  );

  fastify.post<{ Body: CreateOpportunityRequest }>(
    '/api/opportunities',
    async (request, reply) => {
      const body = request.body as CreateOpportunityRequest;

      if (!isNonEmptyString(body.title)) {
        throw new ApiError(400, 'VALIDATION_ERROR', 'title is required');
      }

      if (!isNonNegativeNumber(body.value)) {
        throw new ApiError(400, 'VALIDATION_ERROR', 'value must be a non-negative number');
      }

      if (!isNonEmptyString(body.stageId)) {
        throw new ApiError(400, 'VALIDATION_ERROR', 'stageId is required');
      }

      if (body.probability !== undefined && !isProbability(body.probability)) {
        throw new ApiError(400, 'VALIDATION_ERROR', 'probability must be between 0 and 100');
      }

      const stage = await prisma.pipelineStage.findUnique({ where: { id: body.stageId } });
      if (!stage) {
        throw new ApiError(404, 'PIPELINE_STAGE_NOT_FOUND', `Stage with ID ${body.stageId} not found`);
      }

      const opportunity = await prisma.opportunity.create({
        data: {
          title: body.title.trim(),
          value: body.value,
          probability: body.probability ?? stage.probability,
          companyId: body.companyId,
          contactId: body.contactId,
          stageId: body.stageId,
          expectedCloseDate: body.expectedCloseDate ? new Date(body.expectedCloseDate) : undefined,
        },
        include: {
          company: true,
          contact: true,
          stage: true,
        },
      });

      return reply.status(201).send({
        success: true,
        data: opportunity,
        timestamp: new Date().toISOString(),
      });
    }
  );

  fastify.get<{ Params: { id: string } }>('/api/opportunities/:id', async (request, reply) => {
    const opportunity = await prisma.opportunity.findUnique({
      where: { id: request.params.id },
      include: {
        company: true,
        contact: true,
        stage: true,
      },
    });

    if (!opportunity) {
      throw new ApiError(
        404,
        'OPPORTUNITY_NOT_FOUND',
        `Opportunity with ID ${request.params.id} not found`
      );
    }

    return reply.send({
      success: true,
      data: opportunity,
      timestamp: new Date().toISOString(),
    });
  });

  fastify.patch<{ Params: { id: string }; Body: UpdateOpportunityRequest }>(
    '/api/opportunities/:id',
    async (request, reply) => {
      const existing = await prisma.opportunity.findUnique({ where: { id: request.params.id } });

      if (!existing) {
        throw new ApiError(
          404,
          'OPPORTUNITY_NOT_FOUND',
          `Opportunity with ID ${request.params.id} not found`
        );
      }

      const body = request.body as UpdateOpportunityRequest;
      const updateData: Record<string, unknown> = {};

      if (body.title !== undefined) {
        if (!isNonEmptyString(body.title)) {
          throw new ApiError(400, 'VALIDATION_ERROR', 'title must be a non-empty string');
        }
        updateData.title = body.title.trim();
      }

      if (body.value !== undefined) {
        if (!isNonNegativeNumber(body.value)) {
          throw new ApiError(400, 'VALIDATION_ERROR', 'value must be a non-negative number');
        }
        updateData.value = body.value;
      }

      if (body.probability !== undefined) {
        if (!isProbability(body.probability)) {
          throw new ApiError(400, 'VALIDATION_ERROR', 'probability must be between 0 and 100');
        }
        updateData.probability = body.probability;
      }

      if (body.stageId !== undefined) {
        const stage = await prisma.pipelineStage.findUnique({ where: { id: body.stageId } });
        if (!stage) {
          throw new ApiError(404, 'PIPELINE_STAGE_NOT_FOUND', `Stage with ID ${body.stageId} not found`);
        }
        updateData.stageId = body.stageId;
      }

      if (body.expectedCloseDate !== undefined) {
        updateData.expectedCloseDate = body.expectedCloseDate ? new Date(body.expectedCloseDate) : null;
      }

      if (body.closedAt !== undefined) {
        updateData.closedAt = body.closedAt ? new Date(body.closedAt) : null;
      }

      const updated = await prisma.opportunity.update({
        where: { id: request.params.id },
        data: updateData,
        include: {
          company: true,
          contact: true,
          stage: true,
        },
      });

      return reply.send({
        success: true,
        data: updated,
        timestamp: new Date().toISOString(),
      });
    }
  );

  fastify.delete<{ Params: { id: string } }>('/api/opportunities/:id', async (request, reply) => {
    const existing = await prisma.opportunity.findUnique({ where: { id: request.params.id } });

    if (!existing) {
      throw new ApiError(
        404,
        'OPPORTUNITY_NOT_FOUND',
        `Opportunity with ID ${request.params.id} not found`
      );
    }

    await prisma.opportunity.delete({ where: { id: request.params.id } });

    return reply.send({
      success: true,
      data: null,
      timestamp: new Date().toISOString(),
    });
  });
}
