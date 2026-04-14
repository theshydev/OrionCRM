/**
 * API Response types with consistent error handling
 */

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
  timestamp: string;
}

export interface PaginationParams {
  skip?: number;
  take?: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  skip: number;
  take: number;
}

/**
 * Lead-related types
 */
export interface CreateLeadRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  companyId?: string;
  source?: string;
}

export interface UpdateLeadRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  companyId?: string;
  status?: string;
  source?: string;
}

/**
 * Contact-related types
 */
export interface CreateContactRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  companyId?: string;
  title?: string;
}

export interface UpdateContactRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  companyId?: string;
  title?: string;
}

/**
 * Company-related types
 */
export interface CreateCompanyRequest {
  name: string;
  industry?: string;
  website?: string;
  size?: number;
}

export interface UpdateCompanyRequest {
  name?: string;
  industry?: string;
  website?: string;
  size?: number;
}

/**
 * Opportunity-related types
 */
export interface CreateOpportunityRequest {
  title: string;
  companyId?: string;
  contactId?: string;
  value: number;
  probability?: number;
  stageId: string;
  expectedCloseDate?: string;
}

export interface UpdateOpportunityRequest {
  title?: string;
  value?: number;
  probability?: number;
  stageId?: string;
  expectedCloseDate?: string;
  closedAt?: string;
}

export type AskOrionScope = 'global' | 'leads' | 'opportunities' | 'pipeline';

export interface AskOrionRequest {
  question: string;
  scope?: AskOrionScope;
}
