/**
 * Company-related API routes
 */

import { FastifyInstance } from 'fastify';
import { PrismaClient } from '@prisma/client';
import { ApiError } from '../utils/errors.js';
import type { CreateCompanyRequest, UpdateCompanyRequest } from '../types/index.js';

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '';
}

export async function registerCompanyRoutes(
  fastify: FastifyInstance,
  prisma: PrismaClient
): Promise<void> {
  fastify.get<{ Querystring: { skip?: string; take?: string } }>(
    '/api/companies',
    async (request, reply) => {
      const skip = request.query.skip ? parseInt(request.query.skip, 10) : 0;
      const take = request.query.take ? parseInt(request.query.take, 10) : 50;

      const [companies, total] = await Promise.all([
        prisma.company.findMany({
          include: { _count: { select: { leads: true, contacts: true, opportunities: true } } },
          skip,
          take,
          orderBy: { createdAt: 'desc' },
        }),
        prisma.company.count(),
      ]);

      return reply.send({
        success: true,
        data: { items: companies, total, skip, take },
        timestamp: new Date().toISOString(),
      });
    }
  );

  fastify.post<{ Body: CreateCompanyRequest }>('/api/companies', async (request, reply) => {
    const body = request.body as CreateCompanyRequest;

    if (!isNonEmptyString(body.name)) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'name is required');
    }

    if (body.size !== undefined && (!Number.isInteger(body.size) || body.size < 0)) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'size must be a positive integer');
    }

    const company = await prisma.company.create({
      data: {
        name: body.name.trim(),
        industry: body.industry?.trim(),
        website: body.website?.trim(),
        size: body.size,
      },
    });

    return reply.status(201).send({
      success: true,
      data: company,
      timestamp: new Date().toISOString(),
    });
  });

  fastify.get<{ Params: { id: string } }>('/api/companies/:id', async (request, reply) => {
    const company = await prisma.company.findUnique({
      where: { id: request.params.id },
      include: {
        leads: true,
        contacts: true,
        opportunities: {
          include: { stage: true },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!company) {
      throw new ApiError(404, 'COMPANY_NOT_FOUND', `Company with ID ${request.params.id} not found`);
    }

    return reply.send({
      success: true,
      data: company,
      timestamp: new Date().toISOString(),
    });
  });

  fastify.patch<{ Params: { id: string }; Body: UpdateCompanyRequest }>(
    '/api/companies/:id',
    async (request, reply) => {
      const existing = await prisma.company.findUnique({
        where: { id: request.params.id },
      });

      if (!existing) {
        throw new ApiError(404, 'COMPANY_NOT_FOUND', `Company with ID ${request.params.id} not found`);
      }

      const body = request.body as UpdateCompanyRequest;
      const updateData: Record<string, unknown> = {};

      if (body.name !== undefined) {
        if (!isNonEmptyString(body.name)) {
          throw new ApiError(400, 'VALIDATION_ERROR', 'name must be a non-empty string');
        }
        updateData.name = body.name.trim();
      }

      if (body.industry !== undefined) updateData.industry = body.industry?.trim();
      if (body.website !== undefined) updateData.website = body.website?.trim();

      if (body.size !== undefined) {
        if (!Number.isInteger(body.size) || body.size < 0) {
          throw new ApiError(400, 'VALIDATION_ERROR', 'size must be a positive integer');
        }
        updateData.size = body.size;
      }

      const updated = await prisma.company.update({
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

  fastify.delete<{ Params: { id: string } }>('/api/companies/:id', async (request, reply) => {
    const existing = await prisma.company.findUnique({
      where: { id: request.params.id },
      include: { _count: { select: { leads: true, contacts: true, opportunities: true } } },
    });

    if (!existing) {
      throw new ApiError(404, 'COMPANY_NOT_FOUND', `Company with ID ${request.params.id} not found`);
    }

    const linkedRecords = existing._count.leads + existing._count.contacts + existing._count.opportunities;
    if (linkedRecords > 0) {
      throw new ApiError(
        409,
        'COMPANY_HAS_RELATIONS',
        'Cannot delete company with related leads, contacts, or opportunities'
      );
    }

    await prisma.company.delete({ where: { id: request.params.id } });

    return reply.send({
      success: true,
      data: null,
      timestamp: new Date().toISOString(),
    });
  });
}
