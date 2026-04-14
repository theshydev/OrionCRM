/**
 * Ask Orion AI assistant routes
 */

import { FastifyInstance } from 'fastify';
import { PrismaClient } from '@prisma/client';
import { config } from '../config/index.js';
import { ApiError } from '../utils/errors.js';
import type { AskOrionRequest } from '../types/index.js';

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
  promptFeedback?: {
    blockReason?: string;
  };
  error?: {
    message?: string;
  };
}

function buildSystemPrompt(): string {
  return [
    'You are Orion, an AI assistant for a B2B CRM platform.',
    'Be concise, practical, and action-oriented.',
    'Use only the provided CRM context.',
    'If context is missing, state assumptions clearly.',
    'Output sections: Summary, Insights, Recommended Actions.',
  ].join(' ');
}

async function buildCrmContext(
  prisma: PrismaClient,
  scope: AskOrionRequest['scope']
): Promise<string> {
  const [leadCount, contactCount, companyCount, opportunityCount, openOpportunityCount] = await Promise.all([
    prisma.lead.count(),
    prisma.contact.count(),
    prisma.company.count(),
    prisma.opportunity.count(),
    prisma.opportunity.count({ where: { closedAt: null } }),
  ]);

  const stages = await prisma.pipelineStage.findMany({
    orderBy: { order: 'asc' },
    include: {
      _count: {
        select: { opportunities: true },
      },
    },
  });

  const topLeads = scope === 'opportunities'
    ? []
    : await prisma.lead.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: {
          firstName: true,
          lastName: true,
          email: true,
          status: true,
          source: true,
          createdAt: true,
        },
      });

  const topOpportunities = scope === 'leads'
    ? []
    : await prisma.opportunity.findMany({
        take: 5,
        orderBy: [{ updatedAt: 'desc' }],
        include: {
          stage: { select: { name: true } },
          company: { select: { name: true } },
          contact: { select: { firstName: true, lastName: true } },
        },
      });

  const stageSummary = stages
    .map((stage) => `${stage.order}. ${stage.name} (${stage._count.opportunities} opportunities)`)
    .join('\n');

  const leadSummary = topLeads
    .map(
      (lead) =>
        `${lead.firstName} ${lead.lastName} | ${lead.email} | status=${lead.status} | source=${lead.source ?? 'n/a'} | created=${lead.createdAt.toISOString()}`
    )
    .join('\n');

  const opportunitySummary = topOpportunities
    .map(
      (opportunity) =>
        `${opportunity.title} | value=${opportunity.value} | prob=${opportunity.probability}% | stage=${opportunity.stage.name} | company=${opportunity.company?.name ?? 'n/a'} | contact=${opportunity.contact ? `${opportunity.contact.firstName} ${opportunity.contact.lastName}` : 'n/a'}`
    )
    .join('\n');

  return [
    `Snapshot generated at: ${new Date().toISOString()}`,
    `Scope: ${scope}`,
    `Counts: leads=${leadCount}, contacts=${contactCount}, companies=${companyCount}, opportunities=${opportunityCount}, openOpportunities=${openOpportunityCount}`,
    'Pipeline stages:',
    stageSummary || 'No pipeline stages configured.',
    'Recent leads:',
    leadSummary || 'No leads found.',
    'Recent opportunities:',
    opportunitySummary || 'No opportunities found.',
  ].join('\n\n');
}

async function generateGeminiAnswer(prompt: string): Promise<string> {
  if (!config.GEMINI_API_KEY) {
    throw new ApiError(503, 'GEMINI_NOT_CONFIGURED', 'GEMINI_API_KEY is missing in API environment');
  }

  const model = config.GEMINI_MODEL;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(config.GEMINI_API_KEY)}`;

  const maxAttempts = 3;
  let lastErrorMessage = 'Gemini request failed';

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.4,
          topP: 0.95,
          maxOutputTokens: 900,
        },
      }),
    });

    const body = (await response.json()) as GeminiResponse;

    if (body.promptFeedback?.blockReason) {
      throw new ApiError(400, 'GEMINI_BLOCKED', `Gemini blocked the request: ${body.promptFeedback.blockReason}`);
    }

    if (response.ok) {
      const text = body.candidates?.[0]?.content?.parts?.map((part) => part.text ?? '').join('\n').trim();
      if (!text) {
        throw new ApiError(502, 'GEMINI_EMPTY_RESPONSE', 'Gemini returned an empty response');
      }
      return text;
    }

    const errorMessage = body.error?.message ?? 'Gemini request failed';
    lastErrorMessage = errorMessage;

    const isRetriable =
      response.status === 429 ||
      response.status === 503 ||
      /high demand|overloaded|try again later/i.test(errorMessage);

    if (isRetriable && attempt < maxAttempts) {
      const waitMs = 400 * attempt;
      await new Promise((resolve) => setTimeout(resolve, waitMs));
      continue;
    }

    break;
  }

  throw new ApiError(502, 'GEMINI_UPSTREAM_ERROR', lastErrorMessage);
}

export async function registerAskOrionRoutes(
  fastify: FastifyInstance,
  prisma: PrismaClient
): Promise<void> {
  fastify.post<{ Body: AskOrionRequest }>('/api/ask-orion', async (request, reply) => {
    const body = request.body as AskOrionRequest;

    if (!body || typeof body !== 'object') {
      throw new ApiError(400, 'VALIDATION_ERROR', 'Request body must be an object');
    }

    const question = body.question?.trim();
    if (!question) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'question is required');
    }

    if (question.length > 2000) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'question is too long (max 2000 chars)');
    }

    const scope = body.scope ?? 'global';
    const crmContext = await buildCrmContext(prisma, scope);

    const fullPrompt = [
      buildSystemPrompt(),
      'User question:',
      question,
      'CRM context:',
      crmContext,
    ].join('\n\n');

    const answer = await generateGeminiAnswer(fullPrompt);

    return reply.send({
      success: true,
      data: {
        question,
        answer,
        scope,
      },
      timestamp: new Date().toISOString(),
    });
  });
}
