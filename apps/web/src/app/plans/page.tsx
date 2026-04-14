'use client';

import Link from 'next/link';

interface PlanCard {
  name: string;
  status: string;
  description: string;
  features: string[];
  cta: string;
}

const plans: PlanCard[] = [
  {
    name: 'Free Tier',
    status: 'Available now',
    description: 'Best for college demo and pilot submissions.',
    features: [
      'Core CRM modules (Leads, Opportunities, Pipeline, Analytics)',
      'Ask Orion with Gemini integration',
      'Live KPI charts and demo-safe methodology notes',
    ],
    cta: 'Active',
  },
  {
    name: 'Pro',
    status: 'Planned tier',
    description: 'For growing teams needing expanded usage and governance.',
    features: [
      'Higher usage limits and priority support',
      'Advanced automation templates',
      'Role-based controls and richer audit trails',
    ],
    cta: 'Coming soon',
  },
  {
    name: 'Max',
    status: 'Roadmap tier',
    description: 'For enterprise rollouts and procurement-grade controls.',
    features: [
      'Custom integrations and managed onboarding',
      'Dedicated success and SLA options',
      'Deployment customization for larger institutions',
    ],
    cta: 'Roadmap',
  },
];

export default function PlansPage(): React.ReactElement {
  return (
    <div className="workspace-shell min-h-screen bg-transparent px-4 pb-24 pt-6 text-[#cdd6f4] sm:px-6 lg:px-8 md:pb-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 rounded-xl border border-[#45475a] bg-[#1e1e2e] p-5">
          <p className="text-xs uppercase tracking-[0.16em] text-[#a6adc8]">Plans</p>
          <h1 className="mt-2 text-2xl font-semibold text-[#cdd6f4] sm:text-4xl">Orion Plans</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[#a6adc8] sm:text-base">
            Current college demo runs free-first. Paid tiers are product roadmap options for future rollout.
          </p>
          <p className="mt-3 text-xs text-[#9399b2]">Free Tier is active for this demo.</p>
        </header>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-[#cdd6f4]">{plan.name}</h2>
              </div>
              <p className="inline-flex rounded-full border border-[#45475a] bg-[#313244] px-2.5 py-1 text-xs font-medium text-[#bac2de]">
                {plan.status}
              </p>
              <p className="mt-2 text-sm leading-6 text-[#a6adc8]">{plan.description}</p>

              <ul className="mt-4 space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="text-sm text-[#bac2de]">
                    • {feature}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="mt-5 w-full rounded-lg border border-[#45475a] bg-[#313244] py-2 text-sm font-semibold text-[#bac2de] hover:bg-[#45475a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
              >
                {plan.cta}
              </button>
            </article>
          ))}
        </section>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className="rounded-lg border border-[#45475a] bg-[#313244] px-4 py-2 text-sm font-medium text-[#cdd6f4] hover:bg-[#45475a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
          >
            Back to Dashboard
          </Link>
          <Link
            href="/settings"
            className="rounded-lg border border-[#45475a] bg-[#313244] px-4 py-2 text-sm font-medium text-[#bac2de] hover:bg-[#45475a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
          >
            Open Settings
          </Link>
        </div>
      </div>
    </div>
  );
}






