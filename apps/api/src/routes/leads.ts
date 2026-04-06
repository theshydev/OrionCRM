/**
 * Lead-related API routes
 */

import { FastifyInstance } from 'fastify';
import { PrismaClient } from '@prisma/client';
import { validateCreateLead } from '../utils/validation.js';
import { ApiError } from '../utils/errors.js';
import type { CreateLeadRequest, UpdateLeadRequest } from '../types/index.js';

export async function registerLeadRoutes(fastify: FastifyInstance, prisma: PrismaClient): Promise<void> {
  /**
   * GET /api/leads - List all leads
   */
  fastify.get<{ Querystring: { skip?: string; take?: string } }>(
    '/api/leads',
    async (request, reply) => {
      const skip = request.query.skip ? parseInt(request.query.skip, 10) : 0;
      const take = request.query.take ? parseInt(request.query.take, 10) : 50;

      try {
        const [leads, total] = await Promise.all([
          prisma.lead.findMany({
            include: { company: true },
            skip,
            take,
            orderBy: { createdAt: 'desc' },
          }),
          prisma.lead.count(),
        ]);

        return reply.send({
          success: true,
          data: {
            items: leads,
            total,
            skip,
            take,
          },
          timestamp: new Date().toISOString(),
        });
      } catch (error) {
        request.log.error(error, 'Failed to fetch leads');
        throw new ApiError(
          500,
          'FETCH_LEADS_ERROR',
          'Failed to fetch leads from database'
        );
      }
    }
  );

  /**
   * POST /api/leads - Create a new lead
   */
  fastify.post<{ Body: CreateLeadRequest }>(
    '/api/leads',
    async (request, reply) => {
      try {
        validateCreateLead(request.body);

        const body = request.body as CreateLeadRequest;

        // Check if email already exists
        const existingLead = await prisma.lead.findUnique({
          where: { email: body.email },
        });

        if (existingLead) {
          throw new ApiError(
            409,
            'EMAIL_ALREADY_EXISTS',
            `A lead with email ${body.email} already exists`
          );
        }

        const lead = await prisma.lead.create({
          data: {
            firstName: body.firstName.trim(),
            lastName: body.lastName.trim(),
            email: body.email.toLowerCase(),
            phone: body.phone?.trim(),
            source: body.source?.trim(),
            companyId: body.companyId,
          },
          include: { company: true },
        });

        return reply.status(201).send({
          success: true,
          data: lead,
          timestamp: new Date().toISOString(),
        });
      } catch (error) {
        throw error;
      }
    }
  );

  /**
   * GET /api/leads/:id - Get a specific lead
   */
  fastify.get<{ Params: { id: string } }>(
    '/api/leads/:id',
    async (request, reply) => {
      try {
        const lead = await prisma.lead.findUnique({
          where: { id: request.params.id },
          include: { company: true },
        });

        if (!lead) {
          throw new ApiError(
            404,
            'LEAD_NOT_FOUND',
            `Lead with ID ${request.params.id} not found`
          );
        }

        return reply.send({
          success: true,
          data: lead,
          timestamp: new Date().toISOString(),
        });
      } catch (error) {
        throw error;
      }
    }
  );

  /**
   * PATCH /api/leads/:id - Update a lead
   */
  fastify.patch<{ Params: { id: string }; Body: UpdateLeadRequest }>(
    '/api/leads/:id',
    async (request, reply) => {
      try {
        const lead = await prisma.lead.findUnique({
          where: { id: request.params.id },
        });

        if (!lead) {
          throw new ApiError(
            404,
            'LEAD_NOT_FOUND',
            `Lead with ID ${request.params.id} not found`
          );
        }

        const body = request.body as UpdateLeadRequest;
        const updateData: Record<string, unknown> = {};

        if (body.firstName) updateData.firstName = body.firstName.trim();
        if (body.lastName) updateData.lastName = body.lastName.trim();
        if (body.email) {
          if (body.email !== lead.email) {
            const existingLead = await prisma.lead.findUnique({
              where: { email: body.email },
            });
            if (existingLead) {
              throw new ApiError(409, 'EMAIL_ALREADY_EXISTS', 'Email already in use');
            }
          }
          updateData.email = body.email.toLowerCase();
        }
        if (body.phone) updateData.phone = body.phone.trim();
        if (body.status) updateData.status = body.status;
        if (body.source) updateData.source = body.source.trim();
        if (body.companyId !== undefined) updateData.companyId = body.companyId;

        const updatedLead = await prisma.lead.update({
          where: { id: request.params.id },
          data: updateData,
          include: { company: true },
        });

        return reply.send({
          success: true,
          data: updatedLead,
          timestamp: new Date().toISOString(),
        });
      } catch (error) {
        throw error;
      }
    }
  );

  /**
   * DELETE /api/leads/:id - Delete a lead
   */
  fastify.delete<{ Params: { id: string } }>(
    '/api/leads/:id',
    async (request, reply) => {
      try {
        const lead = await prisma.lead.findUnique({
          where: { id: request.params.id },
        });

        if (!lead) {
          throw new ApiError(
            404,
            'LEAD_NOT_FOUND',
            `Lead with ID ${request.params.id} not found`
          );
        }

        await prisma.lead.delete({
          where: { id: request.params.id },
        });

        return reply.send({
          success: true,
          data: null,
          timestamp: new Date().toISOString(),
        });
      } catch (error) {
        throw error;
      }
    }
  );
}
