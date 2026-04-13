'use client';

import Link from 'next/link';
import { ArrowRight, BarChart3, CalendarDays, LineChart, Target, TrendingUp } from 'lucide-react';
import { emitDemoAction } from '@/lib/demo-actions';

const kpis = [
  { label: 'Lead-to-Qualified', value: '38%', trend: '+4.2% vs last month' },
  { label: 'Qualified-to-Opportunity', value: '24%', trend: '+2.1% vs last month' },
  { label: 'Average Sales Cycle', value: '41 days', trend: '-3 days vs last month' },
  { label: 'AI Forecast Accuracy', value: '89%', trend: '+5.0% vs last month' },
];

const channelRows = [
  { channel: 'Inbound Forms', leads: 62, conversion: '34%', quality: 'High' },
  { channel: 'LinkedIn Outreach', leads: 48, conversion: '29%', quality: 'High' },
  { channel: 'Email Campaigns', leads: 31, conversion: '17%', quality: 'Medium' },
  { channel: 'Partner Referrals', leads: 19, conversion: '41%', quality: 'High' },
];

export default function AnalyticsPage(): React.ReactElement {
  return (
    <div className="min-h-screen bg-[#020d24] px-4 pb-24 pt-6 text-[#d5e2ff] sm:px-6 lg:px-8 md:pb-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[#13203d] pb-5">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#7f90b3]">Analytics</p>
            <h1 className="mt-2 text-3xl font-semibold text-white sm:text-5xl">Revenue Analytics</h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-[#9fb2d8] sm:text-lg sm:leading-8">
              Track conversion performance, AI forecasting reliability, and channel efficiency across your CRM.
            </p>
          </div>
          <button
            type="button"
            onClick={() => emitDemoAction('Analytics range switched to last 30 days (demo mode).')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#2a4578] bg-[#152d56] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1a396b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"
          >
            <CalendarDays className="h-4 w-4" />
            Last 30 days
          </button>
        </header>

        <section className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {kpis.map((kpi) => (
            <article key={kpi.label} className="rounded-xl border border-[#17305a] bg-[#07193a] p-5">
              <p className="text-xs uppercase tracking-[0.14em] text-[#86a0ce]">{kpi.label}</p>
              <p className="mt-3 text-4xl font-semibold text-white">{kpi.value}</p>
              <p className="mt-2 text-sm text-[#89ecda]">{kpi.trend}</p>
            </article>
          ))}
        </section>

        <section className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <article className="rounded-xl border border-[#17305a] bg-[#081c3f] p-6">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#11254b] text-[#b084ff]">
              <LineChart className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-semibold text-white">Pipeline Momentum</h2>
            <p className="mt-2 text-sm leading-7 text-[#9fb2d8]">
              Opportunity velocity improved after AI-driven prioritization. Mid-funnel movement is strongest in the enterprise segment.
            </p>
            <div className="mt-5 h-28 rounded-lg border border-[#1f3565] bg-[#061734] p-4">
              <div className="flex h-full items-end gap-2">
                {[34, 42, 48, 55, 53, 61, 68, 72].map((bar, idx) => (
                  <div key={idx} className="flex-1 rounded-sm bg-gradient-to-t from-[#7b58d4] to-[#b084ff]" style={{ height: `${bar}%` }} />
                ))}
              </div>
            </div>
          </article>

          <article className="rounded-xl border border-[#17305a] bg-[#081c3f] p-6">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#11254b] text-[#89ecda]">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-semibold text-white">AI Signal Quality</h2>
            <p className="mt-2 text-sm leading-7 text-[#9fb2d8]">
              Lead scoring confidence is stable, and recommendation precision remains high across recent pipeline updates.
            </p>
            <div className="mt-5 space-y-3">
              <div className="rounded-lg border border-[#1f3565] bg-[#061734] p-3">
                <p className="text-xs uppercase tracking-[0.14em] text-[#8da2cb]">Precision</p>
                <p className="mt-1 text-2xl font-semibold text-white">91%</p>
              </div>
              <div className="rounded-lg border border-[#1f3565] bg-[#061734] p-3">
                <p className="text-xs uppercase tracking-[0.14em] text-[#8da2cb]">Recall</p>
                <p className="mt-1 text-2xl font-semibold text-white">87%</p>
              </div>
            </div>
          </article>
        </section>

        <section className="rounded-xl border border-[#17305a] bg-[#081c3f] p-6">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-white">Channel Performance</h2>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#c6d5f3] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"
            >
              Back to Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="overflow-x-auto rounded-lg border border-[#1f3565]">
            <div className="grid min-w-[540px] grid-cols-4 border-b border-[#1f3565] bg-[#061734] px-4 py-3 text-xs uppercase tracking-[0.14em] text-[#8da2cb]">
              <span>Channel</span>
              <span>Leads</span>
              <span>Conversion</span>
              <span>Quality</span>
            </div>
            {channelRows.map((row) => (
              <div key={row.channel} className="grid min-w-[540px] grid-cols-4 border-b border-[#1a2f58] px-4 py-3 text-sm text-[#c5d3ef] last:border-b-0">
                <span>{row.channel}</span>
                <span>{row.leads}</span>
                <span className="inline-flex items-center gap-1">
                  <TrendingUp className="h-3.5 w-3.5 text-[#89ecda]" />
                  {row.conversion}
                </span>
                <span>{row.quality}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0f2649] px-3 py-2 text-sm text-[#9fb2d8]">
            <BarChart3 className="h-4 w-4 text-[#b084ff]" />
            Analytics is now active and available from the sidebar.
          </div>
        </section>
      </div>
    </div>
  );
}
