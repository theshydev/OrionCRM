'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BarChart3, CalendarDays, Info, LineChart, Target, TrendingUp } from 'lucide-react';
import {
  getLeads,
  getOpportunities,
  getPipelineStages,
  type LeadRecord,
  type OpportunityRecord,
  type PipelineStageRecord,
} from '@/lib/api';

interface KpiCard {
  label: string;
  value: string;
  trend: string;
}

interface ChannelRow {
  channel: string;
  leads: number;
  conversion: string;
  quality: 'High' | 'Medium' | 'Low';
}

interface MomentumBar {
  id: string;
  label: string;
  value: number;
  opportunityCount: number;
  contactCount: number;
}

function percent(value: number): string {
  return `${Math.round(value)}%`;
}

function average(numbers: number[]): number {
  if (numbers.length === 0) {
    return 0;
  }

  return numbers.reduce((sum, value) => sum + value, 0) / numbers.length;
}

function buildKpis(leads: LeadRecord[], opportunities: OpportunityRecord[]): KpiCard[] {
  const leadCount = leads.length;
  const qualifiedCount = leads.filter((lead) => lead.status === 'QUALIFIED' || lead.status === 'CONVERTED').length;
  const convertedCount = leads.filter((lead) => lead.status === 'CONVERTED').length;

  const leadToQualified = leadCount > 0 ? (qualifiedCount / leadCount) * 100 : 0;
  const qualifiedToOpportunity = qualifiedCount > 0 ? (opportunities.length / qualifiedCount) * 100 : 0;

  const closedOpportunities = opportunities.filter((opportunity) => opportunity.closedAt);
  const salesCycleDays = closedOpportunities.map((opportunity) => {
    const created = new Date(opportunity.createdAt).getTime();
    const closed = new Date(opportunity.closedAt as string).getTime();
    const diff = closed - created;
    return Math.max(0, Math.round(diff / (1000 * 60 * 60 * 24)));
  });

  const avgSalesCycle = salesCycleDays.length > 0 ? Math.round(average(salesCycleDays)) : 0;
  const avgProbability = opportunities.length > 0 ? Math.round(average(opportunities.map((opportunity) => opportunity.probability))) : 0;

  return [
    {
      label: 'Lead-to-Qualified',
      value: percent(leadToQualified),
      trend: `${qualifiedCount}/${leadCount} qualified`,
    },
    {
      label: 'Qualified-to-Opportunity',
      value: percent(qualifiedToOpportunity),
      trend: `${opportunities.length}/${qualifiedCount} progressed`,
    },
    {
      label: 'Average Sales Cycle',
      value: closedOpportunities.length > 0 ? `${avgSalesCycle} days` : 'N/A',
      trend: `${closedOpportunities.length} closed opportunities`,
    },
    {
      label: 'AI Forecast Confidence',
      value: percent(avgProbability),
      trend: `${convertedCount} converted leads`,
    },
  ];
}

function buildChannelRows(leads: LeadRecord[]): ChannelRow[] {
  const bySource = new Map<string, LeadRecord[]>();

  for (const lead of leads) {
    const source = lead.source?.trim() || 'Unknown';
    const current = bySource.get(source);
    if (current) {
      current.push(lead);
    } else {
      bySource.set(source, [lead]);
    }
  }

  return [...bySource.entries()]
    .map(([channel, rows]) => {
      const converted = rows.filter((lead) => lead.status === 'CONVERTED').length;
      const conversionRate = rows.length > 0 ? (converted / rows.length) * 100 : 0;

      let quality: ChannelRow['quality'] = 'Low';
      if (conversionRate >= 35) {
        quality = 'High';
      } else if (conversionRate >= 20) {
        quality = 'Medium';
      }

      return {
        channel,
        leads: rows.length,
        conversion: percent(conversionRate),
        quality,
      };
    })
    .sort((a, b) => b.leads - a.leads)
    .slice(0, 8);
}

function buildMomentumBars(
  stages: PipelineStageRecord[],
  opportunities: OpportunityRecord[]
): MomentumBar[] {
  if (stages.length === 0) {
    return [];
  }

  const opportunitiesByStage = new Map<
    string,
    {
      opportunityCount: number;
      contactCount: number;
    }
  >();

  for (const opportunity of opportunities) {
    const current = opportunitiesByStage.get(opportunity.stageId) ?? {
      opportunityCount: 0,
      contactCount: 0,
    };
    current.opportunityCount += 1;
    if (opportunity.contact) {
      current.contactCount += 1;
    }
    opportunitiesByStage.set(opportunity.stageId, current);
  }

  const maxCount = Math.max(
    ...stages.map((stage) => {
      const counted = opportunitiesByStage.get(stage.id)?.opportunityCount;
      return stage._count?.opportunities ?? counted ?? 0;
    }),
    1
  );

  return stages.map((stage) => ({
    id: stage.id,
    label: stage.name,
    value: Math.max(34, Math.round((((stage._count?.opportunities ?? 0) || opportunitiesByStage.get(stage.id)?.opportunityCount || 0) / maxCount) * 100)),
    opportunityCount: stage._count?.opportunities ?? opportunitiesByStage.get(stage.id)?.opportunityCount ?? 0,
    contactCount: opportunitiesByStage.get(stage.id)?.contactCount ?? 0,
  }));
}

export default function AnalyticsPage(): React.ReactElement {
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [opportunities, setOpportunities] = useState<OpportunityRecord[]>([]);
  const [stages, setStages] = useState<PipelineStageRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastSnapshotAt, setLastSnapshotAt] = useState<string | null>(null);
  const [refreshNonce, setRefreshNonce] = useState(0);
  const [isMethodologyOpen, setIsMethodologyOpen] = useState(false);
  const [selectedMomentumStageId, setSelectedMomentumStageId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadData(): Promise<void> {
      try {
        setLoading(true);
        setError(null);

        const [leadsResult, opportunitiesResult, stagesResult] = await Promise.all([
          getLeads(0, 500),
          getOpportunities(0, 500),
          getPipelineStages(),
        ]);

        if (!active) {
          return;
        }

        setLeads(leadsResult.items);
        setOpportunities(opportunitiesResult.items);
        setStages(stagesResult);
        setLastSnapshotAt(
          new Date().toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit',
          })
        );
      } catch (loadError) {
        if (!active) {
          return;
        }
        setError(loadError instanceof Error ? loadError.message : 'Failed to load analytics data');
      } finally {
        if (active) {
          setLoading(false);
          setIsRefreshing(false);
        }
      }
    }

    void loadData();

    return () => {
      active = false;
    };
  }, [refreshNonce]);

  function handleSnapshotRefresh(): void {
    setIsRefreshing(true);
    setRefreshNonce((value) => value + 1);
  }

  const kpis = useMemo(() => buildKpis(leads, opportunities), [leads, opportunities]);
  const channelRows = useMemo(() => buildChannelRows(leads), [leads]);
  const momentumBars = useMemo(() => buildMomentumBars(stages, opportunities), [stages, opportunities]);
  const selectedMomentumBar = useMemo(
    () => momentumBars.find((bar) => bar.id === selectedMomentumStageId) ?? null,
    [momentumBars, selectedMomentumStageId]
  );
  const selectedMomentumLeadCount = useMemo(() => {
    if (!selectedMomentumBar) {
      return 0;
    }

    const companyIds = new Set(
      opportunities
        .filter((opportunity) => opportunity.stageId === selectedMomentumBar.id)
        .map((opportunity) => opportunity.company?.id)
        .filter((value): value is string => Boolean(value))
    );

    if (companyIds.size === 0) {
      return 0;
    }

    return leads.filter((lead) => {
      const companyId = lead.company?.id;
      return Boolean(companyId && companyIds.has(companyId));
    }).length;
  }, [leads, opportunities, selectedMomentumBar]);

  return (
    <div className="workspace-shell min-h-screen bg-transparent px-4 pb-24 pt-6 text-[#cdd6f4] sm:px-6 lg:px-8 md:pb-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[#454a66] pb-5">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#9399b2]">Analytics</p>
            <h1 className="mt-2 text-3xl font-semibold text-[#cdd6f4] sm:text-5xl">Revenue Analytics</h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-[#a6adc8] sm:text-lg sm:leading-8">
              Track conversion performance, pipeline movement, and signal quality from your live CRM data.
            </p>
          </div>
          <div className="relative flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsMethodologyOpen((value) => !value)}
              className="hero-secondary inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-[#cdd6f4] hover:bg-[#163662] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
              aria-expanded={isMethodologyOpen}
              aria-label="Open analytics methodology"
            >
              <Info className="h-4 w-4" />
              Methodology
            </button>
            <button
              type="button"
              onClick={handleSnapshotRefresh}
              disabled={loading || isRefreshing}
              className="hero-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[#cdd6f4] hover:bg-[#585b70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <CalendarDays className="h-4 w-4" />
              {isRefreshing ? 'Refreshing...' : 'Live data snapshot'}
              {lastSnapshotAt ? (
                <span className="text-xs font-medium text-[#a6adc8]">Updated {lastSnapshotAt}</span>
              ) : null}
            </button>

            {isMethodologyOpen ? (
              <div className="orion-surface absolute right-0 top-14 z-20 w-full max-w-[420px] rounded-xl p-4 text-sm text-[#bac2de] shadow-[0_20px_45px_rgba(2,8,24,0.5)]">
                <p className="mb-2 text-xs uppercase tracking-[0.14em] text-[#a6adc8]">How Metrics Are Computed</p>
                <ul className="space-y-1.5 text-[13px] leading-6">
                  <li>Lead-to-Qualified = qualified leads / total leads.</li>
                  <li>Qualified-to-Opportunity = opportunities / qualified leads.</li>
                  <li>AI Forecast Confidence = average opportunity probability from live CRM.</li>
                  <li>AI Signal Quality cards show proxy ratios; no custom model training here yet.</li>
                  <li>Gemini is used only in Ask Orion conversational responses.</li>
                </ul>
              </div>
            ) : null}
          </div>
        </header>

        {loading ? <div className="orion-surface mb-6 rounded-xl p-6 text-[#a6adc8]">Loading analytics...</div> : null}
        {error ? <div className="orion-surface mb-6 rounded-xl p-6 text-[#f2cdcd]">{error}</div> : null}

        {!loading && !error ? (
          <>
            <section className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {kpis.map((kpi) => (
                <article key={kpi.label} className="orion-kpi-card rounded-xl p-5">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#9399b2]">{kpi.label}</p>
                  <p className="mt-3 text-4xl font-semibold text-[#cdd6f4]">{kpi.value}</p>
                  <p className="mt-2 text-sm text-[#94e2d5]">{kpi.trend}</p>
                </article>
              ))}
            </section>

            <section className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
              <article className="orion-surface rounded-xl p-6">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#313244] text-[#cba6f7]">
                  <LineChart className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-semibold text-[#cdd6f4]">Pipeline Momentum</h2>
                <p className="mt-2 text-sm leading-7 text-[#a6adc8]">
                  Stage-by-stage opportunity concentration from your live pipeline records.
                </p>
                <div className="orion-surface-soft mt-5 h-36 rounded-lg p-4">
                  {momentumBars.length === 0 ? (
                    <p className="text-sm text-[#a6adc8]">No pipeline stages available.</p>
                  ) : (
                    <div className="flex h-full items-end gap-2">
                      {momentumBars.map((bar) => (
                        <button
                          key={bar.id}
                          type="button"
                          onClick={() =>
                            setSelectedMomentumStageId((current) => (current === bar.id ? null : bar.id))
                          }
                          aria-pressed={selectedMomentumStageId === bar.id}
                          className="group relative flex h-full flex-1 items-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
                        >
                          <div
                            className="relative flex w-full items-start justify-center rounded-sm bg-gradient-to-t from-[#cba6f7] to-[#cba6f7] px-1 pt-1 text-[#cdd6f4] transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5"
                            style={{
                              height: `${bar.value}%`,
                              opacity:
                                selectedMomentumStageId && selectedMomentumStageId !== bar.id ? 0.5 : 1,
                            }}
                            title={`${bar.label}: ${bar.opportunityCount} opportunities, ${bar.contactCount} linked contacts`}
                          />
                          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] font-medium text-[#e9ddff]">
                            {bar.contactCount}c
                          </span>
                          <span className="absolute -bottom-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-[10px] text-[#a6adc8] group-hover:block">
                            {bar.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {selectedMomentumBar ? (
                  <div className="orion-surface-soft mt-8 rounded-lg p-3 text-sm text-[#bac2de]">
                    <p>
                      {selectedMomentumBar.label}: {selectedMomentumBar.opportunityCount} opportunities, {selectedMomentumBar.contactCount} linked contacts.
                    </p>
                    <Link
                      href={{
                        pathname: '/leads',
                        query: {
                          stageId: selectedMomentumBar.id,
                          stageName: selectedMomentumBar.label,
                        },
                      }}
                      className="mt-2 inline-flex items-center rounded-md border border-[#6c7086] bg-[#313244] px-3 py-1.5 text-xs font-semibold text-[#cdd6f4] hover:bg-[#585b70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
                    >
                      View leads page ({selectedMomentumLeadCount} leads)
                    </Link>
                  </div>
                ) : (
                  <p className="mt-8 text-xs text-[#a6adc8]">Click a bar to inspect stage counts and open Leads view.</p>
                )}
              </article>

              <article className="orion-surface rounded-xl p-6">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#313244] text-[#94e2d5]">
                  <Target className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-semibold text-[#cdd6f4]">AI Signal Quality</h2>
                <p className="mt-2 text-sm leading-7 text-[#a6adc8]">
                  Quality indicators inferred from lead progression and opportunity probability data.
                </p>
                <div className="mt-5 space-y-3">
                  <div className="orion-surface-soft rounded-lg p-3">
                    <p className="text-xs uppercase tracking-[0.14em] text-[#a6adc8]">Precision Proxy</p>
                    <p className="mt-1 text-2xl font-semibold text-[#cdd6f4]">{kpis[0]?.value ?? '0%'}</p>
                  </div>
                  <div className="orion-surface-soft rounded-lg p-3">
                    <p className="text-xs uppercase tracking-[0.14em] text-[#a6adc8]">Recall Proxy</p>
                    <p className="mt-1 text-2xl font-semibold text-[#cdd6f4]">{kpis[1]?.value ?? '0%'}</p>
                  </div>
                </div>
              </article>
            </section>

            <section className="orion-surface rounded-xl p-6">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-[#cdd6f4]">Channel Performance</h2>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#bac2de] hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
                >
                  Back to Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="overflow-x-auto rounded-lg border border-[#45475a]">
                <div className="orion-surface-soft grid min-w-[540px] grid-cols-4 border-b border-[#45475a] px-4 py-3 text-xs uppercase tracking-[0.14em] text-[#a6adc8]">
                  <span>Channel</span>
                  <span>Leads</span>
                  <span>Conversion</span>
                  <span>Quality</span>
                </div>
                {channelRows.length === 0 ? (
                  <div className="px-4 py-4 text-sm text-[#a6adc8]">No lead source data found yet.</div>
                ) : (
                  channelRows.map((row) => (
                    <div key={row.channel} className="grid min-w-[540px] grid-cols-4 border-b border-[#1a2f58] px-4 py-3 text-sm text-[#bac2de] last:border-b-0">
                      <span>{row.channel}</span>
                      <span>{row.leads}</span>
                      <span className="inline-flex items-center gap-1">
                        <TrendingUp className="h-3.5 w-3.5 text-[#94e2d5]" />
                        {row.conversion}
                      </span>
                      <span>{row.quality}</span>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#313244] px-3 py-2 text-sm text-[#a6adc8]">
                <BarChart3 className="h-4 w-4 text-[#cba6f7]" />
                Analytics is running from live API data.
              </div>
            </section>
          </>
        ) : null}
      </div>
    </div>
  );
}






