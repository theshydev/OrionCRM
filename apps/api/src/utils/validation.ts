/**
 * Input validation utilities
 * Validates request data to prevent invalid database operations
 */

export class ValidationError extends Error {
  constructor(public field: string, public constraint: string) {
    super(`Validation failed for field "${field}": ${constraint}`);
    this.name = 'ValidationError';
  }
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validateCreateLead(data: unknown): void {
  if (!data || typeof data !== 'object') {
    throw new ValidationError('body', 'Must be an object');
  }

  const body = data as Record<string, unknown>;

  if (!body.firstName || typeof body.firstName !== 'string' || body.firstName.trim() === '') {
    throw new ValidationError('firstName', 'Required and must be a non-empty string');
  }

  if (!body.lastName || typeof body.lastName !== 'string' || body.lastName.trim() === '') {
    throw new ValidationError('lastName', 'Required and must be a non-empty string');
  }

  if (!body.email || typeof body.email !== 'string' || !validateEmail(body.email as string)) {
    throw new ValidationError('email', 'Required and must be a valid email address');
  }

  if (body.phone && typeof body.phone !== 'string') {
    throw new ValidationError('phone', 'Must be a string');
  }

  if (body.companyId && typeof body.companyId !== 'string') {
    throw new ValidationError('companyId', 'Must be a string');
  }
}

export function validateCreateContact(data: unknown): void {
  if (!data || typeof data !== 'object') {
    throw new ValidationError('body', 'Must be an object');
  }

  const body = data as Record<string, unknown>;

  if (!body.firstName || typeof body.firstName !== 'string' || body.firstName.trim() === '') {
    throw new ValidationError('firstName', 'Required and must be a non-empty string');
  }

  if (!body.lastName || typeof body.lastName !== 'string' || body.lastName.trim() === '') {
    throw new ValidationError('lastName', 'Required and must be a non-empty string');
  }

  if (!body.email || typeof body.email !== 'string' || !validateEmail(body.email as string)) {
    throw new ValidationError('email', 'Required and must be a valid email address');
  }

  if (body.phone && typeof body.phone !== 'string') {
    throw new ValidationError('phone', 'Must be a string');
  }
}

export function validateCreateCompany(data: unknown): void {
  if (!data || typeof data !== 'object') {
    throw new ValidationError('body', 'Must be an object');
  }

  const body = data as Record<string, unknown>;

  if (!body.name || typeof body.name !== 'string' || body.name.trim() === '') {
    throw new ValidationError('name', 'Required and must be a non-empty string');
  }

  if (body.size && typeof body.size !== 'number') {
    throw new ValidationError('size', 'Must be a number');
  }
}

export function validateCreateOpportunity(data: unknown): void {
  if (!data || typeof data !== 'object') {
    throw new ValidationError('body', 'Must be an object');
  }

  const body = data as Record<string, unknown>;

  if (!body.title || typeof body.title !== 'string' || body.title.trim() === '') {
    throw new ValidationError('title', 'Required and must be a non-empty string');
  }

  if (!body.value || typeof body.value !== 'number' || body.value < 0) {
    throw new ValidationError('value', 'Required and must be a positive number');
  }

  if (!body.stageId || typeof body.stageId !== 'string') {
    throw new ValidationError('stageId', 'Required and must be a string');
  }

  if (body.probability && (typeof body.probability !== 'number' || body.probability < 0 || body.probability > 100)) {
    throw new ValidationError('probability', 'Must be a number between 0 and 100');
  }
}
