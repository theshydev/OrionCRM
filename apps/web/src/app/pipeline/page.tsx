'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Bell, Menu, Mic, Settings, SlidersHorizontal, UserCircle2, X, Zap } from 'lucide-react';
import {
  getOpportunities,
  getPipelineStages,
  type OpportunityRecord,
  type PipelineStageRecord,
} from '@/lib/api';

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

function DealCard({ opportunity }: { opportunity: OpportunityRecord }): React.ReactElement {
  return (
    <article className="orion-water-card rounded-xl p-4">
      <div className="flex items-start justify-between mb-4 gap-2">
        <p className="text-lg font-semibold leading-tight text-[#d4e3ff]">{opportunity.title}</p>
        <p className="text-lg font-semibold text-[#c7a4ff]">{formatCurrency(opportunity.value)}</p>
      </div>
      <p className="text-xs uppercase tracking-[0.14em] text-[#8fa5cf] mb-2">Win Probability</p>
      <p className="text-[#c2d6f7] mb-3">{opportunity.probability}%</p>
      <div className="h-2 rounded-full bg-[#08224c]/80 overflow-hidden mb-3">
        <div className="h-full rounded-full bg-[#c7a4ff]" style={{ width: `${Math.max(0, Math.min(100, opportunity.probability))}%` }} />
      </div>
      <p className="text-sm text-[#8fead9]">{opportunity.company?.name ?? 'No company linked'}</p>
    </article>
  );
}

export default function PipelinePage(): React.ReactElement {
  const [stages, setStages] = useState<PipelineStageRecord[]>([]);
  const [opportunities, setOpportunities] = useState<OpportunityRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isMobileHeaderMenuOpen, setIsMobileHeaderMenuOpen] = useState(false);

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

  return (
    <div className="workspace-shell min-h-screen bg-transparent px-4 pb-24 pt-5 text-[#d5e2ff] sm:px-6 lg:px-8 md:pb-8">
      <header className="mb-8 flex flex-col gap-4 border-b border-[#313244] pb-4 sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:pb-0">
        <nav className="flex flex-wrap items-center gap-4 text-[15px] text-[#a6adc8] sm:gap-8">
          <Link href="/dashboard" className="hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]">Dashboard</Link>
          <Link href="/leads" className="hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]">Leads</Link>
          <Link href="/pipeline" className="text-[#cdd6f4] border-b-2 border-[#cba6f7] pb-2 hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]">Pipeline</Link>
        </nav>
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
        <div className="mb-5">
          <h1 className="text-3xl font-semibold text-[#d5e2ff] sm:text-5xl">Pipeline Board</h1>
          <p className="mt-2 text-[#afc0de] text-lg sm:text-2xl">Live board with {totalOpen} open opportunities across {stages.length} stages.</p>
        </div>

        {loading ? <div className="orion-water-card rounded-xl p-6 text-[#afc0de]">Loading pipeline...</div> : null}
        {error ? <div className="orion-water-card rounded-xl p-6 text-[#f2cdcd]">{error}</div> : null}

        {!loading && !error ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {stageColumns.length === 0 ? (
              <div className="orion-water-card rounded-xl p-6 text-[#afc0de] lg:col-span-3 xl:col-span-4">
                No pipeline stages found. Run pipeline bootstrap or create stages from API.
              </div>
            ) : (
              stageColumns.map((stage) => (
                <section key={stage.id}>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="flex items-center gap-2 text-xl font-semibold text-[#d5e2ff]"><span className="w-2 h-2 rounded-full bg-[#c7a4ff]" />{stage.name}</h2>
                    <span className="w-7 h-7 rounded bg-[#10264a] flex items-center justify-center text-[#8ea2c8]">{stage.opportunities.length}</span>
                  </div>
                  <div className="space-y-4">
                    {stage.opportunities.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-[#36548a] bg-[#071a37] p-4 text-sm text-[#90a5cc]">No opportunities in this stage.</div>
                    ) : (
                      stage.opportunities.map((opportunity) => (
                        <DealCard key={opportunity.id} opportunity={opportunity} />
                      ))
                    )}
                  </div>
                </section>
              ))
            )}
          </div>
        ) : null}

        <div className="mt-10 flex max-w-3xl items-center gap-4 rounded-2xl border border-[#45475a] bg-[#1e1e2e]/95 px-5 py-3 shadow-[0_20px_40px_rgba(4,10,24,0.5)] backdrop-blur">
          <div className="w-9 h-9 rounded-lg bg-[#cba6f7] text-[#11111b] flex items-center justify-center"><Zap className="w-4 h-4" /></div>
          <p className="text-[#a6adc8] flex-1">Ask Orion to summarize stage risk or predict upsell by pipeline segment.</p>
          <Link href="/ask-orion" className="w-10 h-10 rounded-full bg-[#1a345f] text-[#89dceb] hover:bg-[#244676] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] inline-flex items-center justify-center" aria-label="Open Ask Orion">
            <Mic className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}






