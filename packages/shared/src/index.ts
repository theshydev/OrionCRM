// Shared types for Orion CRM

export interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  companyId?: string;
  status: LeadStatus;
  source?: string;
  createdAt: Date;
  updatedAt: Date;
}

export enum LeadStatus {
  NEW = 'NEW',
  CONTACTED = 'CONTACTED',
  QUALIFIED = 'QUALIFIED',
  CONVERTED = 'CONVERTED',
  LOST = 'LOST'
}

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  companyId?: string;
  title?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Company {
  id: string;
  name: string;
  industry?: string;
  website?: string;
  size?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Opportunity {
  id: string;
  title: string;
  companyId?: string;
  contactId?: string;
  value: number;
  probability: number;
  stageId: string;
  expectedCloseDate?: Date;
  closedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface PipelineStage {
  id: string;
  name: string;
  order: number;
  probability: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Interaction {
  id: string;
  type: InteractionType;
  subject: string;
  notes?: string;
  leadId?: string;
  contactId?: string;
  opportunityId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export enum InteractionType {
  EMAIL = 'EMAIL',
  CALL = 'CALL',
  MEETING = 'MEETING',
  NOTE = 'NOTE',
  TASK = 'TASK'
}

export interface AutomationRule {
  id: string;
  name: string;
  description?: string;
  trigger: string;
  conditions: Record<string, any>;
  actions: Record<string, any>;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}
