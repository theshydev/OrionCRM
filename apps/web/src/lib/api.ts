export interface ApiErrorPayload {
  code: string;
  message: string;
}

interface ApiEnvelope<T> {
  success: boolean;
  data?: T;
  error?: ApiErrorPayload;
}

export interface CompanyRef {
  id: string;
  name: string;
}

export interface CompanyRecord extends CompanyRef {
  industry?: string | null;
  website?: string | null;
  size?: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface LeadRecord {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  source?: string | null;
  status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'CONVERTED' | 'LOST';
  company?: CompanyRef | null;
  createdAt: string;
}

export interface ContactRef {
  id: string;
  firstName: string;
  lastName: string;
}

export interface ContactRecord extends ContactRef {
  email: string;
  phone?: string | null;
  company?: CompanyRef | null;
  title?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface StageRef {
  id: string;
  name: string;
  order: number;
  probability: number;
}

export interface OpportunityRecord {
  id: string;
  title: string;
  value: number;
  probability: number;
  stageId: string;
  expectedCloseDate?: string | null;
  closedAt?: string | null;
  company?: CompanyRef | null;
  contact?: ContactRef | null;
  stage: StageRef;
  createdAt: string;
  updatedAt: string;
}

export interface PipelineStageRecord {
  id: string;
  name: string;
  order: number;
  probability: number;
  _count?: {
    opportunities: number;
  };
}

export interface PaginatedData<T> {
  items: T[];
  total: number;
  skip: number;
  take: number;
}

export interface CreateLeadInput {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  source?: string;
  companyId?: string;
}

export interface CreateOpportunityInput {
  title: string;
  value: number;
  stageId: string;
  probability?: number;
  companyId?: string;
  contactId?: string;
  expectedCloseDate?: string;
}

export interface UpdateOpportunityInput {
  title?: string;
  value?: number;
  probability?: number;
  stageId?: string;
  expectedCloseDate?: string | null;
  closedAt?: string | null;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.trim() || '';

async function fetchApi<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
      cache: 'no-store',
    });
  } catch {
    throw new Error('Failed to reach API. Check API_URL/NEXT_PUBLIC_API_URL configuration.');
  }

  let payload: ApiEnvelope<T>;
  try {
    payload = (await response.json()) as ApiEnvelope<T>;
  } catch {
    throw new Error(`Invalid API response from ${path}`);
  }

  if (!response.ok || !payload.success || payload.data === undefined) {
    throw new Error(payload.error?.message ?? `Request failed for ${path}`);
  }

  return payload.data;
}

export async function getLeads(skip = 0, take = 100): Promise<PaginatedData<LeadRecord>> {
  return fetchApi<PaginatedData<LeadRecord>>(`/api/leads?skip=${skip}&take=${take}`);
}

export async function getOpportunities(skip = 0, take = 100): Promise<PaginatedData<OpportunityRecord>> {
  return fetchApi<PaginatedData<OpportunityRecord>>(`/api/opportunities?skip=${skip}&take=${take}`);
}

export async function getPipelineStages(): Promise<PipelineStageRecord[]> {
  return fetchApi<PipelineStageRecord[]>('/api/pipeline-stages');
}

export async function getCompanies(skip = 0, take = 100): Promise<PaginatedData<CompanyRecord>> {
  return fetchApi<PaginatedData<CompanyRecord>>(`/api/companies?skip=${skip}&take=${take}`);
}

export async function getContacts(skip = 0, take = 100): Promise<PaginatedData<ContactRecord>> {
  return fetchApi<PaginatedData<ContactRecord>>(`/api/contacts?skip=${skip}&take=${take}`);
}

export async function createLead(input: CreateLeadInput): Promise<LeadRecord> {
  return fetchApi<LeadRecord>('/api/leads', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function deleteLead(id: string): Promise<null> {
  return fetchApi<null>(`/api/leads/${id}`, {
    method: 'DELETE',
  });
}

export async function deleteContact(id: string): Promise<null> {
  return fetchApi<null>(`/api/contacts/${id}`, {
    method: 'DELETE',
  });
}

export async function createOpportunity(input: CreateOpportunityInput): Promise<OpportunityRecord> {
  return fetchApi<OpportunityRecord>('/api/opportunities', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function deleteOpportunity(id: string): Promise<null> {
  return fetchApi<null>(`/api/opportunities/${id}`, {
    method: 'DELETE',
  });
}

export async function updateOpportunity(
  id: string,
  input: UpdateOpportunityInput
): Promise<OpportunityRecord> {
  return fetchApi<OpportunityRecord>(`/api/opportunities/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}
