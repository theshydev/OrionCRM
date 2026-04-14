'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Bell,
  ChevronRight,
  Info,
  Menu,
  Mic,
  MoreHorizontal,
  SendHorizontal,
  Settings,
  SlidersHorizontal,
  Sparkles,
  UserCircle2,
  X,
} from 'lucide-react';
import {
  createOpportunity,
  getCompanies,
  getContacts,
  getOpportunities,
  getPipelineStages,
  updateOpportunity,
  type CompanyRecord,
  type ContactRecord,
  type OpportunityRecord,
  type PipelineStageRecord,
} from '@/lib/api';

interface OpportunityFormState {
  title: string;
  value: string;
  probability: string;
  stageId: string;
  companyId: string;
  contactId: string;
  expectedCloseDate: string;
}

const initialOpportunityForm: OpportunityFormState = {
  title: '',
  value: '',
  probability: '',
  stageId: '',
  companyId: '',
  contactId: '',
  expectedCloseDate: '',
};

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(value?: string | null): string {
  if (!value) {
    return 'Not set';
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return 'Not set';
  }

  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function daysInCycle(createdAt: string): number {
  const created = new Date(createdAt).getTime();
  const now = Date.now();
  const diff = now - created;
  return Math.max(1, Math.round(diff / (1000 * 60 * 60 * 24)));
}

function keyBarrier(probability: number): string {
  if (probability >= 80) {
    return 'Procurement and approval turnaround';
  }
  if (probability >= 50) {
    return 'Stakeholder alignment across departments';
  }
  return 'Business urgency not fully established';
}

function activeFocus(opportunity: OpportunityRecord): string {
  return `Prepare a contextual follow-up for ${opportunity.stage.name} stage and resolve blockers before next review.`;
}

function strategyTip(opportunity: OpportunityRecord): string {
  if (opportunity.probability >= 80) {
    return 'Decision momentum is strong. Prioritize legal clarifications and close timeline commitment this week.';
  }
  if (opportunity.probability >= 50) {
    return 'Engage both business and technical stakeholders with a focused ROI and implementation path.';
  }
  return 'Re-qualify requirements and secure a strong internal champion before deep proposal effort.';
}

function upsellIdea(opportunity: OpportunityRecord): string {
  if (opportunity.value >= 10000000) {
    return 'Premium automation and analytics bundle for scale governance.';
  }
  if (opportunity.value >= 3000000) {
    return 'Workflow intelligence module with policy-based escalation.';
  }
  return 'Starter operations dashboard with role-based collaboration add-on.';
}

export default function OpportunitiesPage(): React.ReactElement {
  const [opportunities, setOpportunities] = useState<OpportunityRecord[]>([]);
  const [companies, setCompanies] = useState<CompanyRecord[]>([]);
  const [contacts, setContacts] = useState<ContactRecord[]>([]);
  const [stages, setStages] = useState<PipelineStageRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);
  const [opportunityForm, setOpportunityForm] = useState<OpportunityFormState>(initialOpportunityForm);
  const [confidenceInput, setConfidenceInput] = useState('');
  const [confidenceMessage, setConfidenceMessage] = useState<string | null>(null);
  const [isSavingConfidence, setIsSavingConfidence] = useState(false);
  const [isConfidenceMenuOpen, setIsConfidenceMenuOpen] = useState(false);
  const [isMethodologyOpen, setIsMethodologyOpen] = useState(false);
  const [confidenceHistoryByOpportunity, setConfidenceHistoryByOpportunity] = useState<
    Record<string, string>
  >({});
  const [isAskOrionExpanded, setIsAskOrionExpanded] = useState(false);
  const [isMobileHeaderMenuOpen, setIsMobileHeaderMenuOpen] = useState(false);

  useEffect(() => {
    let active = true;

    async function load(): Promise<void> {
      try {
        setLoading(true);
        setError(null);

        const [opportunityResult, companyResult, contactResult, stageResult] = await Promise.all([
          getOpportunities(0, 300),
          getCompanies(0, 200),
          getContacts(0, 200),
          getPipelineStages(),
        ]);

        if (!active) {
          return;
        }

        setOpportunities(opportunityResult.items);
        setTotal(opportunityResult.total);
        setCompanies(companyResult.items);
        setContacts(contactResult.items);
        setStages(stageResult);

        if (opportunityResult.items.length > 0) {
          setActiveId((current) => current ?? opportunityResult.items[0].id);
        }

        setOpportunityForm((prev) => ({
          ...prev,
          stageId: prev.stageId || stageResult[0]?.id || '',
        }));
      } catch (loadError) {
        if (!active) {
          return;
        }
        setError(loadError instanceof Error ? loadError.message : 'Failed to load opportunities');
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

  const activeOpportunity = useMemo(
    () => opportunities.find((opportunity) => opportunity.id === activeId) ?? opportunities[0],
    [activeId, opportunities]
  );

  useEffect(() => {
    if (!activeOpportunity) {
      setConfidenceInput('');
      return;
    }

    setConfidenceInput(String(activeOpportunity.probability));
    setConfidenceMessage(null);
    setIsConfidenceMenuOpen(false);
    setIsMethodologyOpen(false);
  }, [activeOpportunity]);

  const shortlist = opportunities.slice(0, 5);

  async function handleCreateOpportunity(event: React.FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    setSubmitMessage(null);

    try {
      setIsSubmitting(true);

      const value = Number.parseFloat(opportunityForm.value);
      const probability = opportunityForm.probability
        ? Number.parseInt(opportunityForm.probability, 10)
        : undefined;

      await createOpportunity({
        title: opportunityForm.title.trim(),
        value,
        stageId: opportunityForm.stageId,
        probability,
        companyId: opportunityForm.companyId || undefined,
        contactId: opportunityForm.contactId || undefined,
        expectedCloseDate: opportunityForm.expectedCloseDate || undefined,
      });

      const refreshed = await getOpportunities(0, 300);
      setOpportunities(refreshed.items);
      setTotal(refreshed.total);
      if (refreshed.items.length > 0) {
        setActiveId(refreshed.items[0].id);
      }

      setOpportunityForm((prev) => ({
        ...initialOpportunityForm,
        stageId: prev.stageId,
      }));
      setIsCreateOpen(false);
      setSubmitMessage('Opportunity created successfully.');
    } catch (submitError) {
      setSubmitMessage(
        submitError instanceof Error ? submitError.message : 'Failed to create opportunity'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleSaveConfidence(): Promise<void> {
    if (!activeOpportunity) {
      return;
    }

    const previousConfidence = activeOpportunity.probability;
    const parsed = Number.parseInt(confidenceInput, 10);
    if (Number.isNaN(parsed) || parsed < 0 || parsed > 100) {
      setConfidenceMessage('Confidence score must be between 0 and 100.');
      return;
    }

    try {
      setIsSavingConfidence(true);
      setConfidenceMessage(null);

      const updated = await updateOpportunity(activeOpportunity.id, { probability: parsed });

      setOpportunities((current) =>
        current.map((opportunity) => (opportunity.id === updated.id ? updated : opportunity))
      );
      setConfidenceInput(String(updated.probability));
      setConfidenceMessage('Confidence score updated.');
      setConfidenceHistoryByOpportunity((current) => ({
        ...current,
        [updated.id]: `Last change: ${previousConfidence}% -> ${updated.probability}% on ${new Date().toLocaleString(
          'en-IN',
          {
            day: '2-digit',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit',
          }
        )}`,
      }));
      setIsConfidenceMenuOpen(false);
    } catch (saveError) {
      setConfidenceMessage(
        saveError instanceof Error ? saveError.message : 'Failed to update confidence score'
      );
    } finally {
      setIsSavingConfidence(false);
    }
  }

  function adjustConfidence(delta: number): void {
    const baseline = Number.parseInt(confidenceInput || `${activeOpportunity?.probability ?? 0}`, 10);
    const bounded = Math.max(0, Math.min(100, (Number.isNaN(baseline) ? 0 : baseline) + delta));
    setConfidenceInput(String(bounded));
  }

  return (
    <div className="workspace-shell min-h-screen bg-transparent px-4 pb-24 pt-5 text-[#cdd6f4] sm:px-6 lg:px-8 md:pb-8">
      <header className="mb-8 flex flex-col gap-4 border-b border-[#313244] pb-4 sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:pb-0">
        <nav className="flex flex-wrap items-center gap-4 text-[15px] text-[#a6adc8] sm:gap-8">
          <Link href="/dashboard" className="hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]">Dashboard</Link>
          <Link href="/leads" className="hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]">Leads</Link>
          <Link href="/opportunities" className="text-[#cdd6f4] border-b-2 border-[#cba6f7] pb-2 hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]">Opportunities</Link>
        </nav>
        <div className="relative flex flex-wrap items-center gap-3 text-[#a6adc8] sm:gap-4">
          <button type="button" className="hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"><Bell className="w-4 h-4" /></button>
          <Link href="/automation-settings" className="hidden hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] sm:block"><SlidersHorizontal className="w-4 h-4" /></Link>
          <Link href="/settings" className="hidden hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] sm:block"><Settings className="w-4 h-4" /></Link>
          <button
            type="button"
            onClick={() => setIsCreateOpen((value) => !value)}
            className="rounded-xl border border-[#6c7086] bg-[#313244] px-5 py-2 text-sm font-semibold text-[#cdd6f4] hover:bg-[#585b70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
          >
            {isCreateOpen ? 'Close Form' : 'Add Opportunity'}
          </button>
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
        {submitMessage ? (
          <div className="mb-4 rounded-xl border border-[#585b70] bg-[#1e1e2e] px-4 py-3 text-sm text-[#cdd6f4]">
            {submitMessage}
          </div>
        ) : null}

        {isCreateOpen ? (
          <section className="mb-6 rounded-xl border border-[#45475a] bg-[#1e1e2e] p-5">
            <h2 className="mb-4 text-xl font-semibold text-[#cdd6f4]">Create Opportunity</h2>
            <form onSubmit={handleCreateOpportunity} className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <input
                required
                value={opportunityForm.title}
                onChange={(event) => setOpportunityForm((prev) => ({ ...prev, title: event.target.value }))}
                placeholder="Opportunity title"
                className="rounded-lg border border-[#45475a] bg-[#181825] px-3 py-2 text-sm text-[#cdd6f4] placeholder:text-[#9399b2] focus:border-[#89b4fa] focus:outline-none"
              />
              <input
                required
                type="number"
                min="0"
                step="0.01"
                value={opportunityForm.value}
                onChange={(event) => setOpportunityForm((prev) => ({ ...prev, value: event.target.value }))}
                placeholder="Deal value in INR"
                className="rounded-lg border border-[#45475a] bg-[#181825] px-3 py-2 text-sm text-[#cdd6f4] placeholder:text-[#9399b2] focus:border-[#89b4fa] focus:outline-none"
              />
              <select
                required
                value={opportunityForm.stageId}
                onChange={(event) => setOpportunityForm((prev) => ({ ...prev, stageId: event.target.value }))}
                className="rounded-lg border border-[#45475a] bg-[#181825] px-3 py-2 text-sm text-[#cdd6f4] focus:border-[#89b4fa] focus:outline-none"
              >
                <option value="">Select stage</option>
                {stages.map((stage) => (
                  <option key={stage.id} value={stage.id}>{stage.name}</option>
                ))}
              </select>
              <input
                type="number"
                min="0"
                max="100"
                value={opportunityForm.probability}
                onChange={(event) => setOpportunityForm((prev) => ({ ...prev, probability: event.target.value }))}
                placeholder="Probability (0-100)"
                className="rounded-lg border border-[#45475a] bg-[#181825] px-3 py-2 text-sm text-[#cdd6f4] placeholder:text-[#9399b2] focus:border-[#89b4fa] focus:outline-none"
              />
              <select
                value={opportunityForm.companyId}
                onChange={(event) => setOpportunityForm((prev) => ({ ...prev, companyId: event.target.value }))}
                className="rounded-lg border border-[#45475a] bg-[#181825] px-3 py-2 text-sm text-[#cdd6f4] focus:border-[#89b4fa] focus:outline-none"
              >
                <option value="">No company linked</option>
                {companies.map((company) => (
                  <option key={company.id} value={company.id}>{company.name}</option>
                ))}
              </select>
              <select
                value={opportunityForm.contactId}
                onChange={(event) => setOpportunityForm((prev) => ({ ...prev, contactId: event.target.value }))}
                className="rounded-lg border border-[#45475a] bg-[#181825] px-3 py-2 text-sm text-[#cdd6f4] focus:border-[#89b4fa] focus:outline-none"
              >
                <option value="">No contact linked</option>
                {contacts.map((contact) => (
                  <option key={contact.id} value={contact.id}>{contact.firstName} {contact.lastName}</option>
                ))}
              </select>
              <input
                type="date"
                value={opportunityForm.expectedCloseDate}
                onChange={(event) => setOpportunityForm((prev) => ({ ...prev, expectedCloseDate: event.target.value }))}
                className="rounded-lg border border-[#45475a] bg-[#181825] px-3 py-2 text-sm text-[#cdd6f4] focus:border-[#89b4fa] focus:outline-none md:col-span-2"
              />
              <div className="md:col-span-2 flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setOpportunityForm((prev) => ({
                      ...initialOpportunityForm,
                      stageId: prev.stageId,
                    }));
                    setIsCreateOpen(false);
                  }}
                  className="rounded-lg border border-[#45475a] bg-[#313244] px-4 py-2 text-sm font-semibold text-[#bac2de] hover:bg-[#45475a]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-lg bg-[#cba6f7] px-4 py-2 text-sm font-semibold text-[#11111b] hover:bg-[#b4befe] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? 'Creating...' : 'Create Opportunity'}
                </button>
              </div>
            </form>
          </section>
        ) : null}

        {loading ? <div className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6 text-[#a6adc8]">Loading opportunities...</div> : null}
        {error ? <div className="rounded-xl border border-[#313244] bg-[#1e1e2e] p-6 text-[#f2cdcd]">{error}</div> : null}

        {!loading && !error && activeOpportunity ? (
          <>
            <div className="mb-8 flex flex-col items-start justify-between gap-5 xl:flex-row">
              <div className="flex-1">
                <div className="flex items-center gap-2 text-sm text-[#a6adc8] mb-3">
                  <span>Opportunities</span>
                  <ChevronRight className="w-4 h-4" />
                  <span className="text-[#cdd6f4]">{activeOpportunity.title}</span>
                </div>
                <h1 className="text-3xl font-semibold leading-tight text-[#cdd6f4] sm:text-5xl lg:text-6xl">{activeOpportunity.title}</h1>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em]">
                  <span className="rounded-full bg-[#94e2d5] px-3 py-1 text-[#133f3a]">Live Deal</span>
                  <span className="rounded-full bg-[#111f47] px-3 py-1 text-[#cba6f7]">{activeOpportunity.stage.name}</span>
                  <span className="normal-case tracking-normal text-sm text-[#a6adc8]">Opportunity #{total} in active CRM set</span>
                </div>
                {shortlist.length > 1 ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {shortlist.map((opportunity) => (
                      <button
                        key={opportunity.id}
                        type="button"
                        onClick={() => setActiveId(opportunity.id)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                          opportunity.id === activeOpportunity.id
                            ? 'border-[#89b4fa] bg-[#45475a] text-[#cdd6f4]'
                            : 'border-[#45475a] bg-[#1e1e2e] text-[#a6adc8] hover:bg-[#0f2750]'
                        }`}
                      >
                        {opportunity.title}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="w-full rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6 xl:w-[320px]">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#a6adc8]">Confidence Score</p>
                  <div className="relative flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsMethodologyOpen((value) => !value);
                        setIsConfidenceMenuOpen(false);
                      }}
                      className="rounded-md border border-[#6c7086] bg-[#313244] p-1.5 text-[#a6adc8] hover:bg-[#585b70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
                      aria-label="Open opportunity methodology"
                      aria-expanded={isMethodologyOpen}
                    >
                      <Info className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsConfidenceMenuOpen((value) => !value);
                        setIsMethodologyOpen(false);
                      }}
                      className="rounded-md border border-[#6c7086] bg-[#313244] p-1.5 text-[#a6adc8] hover:bg-[#585b70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
                      aria-label="Edit confidence score"
                      aria-expanded={isConfidenceMenuOpen}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </button>

                    {isMethodologyOpen ? (
                      <div className="absolute right-0 top-10 z-10 w-72 rounded-lg border border-[#45475a] bg-[#1e1e2e] p-3 text-xs text-[#bac2de] shadow-[0_16px_30px_rgba(2,8,24,0.55)]">
                        <p className="mb-2 uppercase tracking-[0.14em] text-[#a6adc8]">Methodology</p>
                        <ul className="space-y-1.5 leading-5">
                          <li>Confidence score is stored per opportunity and can be manually updated from this card.</li>
                          <li>Sentiment label is rule-based: probability above 70 is Optimistic, otherwise Neutral to cautious.</li>
                          <li>No custom-trained ML model is used for this sentiment tag in current MVP.</li>
                          <li>Gemini powers Ask Orion responses, not this deterministic sentiment label.</li>
                        </ul>
                      </div>
                    ) : null}

                    {isConfidenceMenuOpen ? (
                      <div className="absolute right-0 z-10 mt-2 w-56 rounded-lg border border-[#45475a] bg-[#1e1e2e] p-3 shadow-[0_16px_30px_rgba(2,8,24,0.55)]">
                        <p className="mb-2 text-xs uppercase tracking-[0.14em] text-[#a6adc8]">Edit Confidence</p>
                        <div className="mb-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => adjustConfidence(-5)}
                            className="rounded-md border border-[#45475a] bg-[#313244] px-2 py-1 text-xs font-semibold text-[#cdd6f4] hover:bg-[#45475a]"
                          >
                            -5
                          </button>
                          <input
                            type="number"
                            min={0}
                            max={100}
                            value={confidenceInput}
                            onChange={(event) => setConfidenceInput(event.target.value)}
                            className="w-16 rounded-md border border-[#45475a] bg-[#181825] px-2 py-1 text-center text-xs text-[#cdd6f4] focus:border-[#89b4fa] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => adjustConfidence(5)}
                            className="rounded-md border border-[#45475a] bg-[#313244] px-2 py-1 text-xs font-semibold text-[#cdd6f4] hover:bg-[#45475a]"
                          >
                            +5
                          </button>
                        </div>
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setIsConfidenceMenuOpen(false)}
                            className="rounded-md border border-[#45475a] bg-[#313244] px-2 py-1 text-xs font-semibold text-[#bac2de] hover:bg-[#45475a]"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleSaveConfidence()}
                            disabled={isSavingConfidence}
                            className="rounded-md bg-[#cba6f7] px-2 py-1 text-xs font-semibold text-[#11111b] hover:bg-[#b4befe] disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {isSavingConfidence ? 'Saving...' : 'Save'}
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
                <p className="mt-2 text-7xl font-semibold text-[#cba6f7]">{activeOpportunity.probability}<span className="text-3xl">%</span></p>
                <p className="mt-3 text-lg text-[#a6adc8]">Probability is currently driven by {activeOpportunity.stage.name.toLowerCase()} stage momentum and activity trend.</p>
                <p className="mt-3 text-xs text-[#a6adc8]">
                  {confidenceHistoryByOpportunity[activeOpportunity.id] ?? 'History: no manual confidence updates yet'}
                </p>
                {confidenceMessage ? (
                  <p className="mt-2 text-xs text-[#a6adc8]">{confidenceMessage}</p>
                ) : null}
              </div>
            </div>

            <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_0.9fr]">
              <section className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6">
                <h2 className="mb-6 text-2xl font-semibold text-[#cdd6f4] sm:text-4xl">Opportunity Summary</h2>
                <div className="mb-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 text-xs uppercase tracking-[0.14em] text-[#a6adc8]">Projected Value</p>
                    <p className="text-2xl font-semibold text-[#cdd6f4] sm:text-4xl">{formatCurrency(activeOpportunity.value)}</p>
                  </div>
                  <div>
                    <p className="mb-2 text-xs uppercase tracking-[0.14em] text-[#a6adc8]">Contact Point</p>
                    <p className="text-2xl font-semibold text-[#cdd6f4] sm:text-3xl">{activeOpportunity.contact ? `${activeOpportunity.contact.firstName} ${activeOpportunity.contact.lastName}` : 'Not linked'}</p>
                  </div>
                  <div>
                    <p className="mb-2 text-xs uppercase tracking-[0.14em] text-[#a6adc8]">Sales Cycle</p>
                    <p className="text-xl text-[#cdd6f4] sm:text-3xl">Day {daysInCycle(activeOpportunity.createdAt)} in cycle</p>
                  </div>
                  <div>
                    <p className="mb-2 text-xs uppercase tracking-[0.14em] text-[#a6adc8]">Key Barrier</p>
                    <p className="text-xl text-[#ff95ad] sm:text-3xl">{keyBarrier(activeOpportunity.probability)}</p>
                  </div>
                </div>
                <div className="rounded-lg border border-[#45475a] bg-[#1e1e2e] p-4">
                  <p className="mb-2 text-xs uppercase tracking-[0.14em] text-[#a6adc8]">Active Focus Area</p>
                  <p className="text-xl text-[#dce8ff] sm:text-3xl">Execution Guidance</p>
                  <p className="mt-2 text-[15px] leading-6 text-[#a6adc8]">{activeFocus(activeOpportunity)}</p>
                </div>
              </section>

              <div className="space-y-5">
                <section className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6">
                  <h3 className="mb-5 text-2xl font-semibold text-[#cdd6f4] sm:text-4xl">Predictive Upsell</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xl font-semibold text-[#cdd6f4] sm:text-3xl">Advisory Expansion Path</p>
                      <p className="text-[15px] text-[#a6adc8]">{upsellIdea(activeOpportunity)}</p>
                    </div>
                    <div>
                      <p className="text-xl font-semibold text-[#cdd6f4] sm:text-3xl">Risk Mitigation Add-on</p>
                      <p className="text-[15px] text-[#a6adc8]">Recommend milestone-based onboarding and governance review checkpoints.</p>
                    </div>
                  </div>
                </section>

                <section className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6">
                  <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[#a6adc8]">Orion Strategy Tip</p>
                  <p className="text-lg text-[#cdd6f4] sm:text-3xl">{strategyTip(activeOpportunity)}</p>
                </section>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_0.9fr]">
              <section className="rounded-xl border border-[#45475a] bg-[#181825] p-6">
                <h3 className="mb-5 text-2xl font-semibold text-[#cdd6f4] sm:text-4xl">Automated Interaction Timeline</h3>
                <div className="space-y-4 text-[#a6adc8]">
                  <div className="rounded-lg border border-[#45475a] bg-[#1e1e2e] p-4">
                    <p className="text-xl text-[#cdd6f4] sm:text-3xl">Opportunity Created</p>
                    <p className="text-[15px]">Initial record created on {formatDate(activeOpportunity.createdAt)}</p>
                  </div>
                  <div className="rounded-lg border border-[#45475a] bg-[#1e1e2e] p-4">
                    <p className="text-xl text-[#cdd6f4] sm:text-3xl">Last Update</p>
                    <p className="text-[15px]">Latest modification captured on {formatDate(activeOpportunity.updatedAt)}</p>
                  </div>
                  <div className="rounded-lg border border-[#45475a] bg-[#1e1e2e] p-4">
                    <p className="text-xl text-[#cdd6f4] sm:text-3xl">Expected Closure Window</p>
                    <p className="text-[15px]">Target close date: {formatDate(activeOpportunity.expectedCloseDate)}</p>
                  </div>
                </div>
              </section>

              <div className="space-y-5">
                <section className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6 text-center">
                  <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-2xl border border-[#585b70] bg-[#142d56] text-2xl font-semibold text-[#cdd6f4]">
                    {activeOpportunity.contact
                      ? `${activeOpportunity.contact.firstName.charAt(0)}${activeOpportunity.contact.lastName.charAt(0)}`
                      : 'NA'}
                  </div>
                  <p className="text-3xl font-semibold text-[#cdd6f4] sm:text-4xl">
                    {activeOpportunity.contact
                      ? `${activeOpportunity.contact.firstName} ${activeOpportunity.contact.lastName}`
                      : 'No Contact'}
                  </p>
                  <p className="text-[#a6adc8]">{activeOpportunity.company?.name ?? 'No company linked'}</p>
                  <div className="mt-5 border-t border-[#45475a] pt-5 text-left">
                    <p className="mb-2 text-xs uppercase tracking-[0.14em] text-[#a6adc8]">Sentiment Analysis</p>
                    <p className="text-sm text-[#94e2d5]">{activeOpportunity.probability >= 70 ? 'Optimistic' : 'Neutral to cautious'}</p>
                  </div>
                </section>

                <section className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6">
                  <h4 className="mb-3 text-2xl font-semibold text-[#cdd6f4] sm:text-3xl">Recent Mentions</h4>
                  <p className="mb-4 text-[15px] leading-6 text-[#a6adc8]">Current focus remains on reducing execution risk and validating delivery milestones for stage {activeOpportunity.stage.name}.</p>
                  <Link href="/ask-orion" className="block w-full rounded-lg border border-[#45475a] bg-[#313244] py-2.5 text-center text-sm font-semibold text-[#cdd6f4] hover:bg-[#585b70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]">Draft Response</Link>
                </section>
              </div>
            </div>

            <div className="sticky bottom-20 mt-6 flex justify-end md:bottom-6">
              <div
                className={`overflow-hidden rounded-2xl border border-[#45475a] bg-[#1e1e2e]/95 shadow-[0_20px_40px_rgba(4,10,24,0.5)] backdrop-blur transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isAskOrionExpanded
                    ? 'w-full max-w-[760px] opacity-100 translate-y-0'
                    : 'w-[170px] opacity-100 translate-y-0 shadow-[0_14px_30px_rgba(124,92,255,0.35)]'
                }`}
              >
                {!isAskOrionExpanded ? (
                  <button
                    type="button"
                    onClick={() => setIsAskOrionExpanded(true)}
                    className="group flex h-12 w-full items-center gap-2 bg-[linear-gradient(135deg,#112a53,#0d2448)] px-3 text-[#cdd6f4] hover:bg-[linear-gradient(135deg,#143466,#0f2b57)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
                    aria-label="Expand Ask Orion"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#6c7086] bg-[#173462] text-[#b4befe]">
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-semibold tracking-[0.01em]">Ask Orion</span>
                    <span className="ml-auto h-2.5 w-2.5 rounded-full bg-[#94e2d5] opacity-90 animate-[pulse_1.8s_ease-in-out_infinite]" />
                  </button>
                ) : (
                  <div className="flex items-center gap-3 px-4 py-3">
                    <Sparkles className="h-4 w-4 shrink-0 text-[#cba6f7]" />
                    <p className="flex-1 text-sm text-[#a6adc8] opacity-100 transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]">
                      Ask Orion about this deal... (e.g. what are the main risks? or draft an email)
                    </p>
                    <span className="text-[#a6adc8]" aria-hidden="true">
                      <Mic className="h-4 w-4" />
                    </span>
                    <Link
                      href="/ask-orion"
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#cba6f7] text-[#240e48] hover:bg-[#b4befe] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
                      aria-label="Open Ask Orion"
                    >
                      <SendHorizontal className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setIsAskOrionExpanded(false)}
                      className="rounded-lg border border-[#45475a] bg-[#313244] px-2 py-1 text-xs font-semibold text-[#bac2de] hover:bg-[#45475a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
                      aria-label="Collapse Ask Orion"
                    >
                      Close
                    </button>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : null}

        {!loading && !error && !activeOpportunity ? (
          <div className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6 text-[#a6adc8]">
            No opportunities found yet. Use Add Opportunity to create your first live record.
          </div>
        ) : null}
      </div>
    </div>
  );
}






