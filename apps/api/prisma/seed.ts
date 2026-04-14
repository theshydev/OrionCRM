/// <reference types="node" />

import { LeadStatus, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface StageSeed {
  name: string;
  order: number;
  probability: number;
}

interface CompanySeed {
  name: string;
  industry: string;
  website: string;
  size: number;
}

interface ContactSeed {
  firstName: string;
  lastName: string;
  email: string;
  title: string;
  companyName: string;
}

interface LeadSeed {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  source: string;
  status: LeadStatus;
  companyName: string;
}

interface OpportunitySeed {
  title: string;
  companyName: string;
  contactEmail: string;
  value: number;
  probability: number;
  stageOrder: number;
  createdAt?: string;
  expectedCloseDate?: string;
  closedAt?: string;
}

const stageSeeds: StageSeed[] = [
  { name: 'Lead In', order: 1, probability: 10 },
  { name: 'Qualified', order: 2, probability: 35 },
  { name: 'Proposal', order: 3, probability: 60 },
  { name: 'Negotiation', order: 4, probability: 80 },
  { name: 'Closed Won', order: 5, probability: 100 },
];

const companySeeds: CompanySeed[] = [
  {
    name: 'Nyaya Systems Private Limited',
    industry: 'Legal Technology',
    website: 'https://nyaya-systems.example',
    size: 420,
  },
  {
    name: 'Vidhi Insight Analytics',
    industry: 'Public Sector Analytics',
    website: 'https://vidhi-insight.example',
    size: 180,
  },
  {
    name: 'Sarthi Governance Cloud',
    industry: 'Cloud Infrastructure',
    website: 'https://sarthi-cloud.example',
    size: 150,
  },
  {
    name: 'Bharat Civic Digital Services',
    industry: 'GovTech Services',
    website: 'https://bharat-civic.example',
    size: 110,
  },
];

const contactSeeds: ContactSeed[] = [
  {
    firstName: 'Aarav',
    lastName: 'Iyer',
    email: 'aarav.iyer@nyaya-systems.example',
    title: 'Chief Technology Officer',
    companyName: 'Nyaya Systems Private Limited',
  },
  {
    firstName: 'Ishita',
    lastName: 'Sharma',
    email: 'ishita.sharma@vidhi-insight.example',
    title: 'Director of Strategy',
    companyName: 'Vidhi Insight Analytics',
  },
  {
    firstName: 'Raghav',
    lastName: 'Menon',
    email: 'raghav.menon@sarthi-cloud.example',
    title: 'Head of Platform Engineering',
    companyName: 'Sarthi Governance Cloud',
  },
  {
    firstName: 'Priyanshi',
    lastName: 'Rao',
    email: 'priyanshi.rao@bharat-civic.example',
    title: 'Operations Director',
    companyName: 'Bharat Civic Digital Services',
  },
];

const leadSeeds: LeadSeed[] = [
  {
    firstName: 'Ananya',
    lastName: 'Verma',
    email: 'ananya.verma@nyaya-systems.example',
    phone: '+91-98765-1001',
    source: 'Judicial Webinar',
    status: LeadStatus.QUALIFIED,
    companyName: 'Nyaya Systems Private Limited',
  },
  {
    firstName: 'Devansh',
    lastName: 'Kapoor',
    email: 'devansh.kapoor@vidhi-insight.example',
    phone: '+91-98765-1002',
    source: 'LinkedIn India Outreach',
    status: LeadStatus.CONTACTED,
    companyName: 'Vidhi Insight Analytics',
  },
  {
    firstName: 'Meera',
    lastName: 'Kulkarni',
    email: 'meera.kulkarni@bharat-civic.example',
    phone: '+91-98765-1003',
    source: 'Email Campaign India',
    status: LeadStatus.NEW,
    companyName: 'Bharat Civic Digital Services',
  },
  {
    firstName: 'Siddharth',
    lastName: 'Nair',
    email: 'siddharth.nair@sarthi-cloud.example',
    phone: '+91-98765-1004',
    source: 'Partner Referral',
    status: LeadStatus.CONVERTED,
    companyName: 'Sarthi Governance Cloud',
  },
  {
    firstName: 'Kavya',
    lastName: 'Bhat',
    email: 'kavya.bhat@nyaya-systems.example',
    phone: '+91-98765-1101',
    source: 'Inbound Demo Request',
    status: LeadStatus.QUALIFIED,
    companyName: 'Nyaya Systems Private Limited',
  },
  {
    firstName: 'Rohan',
    lastName: 'Mehta',
    email: 'rohan.mehta@vidhi-insight.example',
    phone: '+91-98765-1102',
    source: 'LinkedIn Outreach',
    status: LeadStatus.CONTACTED,
    companyName: 'Vidhi Insight Analytics',
  },
];

const opportunitySeeds: OpportunitySeed[] = [
  {
    title: 'eCourt Workflow Modernization - Maharashtra',
    companyName: 'Nyaya Systems Private Limited',
    contactEmail: 'aarav.iyer@nyaya-systems.example',
    value: 14500000,
    probability: 92,
    stageOrder: 4,
    expectedCloseDate: '2026-07-30T00:00:00.000Z',
  },
  {
    title: 'District Court Analytics Rollout - Karnataka',
    companyName: 'Vidhi Insight Analytics',
    contactEmail: 'ishita.sharma@vidhi-insight.example',
    value: 8900000,
    probability: 64,
    stageOrder: 3,
    expectedCloseDate: '2026-08-12T00:00:00.000Z',
  },
  {
    title: 'High Court Data Security Upgrade - Delhi',
    companyName: 'Sarthi Governance Cloud',
    contactEmail: 'raghav.menon@sarthi-cloud.example',
    value: 12050000,
    probability: 78,
    stageOrder: 2,
    expectedCloseDate: '2026-06-28T00:00:00.000Z',
  },
  {
    title: 'Civil Court Citizen Portal Pilot - Gujarat',
    companyName: 'Bharat Civic Digital Services',
    contactEmail: 'priyanshi.rao@bharat-civic.example',
    value: 4500000,
    probability: 38,
    stageOrder: 1,
    expectedCloseDate: '2026-09-10T00:00:00.000Z',
  },
  {
    title: 'Nyaya Systems State Deployment - Closed',
    companyName: 'Nyaya Systems Private Limited',
    contactEmail: 'aarav.iyer@nyaya-systems.example',
    value: 24000000,
    probability: 100,
    stageOrder: 5,
    closedAt: '2026-04-05T00:00:00.000Z',
  },
];

async function ensureStage(seed: StageSeed): Promise<string> {
  const stage = await prisma.pipelineStage.upsert({
    where: { order: seed.order },
    create: seed,
    update: {
      name: seed.name,
      probability: seed.probability,
    },
  });

  return stage.id;
}

async function ensureCompany(seed: CompanySeed): Promise<string> {
  const existing = await prisma.company.findFirst({ where: { name: seed.name } });

  if (existing) {
    const updated = await prisma.company.update({
      where: { id: existing.id },
      data: {
        industry: seed.industry,
        website: seed.website,
        size: seed.size,
      },
    });

    return updated.id;
  }

  const created = await prisma.company.create({
    data: seed,
  });

  return created.id;
}

async function ensureContact(seed: ContactSeed, companyId: string): Promise<string> {
  const contact = await prisma.contact.upsert({
    where: { email: seed.email.toLowerCase() },
    create: {
      firstName: seed.firstName,
      lastName: seed.lastName,
      email: seed.email.toLowerCase(),
      title: seed.title,
      companyId,
    },
    update: {
      firstName: seed.firstName,
      lastName: seed.lastName,
      title: seed.title,
      companyId,
    },
  });

  return contact.id;
}

async function ensureLead(seed: LeadSeed, companyId: string): Promise<void> {
  await prisma.lead.upsert({
    where: { email: seed.email.toLowerCase() },
    create: {
      firstName: seed.firstName,
      lastName: seed.lastName,
      email: seed.email.toLowerCase(),
      phone: seed.phone,
      source: seed.source,
      status: seed.status,
      companyId,
    },
    update: {
      firstName: seed.firstName,
      lastName: seed.lastName,
      phone: seed.phone,
      source: seed.source,
      status: seed.status,
      companyId,
    },
  });
}

async function ensureOpportunity(
  seed: OpportunitySeed,
  companyId: string,
  contactId: string,
  stageId: string
): Promise<void> {
  const existing = await prisma.opportunity.findFirst({
    where: {
      title: seed.title,
      companyId,
    },
  });

  const data: {
    title: string;
    companyId: string;
    contactId: string;
    value: number;
    probability: number;
    stageId: string;
    expectedCloseDate: Date | null;
    closedAt: Date | null;
    createdAt?: Date;
  } = {
    title: seed.title,
    companyId,
    contactId,
    value: seed.value,
    probability: seed.probability,
    stageId,
    expectedCloseDate: seed.expectedCloseDate ? new Date(seed.expectedCloseDate) : null,
    closedAt: seed.closedAt ? new Date(seed.closedAt) : null,
  };

  if (seed.createdAt) {
    data.createdAt = new Date(seed.createdAt);
  } else if (seed.closedAt) {
    const inferredCreatedAt = new Date(seed.closedAt);
    inferredCreatedAt.setDate(inferredCreatedAt.getDate() - 45);
    data.createdAt = inferredCreatedAt;
  }

  if (existing) {
    await prisma.opportunity.update({
      where: { id: existing.id },
      data,
    });
    return;
  }

  await prisma.opportunity.create({ data });
}

async function repairInvalidClosedOpportunityDates(): Promise<void> {
  const closed = await prisma.opportunity.findMany({
    where: {
      closedAt: {
        not: null,
      },
    },
    select: {
      id: true,
      createdAt: true,
      closedAt: true,
    },
  });

  for (const opportunity of closed) {
    if (!opportunity.closedAt) {
      continue;
    }

    if (opportunity.closedAt >= opportunity.createdAt) {
      continue;
    }

    const inferredCreatedAt = new Date(opportunity.closedAt);
    inferredCreatedAt.setDate(inferredCreatedAt.getDate() - 45);

    await prisma.opportunity.update({
      where: { id: opportunity.id },
      data: {
        createdAt: inferredCreatedAt,
      },
    });
  }
}

async function main(): Promise<void> {
  const stageIdByOrder = new Map<number, string>();
  for (const stage of stageSeeds) {
    const stageId = await ensureStage(stage);
    stageIdByOrder.set(stage.order, stageId);
  }

  const companyIdByName = new Map<string, string>();
  for (const company of companySeeds) {
    const companyId = await ensureCompany(company);
    companyIdByName.set(company.name, companyId);
  }

  const contactIdByEmail = new Map<string, string>();
  for (const contact of contactSeeds) {
    const companyId = companyIdByName.get(contact.companyName);
    if (!companyId) {
      throw new Error(`Company not found for contact seed: ${contact.companyName}`);
    }

    const contactId = await ensureContact(contact, companyId);
    contactIdByEmail.set(contact.email.toLowerCase(), contactId);
  }

  for (const lead of leadSeeds) {
    const companyId = companyIdByName.get(lead.companyName);
    if (!companyId) {
      throw new Error(`Company not found for lead seed: ${lead.companyName}`);
    }
    await ensureLead(lead, companyId);
  }

  for (const opportunity of opportunitySeeds) {
    const companyId = companyIdByName.get(opportunity.companyName);
    if (!companyId) {
      throw new Error(`Company not found for opportunity seed: ${opportunity.companyName}`);
    }

    const contactId = contactIdByEmail.get(opportunity.contactEmail.toLowerCase());
    if (!contactId) {
      throw new Error(`Contact not found for opportunity seed: ${opportunity.contactEmail}`);
    }

    const stageId = stageIdByOrder.get(opportunity.stageOrder);
    if (!stageId) {
      throw new Error(`Stage not found for opportunity seed order: ${opportunity.stageOrder}`);
    }

    await ensureOpportunity(opportunity, companyId, contactId, stageId);
  }

  await repairInvalidClosedOpportunityDates();

  const [leadCount, contactCount, companyCount, opportunityCount, stageCount] = await Promise.all([
    prisma.lead.count(),
    prisma.contact.count(),
    prisma.company.count(),
    prisma.opportunity.count(),
    prisma.pipelineStage.count(),
  ]);

  console.log('Seed completed successfully');
  console.log(`Companies: ${companyCount}`);
  console.log(`Contacts: ${contactCount}`);
  console.log(`Leads: ${leadCount}`);
  console.log(`Opportunities: ${opportunityCount}`);
  console.log(`Pipeline Stages: ${stageCount}`);
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
