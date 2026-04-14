/**
 * Contact-related API routes
 */

import { FastifyInstance } from 'fastify';
import { PrismaClient } from '@prisma/client';
import { ApiError } from '../utils/errors.js';
import { validateEmail } from '../utils/validation.js';
import type { CreateContactRequest, UpdateContactRequest } from '../types/index.js';

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '';
}

export async function registerContactRoutes(
  fastify: FastifyInstance,
  prisma: PrismaClient
): Promise<void> {
  fastify.get<{ Querystring: { skip?: string; take?: string } }>(
    '/api/contacts',
    async (request, reply) => {
      const skip = request.query.skip ? parseInt(request.query.skip, 10) : 0;
      const take = request.query.take ? parseInt(request.query.take, 10) : 50;

      const [contacts, total] = await Promise.all([
        prisma.contact.findMany({
          include: { company: true },
          skip,
          take,
          orderBy: { createdAt: 'desc' },
        }),
        prisma.contact.count(),
      ]);

      return reply.send({
        success: true,
        data: { items: contacts, total, skip, take },
        timestamp: new Date().toISOString(),
      });
    }
  );

  fastify.post<{ Body: CreateContactRequest }>('/api/contacts', async (request, reply) => {
    const body = request.body as CreateContactRequest;

    if (!isNonEmptyString(body.firstName)) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'firstName is required');
    }

    if (!isNonEmptyString(body.lastName)) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'lastName is required');
    }

    if (!isNonEmptyString(body.email) || !validateEmail(body.email)) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'A valid email is required');
    }

    const existingContact = await prisma.contact.findUnique({
      where: { email: body.email.toLowerCase() },
    });

    if (existingContact) {
      throw new ApiError(409, 'EMAIL_ALREADY_EXISTS', `A contact with email ${body.email} already exists`);
    }

    const contact = await prisma.contact.create({
      data: {
        firstName: body.firstName.trim(),
        lastName: body.lastName.trim(),
        email: body.email.toLowerCase(),
        phone: body.phone?.trim(),
        title: body.title?.trim(),
        companyId: body.companyId,
      },
      include: { company: true },
    });

    return reply.status(201).send({
      success: true,
      data: contact,
      timestamp: new Date().toISOString(),
    });
  });

  fastify.get<{ Params: { id: string } }>('/api/contacts/:id', async (request, reply) => {
    const contact = await prisma.contact.findUnique({
      where: { id: request.params.id },
      include: { company: true },
    });

    if (!contact) {
      throw new ApiError(404, 'CONTACT_NOT_FOUND', `Contact with ID ${request.params.id} not found`);
    }

    return reply.send({
      success: true,
      data: contact,
      timestamp: new Date().toISOString(),
    });
  });

  fastify.patch<{ Params: { id: string }; Body: UpdateContactRequest }>(
    '/api/contacts/:id',
    async (request, reply) => {
      const existing = await prisma.contact.findUnique({
        where: { id: request.params.id },
      });

      if (!existing) {
        throw new ApiError(404, 'CONTACT_NOT_FOUND', `Contact with ID ${request.params.id} not found`);
      }

      const body = request.body as UpdateContactRequest;
      const updateData: Record<string, unknown> = {};

      if (body.firstName !== undefined) {
        if (!isNonEmptyString(body.firstName)) {
          throw new ApiError(400, 'VALIDATION_ERROR', 'firstName must be a non-empty string');
        }
        updateData.firstName = body.firstName.trim();
      }

      if (body.lastName !== undefined) {
        if (!isNonEmptyString(body.lastName)) {
          throw new ApiError(400, 'VALIDATION_ERROR', 'lastName must be a non-empty string');
        }
        updateData.lastName = body.lastName.trim();
      }

      if (body.email !== undefined) {
        if (!isNonEmptyString(body.email) || !validateEmail(body.email)) {
          throw new ApiError(400, 'VALIDATION_ERROR', 'email must be a valid email address');
        }

        if (body.email.toLowerCase() !== existing.email) {
          const emailTaken = await prisma.contact.findUnique({
            where: { email: body.email.toLowerCase() },
          });

          if (emailTaken) {
            throw new ApiError(409, 'EMAIL_ALREADY_EXISTS', 'Email already in use');
          }
        }

        updateData.email = body.email.toLowerCase();
      }

      if (body.phone !== undefined) updateData.phone = body.phone?.trim();
      if (body.title !== undefined) updateData.title = body.title?.trim();
      if (body.companyId !== undefined) updateData.companyId = body.companyId;

      const updated = await prisma.contact.update({
        where: { id: request.params.id },
        data: updateData,
        include: { company: true },
      });

      return reply.send({
        success: true,
        data: updated,
        timestamp: new Date().toISOString(),
      });
    }
  );

  fastify.delete<{ Params: { id: string } }>('/api/contacts/:id', async (request, reply) => {
    const existing = await prisma.contact.findUnique({ where: { id: request.params.id } });

    if (!existing) {
      throw new ApiError(404, 'CONTACT_NOT_FOUND', `Contact with ID ${request.params.id} not found`);
    }

    await prisma.contact.delete({ where: { id: request.params.id } });

    return reply.send({
      success: true,
      data: null,
      timestamp: new Date().toISOString(),
    });
  });
}
