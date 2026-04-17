'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Bell, Menu, Settings, SlidersHorizontal, Trash2, UserCircle2, X } from 'lucide-react';
import {
  deleteOpportunity,
  getOpportunities,
  getPipelineStages,
  type OpportunityRecord,
  type PipelineStageRecord,
} from '@/lib/api';
import AskOrionDock from '@/components/AskOrionDock';
import WorkspaceTopNav from '@/components/WorkspaceTopNav';

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

function DealCard({
  opportunity,
  deleting,
  onDelete,
}: {
  opportunity: OpportunityRecord;
  deleting: boolean;
  onDelete: (opportunity: OpportunityRecord) => void;
}): React.ReactElement {
  const stageTone =
    opportunity.stage.name === 'Closed Won'
      ? 'border-[#3f5f99] bg-[#132f5f] text-[#c9d8ff]'
      : opportunity.stage.name === 'Negotiation'
        ? 'border-[#4f4b86] bg-[#1a2f62] text-[#d6c9ff]'
        : opportunity.stage.name === 'Proposal'
          ? 'border-[#345784] bg-[#142c55] text-[#c3dcff]'
          : opportunity.stage.name === 'Qualified'
            ? 'border-[#2f6970] bg-[#123a46] text-[#a7efe4]'
            : 'border-[#5f4e7f] bg-[#2c2650] text-[#e1d1ff]';

  const stageLabel = opportunity.stage.name
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (match) => match.toUpperCase());

  const nudge =
    opportunity.probability >= 85
      ? 'Momentum is strong. Keep decision timeline tight this week.'
      : opportunity.probability >= 60
        ? 'Progress is healthy. Push for concrete next-step commitments.'
        : 'Prioritize qualification and stakeholder alignment on this deal.';

  return (
    <article className="orion-water-card mb-4 break-inside-avoid rounded-2xl p-4 transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5">
      <div className="mb-4 flex items-start justify-between gap-2">
        <span className={`inline-flex min-w-[108px] items-center justify-center rounded-xl border px-4 py-1.5 text-sm font-semibold ${stageTone}`}>
          {stageLabel}
        </span>
        <button
          type="button"
          onClick={() => onDelete(opportunity)}
          disabled={deleting}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#5e3b52] bg-[#2a1a26] text-[#f2a7bd] hover:bg-[#3a2230] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5bde6] disabled:cursor-not-allowed disabled:opacity-60"
          aria-label={`Delete ${opportunity.title}`}
          title="Delete opportunity"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <p className="mb-2 text-xl font-semibold leading-[1.2] text-[#d4e3ff] sm:text-2xl">{opportunity.title}</p>
      <p className="mb-4 text-lg font-semibold text-[#c7a4ff] sm:text-2xl">{formatCurrency(opportunity.value)}</p>

      <p className="mb-2 text-[11px] uppercase tracking-[0.18em] text-[#8fa5cf]">Win Probability</p>
      <p className="mb-3 text-2xl font-semibold text-[#c2d6f7]">{opportunity.probability}%</p>
      <div className="mb-4 h-2.5 overflow-hidden rounded-full bg-[#08224c]/80">
        <div className="h-full rounded-full bg-[#c7a4ff]" style={{ width: `${Math.max(0, Math.min(100, opportunity.probability))}%` }} />
      </div>

      <p className="text-sm font-medium text-[#8fead9]">{opportunity.company?.name ?? 'No company linked'}</p>
      <p className="mt-3 text-xs leading-5 text-[#9db3d8]">{nudge}</p>
    </article>
  );
}

export default function PipelinePage(): React.ReactElement {
  const [stages, setStages] = useState<PipelineStageRecord[]>([]);
  const [opportunities, setOpportunities] = useState<OpportunityRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isMobileHeaderMenuOpen, setIsMobileHeaderMenuOpen] = useState(false);
  const [deletingOpportunityId, setDeletingOpportunityId] = useState<string | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [selectedStageId, setSelectedStageId] = useState<'all' | string>('all');

  useEffect(() => {
    let active = true;

    async function load(): Promise<void> {
      try {
        setLoading(true);
        setError(null);

        const [stageData, opportunityData] = await Promise.all([
          getPipelineStages(),
          getOpportunities(0, 300),
        ]);

        if (!active) {
          return;
        }

        setStages(stageData);
        setOpportunities(opportunityData.items);
      } catch (loadError) {
        if (!active) {
          return;
        }
        setError(loadError instanceof Error ? loadError.message : 'Failed to load pipeline data');
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, []);

  const stageColumns = useMemo(() => {
    return stages.map((stage) => ({
      ...stage,
      opportunities: opportunities.filter((opportunity) => opportunity.stageId === stage.id),
    }));
  }, [opportunities, stages]);

  const totalOpen = opportunities.filter((opportunity) => !opportunity.closedAt).length;
  const openValue = useMemo(
    () => opportunities.filter((opportunity) => !opportunity.closedAt).reduce((sum, item) => sum + item.value, 0),
    [opportunities]
  );
  const avgOpenProbability = useMemo(() => {
    const openItems = opportunities.filter((opportunity) => !opportunity.closedAt);
    if (openItems.length === 0) {
      return 0;
    }

    const probabilityTotal = openItems.reduce((sum, item) => sum + item.probability, 0);
    return Math.round(probabilityTotal / openItems.length);
  }, [opportunities]);
  const busiestStage = useMemo(() => {
    if (stageColumns.length === 0) {
      return null;
    }

    return stageColumns.reduce((maxStage, stage) =>
      stage.opportunities.length > maxStage.opportunities.length ? stage : maxStage
    );
  }, [stageColumns]);

  const visibleOpportunities = useMemo(() => {
    const filtered =
      selectedStageId === 'all'
        ? opportunities
        : opportunities.filter((opportunity) => opportunity.stageId === selectedStageId);

    return [...filtered].sort((a, b) => {
      if (b.probability !== a.probability) {
        return b.probability - a.probability;
      }

      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
  }, [opportunities, selectedStageId]);

  async function handleDeleteOpportunity(opportunity: OpportunityRecord): Promise<void> {
    const shouldDelete = window.confirm(`Delete opportunity ${opportunity.title}? This action cannot be undone.`);
    if (!shouldDelete) {
      return;
    }

    try {
      setDeletingOpportunityId(opportunity.id);
      setFeedbackMessage(null);

      await deleteOpportunity(opportunity.id);

      setOpportunities((current) => current.filter((item) => item.id !== opportunity.id));
      setFeedbackMessage(`Opportunity ${opportunity.title} deleted.`);
    } catch (deleteError) {
      setFeedbackMessage(
        deleteError instanceof Error ? deleteError.message : 'Failed to delete opportunity'
      );
    } finally {
      setDeletingOpportunityId(null);
    }
  }

  return (
    <div className="workspace-shell min-h-screen bg-transparent px-4 pb-24 pt-5 text-[#d5e2ff] sm:px-6 lg:px-8 md:pb-8">
      <header className="mb-8 flex flex-col gap-4 border-b border-[#313244] pb-4 sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:pb-0">
        <WorkspaceTopNav
          items={[
            { label: 'Dashboard', href: '/dashboard' },
            { label: 'Leads', href: '/leads' },
            { label: 'Pipeline', href: '/pipeline' },
          ]}
        />
        <div className="relative flex flex-wrap items-center gap-3 text-[#a6adc8] sm:gap-4">
          <button type="button" className="hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"><Bell className="w-4 h-4" /></button>
          <Link href="/automation-settings" className="hidden hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] sm:block"><SlidersHorizontal className="w-4 h-4" /></Link>
          <Link href="/settings" className="hidden hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] sm:block"><Settings className="w-4 h-4" /></Link>
          <Link href="/ask-orion" className="rounded-xl bg-[#cba6f7] text-[#11111b] px-5 py-2 font-semibold text-sm hover:bg-[#b4befe] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] active:scale-[0.99]">Ask Orion</Link>
          <button type="button" className="hidden w-8 h-8 rounded-full bg-[#45475a] items-center justify-center hover:bg-[#585b70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] sm:flex"><UserCircle2 className="w-4 h-4" /></button>
          <button
            type="button"
            onClick={() => setIsMobileHeaderMenuOpen((value) => !value)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#45475a] bg-[#313244] text-[#bac2de] hover:bg-[#45475a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] sm:hidden"
            aria-label="Toggle quick menu"
            aria-expanded={isMobileHeaderMenuOpen}
          >
            {isMobileHeaderMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          {isMobileHeaderMenuOpen ? (
            <div className="absolute right-0 top-11 z-20 w-52 rounded-lg border border-[#45475a] bg-[#1e1e2e] p-2 shadow-[0_16px_30px_rgba(2,8,24,0.55)] sm:hidden">
              <Link
                href="/automation-settings"
                onClick={() => setIsMobileHeaderMenuOpen(false)}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[#cdd6f4] hover:bg-[#313244]"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Automation Settings
              </Link>
              <Link
                href="/settings"
                onClick={() => setIsMobileHeaderMenuOpen(false)}
                className="mt-1 flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[#cdd6f4] hover:bg-[#313244]"
              >
                <Settings className="h-4 w-4" />
                General Settings
              </Link>
            </div>
          ) : null}
        </div>
      </header>

      <div className="max-w-6xl mx-auto">
        <div className="mb-7">
          <h1 className="text-3xl font-semibold text-[#d5e2ff] sm:text-5xl">Pipeline Board</h1>
          <p className="mt-2 text-[#afc0de] text-lg sm:text-2xl">Live board with {totalOpen} open opportunities across {stages.length} stages.</p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <article className="orion-surface rounded-2xl p-4">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#91a8d3]">Open Pipeline Value</p>
            <p className="mt-2 text-2xl font-semibold text-[#d8e5ff] sm:text-3xl">{formatCurrency(openValue)}</p>
            <p className="mt-1 text-sm text-[#9fb2d9]">Across {totalOpen} active opportunities</p>
          </article>
          <article className="orion-surface rounded-2xl p-4">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#91a8d3]">Average Win Probability</p>
            <p className="mt-2 text-2xl font-semibold text-[#d8e5ff] sm:text-3xl">{avgOpenProbability}%</p>
            <p className="mt-1 text-sm text-[#9fb2d9]">Weighted by active deal confidence</p>
          </article>
          <article className="orion-surface rounded-2xl p-4 sm:col-span-2 xl:col-span-1">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#91a8d3]">Busiest Stage</p>
            <p className="mt-2 text-2xl font-semibold text-[#d8e5ff] sm:text-3xl">{busiestStage?.name ?? 'N/A'}</p>
            <p className="mt-1 text-sm text-[#9fb2d9]">{busiestStage?.opportunities.length ?? 0} opportunities currently</p>
          </article>
        </div>

        {feedbackMessage ? (
          <div className="mb-4 rounded-xl border border-[#585b70] bg-[#1e1e2e] px-4 py-3 text-sm text-[#cdd6f4]">
            {feedbackMessage}
          </div>
        ) : null}

        {loading ? <div className="orion-water-card rounded-xl p-6 text-[#afc0de]">Loading pipeline...</div> : null}
        {error ? <div className="orion-water-card rounded-xl p-6 text-[#f2cdcd]">{error}</div> : null}

        {!loading && !error ? (
          <section className="orion-surface-soft rounded-2xl p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-semibold text-[#d5e2ff] sm:text-2xl">Opportunities</h2>
            </div>

            <div className="mb-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedStageId('all')}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                  selectedStageId === 'all'
                    ? 'border-[#bda4ff] bg-[#473373] text-[#efe6ff]'
                    : 'border-[#355687] bg-[#0f2b57] text-[#9bb5db] hover:bg-[#16386f]'
                }`}
              >
                All ({opportunities.length})
              </button>
              {stageColumns.map((stage) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStageId(stage.id)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                    selectedStageId === stage.id
                      ? 'border-[#bda4ff] bg-[#473373] text-[#efe6ff]'
                      : 'border-[#355687] bg-[#0f2b57] text-[#9bb5db] hover:bg-[#16386f]'
                  }`}
                >
                  {stage.name} ({stage.opportunities.length})
                </button>
              ))}
            </div>

            {stageColumns.length === 0 ? (
              <div className="orion-water-card rounded-xl p-6 text-[#afc0de]">
                No pipeline stages found. Run pipeline bootstrap or create stages from API.
              </div>
            ) : (
              <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
                {visibleOpportunities.length === 0 ? (
                  <div className="orion-water-card rounded-xl p-6 text-[#afc0de]">
                    No opportunities found for this stage.
                  </div>
                ) : null}
                {visibleOpportunities.map((opportunity) => (
                  <DealCard
                    key={opportunity.id}
                    opportunity={opportunity}
                    deleting={deletingOpportunityId === opportunity.id}
                    onDelete={(item) => {
                      void handleDeleteOpportunity(item);
                    }}
                  />
                ))}
              </div>
            )}
          </section>
        ) : null}

        <AskOrionDock
          className="mt-10"
          scope="pipeline"
          prompt="Ask Orion to summarize stage risk or predict upsell by pipeline segment."
        />
      </div>
    </div>
  );
}






