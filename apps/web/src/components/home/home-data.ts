import { Bot, Target, Workflow } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface FeatureCard {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

export interface DashboardModule {
  title: string;
  details: string[];
  href: string;
}

export const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_065045_c44942da-53c6-4804-b734-f9e07fc22e08.mp4';

export const brandLogos = ['Vortex', 'Nimbus', 'Prysma', 'Cirrus', 'Kynder', 'Halcyn'];

export const featureCards: FeatureCard[] = [
  {
    title: 'AI Lead Scoring',
    description:
      'Scores every lead in real time from engagement, social intent, and firmographic signals.',
    href: '/leads',
    icon: Target,
  },
  {
    title: 'Ask Orion Intelligence',
    description:
      'Conversational analysis for priorities, risks, forecasts, and follow-up strategy.',
    href: '/opportunities',
    icon: Bot,
  },
  {
    title: 'Automation Engine',
    description:
      'Run smart follow-ups, decay prevention, and trigger-based workflow execution by default.',
    href: '/settings',
    icon: Workflow,
  },
];

export const dashboardModules: DashboardModule[] = [
  {
    title: 'Leads & Contacts',
    details: ['AI score badges', 'Next-action guidance', 'Capture activity insights'],
    href: '/leads',
  },
  {
    title: 'Pipeline View',
    details: ['Stage-based boards', 'Win probability tracking', 'Predicted upsell tags'],
    href: '/pipeline',
  },
  {
    title: 'Opportunity Detail',
    details: ['Confidence score panel', 'Interaction timeline', 'Strategy tips and blockers'],
    href: '/opportunities',
  },
  {
    title: 'Automation Settings',
    details: ['Lead ingestion rules', 'Scoring logic toggles', 'Outbound sequence controls'],
    href: '/settings',
  },
];
