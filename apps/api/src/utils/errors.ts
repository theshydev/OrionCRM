/**
 * Error handling middleware
 * Standardizes error responses across the API
 */

import { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { ValidationError } from '../utils/validation.js';

export interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
  timestamp: string;
}

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    public code: string,
    message: string,
    public details?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export function buildErrorResponse(error: unknown): ErrorResponse {
  const timestamp = new Date().toISOString();

  if (error instanceof ValidationError) {
    return {
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: error.message,
        details: { field: error.field, constraint: error.constraint },
      },
      timestamp,
    };
  }

  if (error instanceof ApiError) {
    return {
      success: false,
      error: {
        code: error.code,
        message: error.message,
        details: error.details,
      },
      timestamp,
    };
  }

  if (error instanceof Error) {
    return {
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'An unexpected error occurred',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      timestamp,
    };
  }

  return {
    success: false,
    error: {
      code: 'UNKNOWN_ERROR',
      message: 'An unexpected error occurred',
    },
    timestamp,
  };
}

export async function errorHandler(
  error: FastifyError | Error,
  _request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const errorResponse = buildErrorResponse(error);

  let statusCode = 500;

  if (error instanceof ApiError) {
    statusCode = error.statusCode;
  } else if (error instanceof ValidationError) {
    statusCode = 400;
  } else if ('statusCode' in error && typeof error.statusCode === 'number') {
    statusCode = error.statusCode;
  }

  reply.status(statusCode).send(errorResponse);
}
