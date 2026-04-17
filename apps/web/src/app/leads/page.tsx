'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  Bell,
  Clock3,
  Filter,
  Menu,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  UserCircle2,
  X,
  Zap,
} from 'lucide-react';
import {
  createLead,
  deleteLead,
  getCompanies,
  getLeads,
  getOpportunities,
  type CompanyRecord,
  type LeadRecord,
  type OpportunityRecord,
} from '@/lib/api';
import AskOrionDock from '@/components/AskOrionDock';
import WorkspaceTopNav from '@/components/WorkspaceTopNav';

type FilterMode = 'all' | 'high' | 'recent';

const scoreByStatus: Record<LeadRecord['status'], number> = {
  NEW: 42,
  CONTACTED: 58,
  QUALIFIED: 81,
  CONVERTED: 96,
  LOST: 16,
};

const actionByStatus: Record<LeadRecord['status'], string> = {
  NEW: 'Run first-touch outreach',
  CONTACTED: 'Schedule follow-up call',
  QUALIFIED: 'Send pricing and proposal',
  CONVERTED: 'Move to opportunity success plan',
  LOST: 'Review loss reason and re-engage later',
};

const labelByStatus: Record<LeadRecord['status'], string> = {
  NEW: 'New',
  CONTACTED: 'Contacted',
  QUALIFIED: 'Qualified',
  CONVERTED: 'Converted',
  LOST: 'Lost',
};

function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

interface LeadFormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  source: string;
  companyId: string;
}

const initialLeadForm: LeadFormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  source: '',
  companyId: '',
};

interface CaptureActivityBar {
  key: string;
  label: string;
  dateLabel: string;
  count: number;
  height: number;
  isToday: boolean;
}

function toDayKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function toRecordDayKey(value: string): string | null {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  parsed.setHours(0, 0, 0, 0);
  return toDayKey(parsed);
}

function LeadsPageContent(): React.ReactElement {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const stageFilterId = searchParams.get('stageId');
  const stageFilterName = searchParams.get('stageName');

  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [opportunities, setOpportunities] = useState<OpportunityRecord[]>([]);
  const [companies, setCompanies] = useState<CompanyRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);
  const [leadForm, setLeadForm] = useState<LeadFormState>(initialLeadForm);
  const [selectedCaptureDayKey, setSelectedCaptureDayKey] = useState<string | null>(null);
  const [isMobileHeaderMenuOpen, setIsMobileHeaderMenuOpen] = useState(false);
  const [deletingLeadId, setDeletingLeadId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadLeads(): Promise<void> {
      try {
        setLoading(true);
        setError(null);
        const [leadResult, companyResult, opportunityResult] = await Promise.all([
          getLeads(0, 200),
          getCompanies(0, 200),
          getOpportunities(0, 500),
        ]);

        if (!active) {
          return;
        }
        setLeads(leadResult.items);
        setTotal(leadResult.total);
        setCompanies(companyResult.items);
        setOpportunities(opportunityResult.items);
      } catch (loadError) {
        if (!active) {
          return;
        }
        setError(loadError instanceof Error ? loadError.message : 'Failed to load leads');
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadLeads();

    return () => {
      active = false;
    };
  }, []);

  const stageCompanyIds = useMemo(() => {
    if (!stageFilterId) {
      return null;
    }

    const ids = opportunities
      .filter((opportunity) => opportunity.stageId === stageFilterId)
      .map((opportunity) => opportunity.company?.id)
      .filter((value): value is string => Boolean(value));

    return new Set(ids);
  }, [opportunities, stageFilterId]);

  const qualifiedCount = useMemo(
    () => leads.filter((lead) => lead.status === 'QUALIFIED' || lead.status === 'CONVERTED').length,
    [leads]
  );

  const filteredLeads = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    let next = leads;

    if (query) {
      next = next.filter((lead) => {
        const fullName = `${lead.firstName} ${lead.lastName}`.toLowerCase();
        const company = lead.company?.name?.toLowerCase() ?? '';
        return (
          fullName.includes(query) ||
          lead.email.toLowerCase().includes(query) ||
          company.includes(query)
        );
      });
    }

    if (filterMode === 'high') {
      next = next.filter((lead) => scoreByStatus[lead.status] >= 80);
    }

    if (stageFilterId) {
      if (!stageCompanyIds || stageCompanyIds.size === 0) {
        next = [];
      } else {
        next = next.filter((lead) => {
          const companyId = lead.company?.id;
          return Boolean(companyId && stageCompanyIds.has(companyId));
        });
      }
    }

    if (selectedCaptureDayKey) {
      next = next.filter((lead) => toRecordDayKey(lead.createdAt) === selectedCaptureDayKey);
    }

    if (filterMode === 'recent') {
      next = [...next].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }

    return next;
  }, [filterMode, leads, searchTerm, selectedCaptureDayKey, stageCompanyIds, stageFilterId]);

  const captureActivity = useMemo<CaptureActivityBar[]>(() => {
    const windowDays = 7;
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - (windowDays - 1));

    const buckets = Array.from({ length: windowDays }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);

      return {
        key: toDayKey(date),
        label: date.toLocaleDateString('en-IN', { weekday: 'short' }),
        dateLabel: date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
        count: 0,
        isToday: index === windowDays - 1,
      };
    });

    const indexByDay = new Map(buckets.map((bucket, index) => [bucket.key, index]));

    for (const lead of leads) {
      const leadDayKey = toRecordDayKey(lead.createdAt);
      if (!leadDayKey) {
        continue;
      }

      const dayIndex = indexByDay.get(leadDayKey);
      if (dayIndex !== undefined) {
        buckets[dayIndex].count += 1;
      }
    }

    const maxCount = Math.max(...buckets.map((bucket) => bucket.count), 1);

    return buckets.map((bucket) => ({
      ...bucket,
      height: bucket.count === 0 ? 12 : Math.max(18, Math.round((bucket.count / maxCount) * 100)),
    }));
  }, [leads]);

  const captureTotal = useMemo(
    () => captureActivity.reduce((sum, bucket) => sum + bucket.count, 0),
    [captureActivity]
  );

  const capturePeak = useMemo(() => {
    if (captureActivity.length === 0) {
      return null;
    }

    return captureActivity.reduce((peak, current) =>
      current.count > peak.count ? current : peak
    );
  }, [captureActivity]);

  const selectedCaptureBar = useMemo(
    () => captureActivity.find((bar) => bar.key === selectedCaptureDayKey) ?? null,
    [captureActivity, selectedCaptureDayKey]
  );

  async function handleCreateLead(event: React.FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    setSubmitMessage(null);

    try {
      setIsSubmitting(true);

      await createLead({
        firstName: leadForm.firstName.trim(),
        lastName: leadForm.lastName.trim(),
        email: leadForm.email.trim().toLowerCase(),
        phone: leadForm.phone.trim() || undefined,
        source: leadForm.source.trim() || undefined,
        companyId: leadForm.companyId || undefined,
      });

      const refreshed = await getLeads(0, 200);
      setLeads(refreshed.items);
      setTotal(refreshed.total);
      setLeadForm(initialLeadForm);
      setIsCreateOpen(false);
      setSubmitMessage('Lead created successfully.');
    } catch (submitError) {
      setSubmitMessage(submitError instanceof Error ? submitError.message : 'Failed to create lead');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteLead(lead: LeadRecord): Promise<void> {
    const fullName = `${lead.firstName} ${lead.lastName}`;
    const shouldDelete = window.confirm(`Delete contact ${fullName}? This action cannot be undone.`);

    if (!shouldDelete) {
      return;
    }

    try {
      setDeletingLeadId(lead.id);
      setSubmitMessage(null);

      await deleteLead(lead.id);

      setLeads((current) => current.filter((item) => item.id !== lead.id));
      setTotal((current) => Math.max(0, current - 1));
      setSubmitMessage(`${fullName} deleted.`);
    } catch (deleteError) {
      setSubmitMessage(deleteError instanceof Error ? deleteError.message : 'Failed to delete contact');
    } finally {
      setDeletingLeadId(null);
    }
  }

  return (
    <div className="workspace-shell min-h-screen bg-transparent px-4 pb-24 pt-5 text-[#cdd6f4] sm:px-6 lg:px-8 md:pb-8">
      <header className="mb-8 flex flex-col gap-4 border-b border-[#313244] pb-4 sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:pb-0">
        <div className="relative w-full sm:w-[280px]">
          <Search className="w-4 h-4 text-[#7288b3] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search leads or contacts..."
            className="w-full rounded-xl border border-[#313244] bg-[#081c3d] py-2.5 pl-9 pr-3 text-sm text-[#a6adc8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
          />
        </div>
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
          <button
            type="button"
            onClick={() => setIsCreateOpen((value) => !value)}
            className="rounded-xl border border-[#6c7086] bg-[#313244] px-5 py-2 text-sm font-semibold text-[#cdd6f4] hover:bg-[#585b70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
          >
            {isCreateOpen ? 'Close Form' : 'Add Lead'}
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
            <h2 className="mb-4 text-xl font-semibold text-[#cdd6f4]">Create Lead</h2>
            <form onSubmit={handleCreateLead} className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <input
                required
                value={leadForm.firstName}
                onChange={(event) => setLeadForm((prev) => ({ ...prev, firstName: event.target.value }))}
                placeholder="First name"
                className="rounded-lg border border-[#45475a] bg-[#181825] px-3 py-2 text-sm text-[#cdd6f4] placeholder:text-[#9399b2] focus:border-[#89b4fa] focus:outline-none"
              />
              <input
                required
                value={leadForm.lastName}
                onChange={(event) => setLeadForm((prev) => ({ ...prev, lastName: event.target.value }))}
                placeholder="Last name"
                className="rounded-lg border border-[#45475a] bg-[#181825] px-3 py-2 text-sm text-[#cdd6f4] placeholder:text-[#9399b2] focus:border-[#89b4fa] focus:outline-none"
              />
              <input
                required
                type="email"
                value={leadForm.email}
                onChange={(event) => setLeadForm((prev) => ({ ...prev, email: event.target.value }))}
                placeholder="Email"
                className="rounded-lg border border-[#45475a] bg-[#181825] px-3 py-2 text-sm text-[#cdd6f4] placeholder:text-[#9399b2] focus:border-[#89b4fa] focus:outline-none"
              />
              <input
                value={leadForm.phone}
                onChange={(event) => setLeadForm((prev) => ({ ...prev, phone: event.target.value }))}
                placeholder="Phone (optional)"
                className="rounded-lg border border-[#45475a] bg-[#181825] px-3 py-2 text-sm text-[#cdd6f4] placeholder:text-[#9399b2] focus:border-[#89b4fa] focus:outline-none"
              />
              <input
                value={leadForm.source}
                onChange={(event) => setLeadForm((prev) => ({ ...prev, source: event.target.value }))}
                placeholder="Source (e.g. Inbound Forms)"
                className="rounded-lg border border-[#45475a] bg-[#181825] px-3 py-2 text-sm text-[#cdd6f4] placeholder:text-[#9399b2] focus:border-[#89b4fa] focus:outline-none"
              />
              <select
                value={leadForm.companyId}
                onChange={(event) => setLeadForm((prev) => ({ ...prev, companyId: event.target.value }))}
                className="rounded-lg border border-[#45475a] bg-[#181825] px-3 py-2 text-sm text-[#cdd6f4] focus:border-[#89b4fa] focus:outline-none"
              >
                <option value="">No company linked</option>
                {companies.map((company) => (
                  <option key={company.id} value={company.id}>{company.name}</option>
                ))}
              </select>

              <div className="md:col-span-2 flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setLeadForm(initialLeadForm);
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
                  {isSubmitting ? 'Creating...' : 'Create Lead'}
                </button>
              </div>
            </form>
          </section>
        ) : null}

        <div className="mb-5 flex flex-col items-start justify-between gap-4 lg:flex-row">
          <div>
            <h1 className="text-3xl font-semibold text-[#cdd6f4] sm:text-5xl">Leads &amp; Contacts</h1>
            <p className="mt-2 text-lg text-[#a6adc8] sm:text-3xl">Orion is tracking <span className="text-[#cba6f7] font-semibold">{qualifiedCount}</span> qualified leads in your live CRM.</p>
          </div>
          <div className="mt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setFilterMode(filterMode === 'high' ? 'all' : 'high')}
              className="px-6 py-3 rounded-xl bg-[#0e2447] border border-[#45475a] text-[#cdd6f4] font-semibold hover:bg-[#14315f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
            >
              <Filter className="inline w-4 h-4 mr-2" />
              High Score
            </button>
            <button
              type="button"
              onClick={() => setFilterMode(filterMode === 'recent' ? 'all' : 'recent')}
              className="px-6 py-3 rounded-xl bg-[#141f3e] border border-[#45475a] text-[#cdd6f4] font-semibold hover:bg-[#1a2852] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
            >
              <Clock3 className="inline w-4 h-4 mr-2" />
              Recent Activity
            </button>
          </div>
        </div>

        {selectedCaptureBar ? (
          <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-[#27436f] bg-[#1e1e2e] px-3 py-2 text-xs text-[#a6adc8]">
            <span>
              Capture day filter: {selectedCaptureBar.label}, {selectedCaptureBar.dateLabel} ({selectedCaptureBar.count} leads)
            </span>
            <button
              type="button"
              onClick={() => setSelectedCaptureDayKey(null)}
              className="rounded-md border border-[#6c7086] bg-[#313244] px-2 py-1 font-semibold text-[#bac2de] hover:bg-[#585b70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
            >
              Reset day filter
            </button>
          </div>
        ) : null}

        {stageFilterId ? (
          <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-[#45475a] bg-[#1e1e2e] px-3 py-2 text-xs text-[#bac2de]">
            <span>
              Auto-filter from Pipeline Momentum: {stageFilterName || 'Selected stage'} ({filteredLeads.length} leads)
            </span>
            <button
              type="button"
              onClick={() => router.replace(pathname)}
              className="rounded-md border border-[#6c7086] bg-[#313244] px-2 py-1 font-semibold text-[#bac2de] hover:bg-[#585b70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
            >
              Clear stage filter
            </button>
          </div>
        ) : null}

        <section className="mb-6 overflow-x-auto rounded-xl border border-[#313244] bg-[#181825]">
          <div className="grid min-w-[980px] grid-cols-[2fr_1fr_1fr_1.2fr_1.5fr_0.5fr] border-b border-[#313244] px-6 py-4 text-xs uppercase tracking-[0.14em] text-[#9399b2]">
            <span>Lead Name</span>
            <span>AI Score</span>
            <span>Source</span>
            <span>Status</span>
            <span>Next Action</span>
            <span>Action</span>
          </div>

          {loading ? (
            <div className="px-6 py-8 text-[#a6adc8]">Loading leads...</div>
          ) : null}

          {error ? (
            <div className="px-6 py-8 text-[#f38ba8]">{error}</div>
          ) : null}

          {!loading && !error && filteredLeads.length === 0 ? (
            <div className="px-6 py-8 text-[#a6adc8]">
              {stageFilterId
                ? `No leads found for pipeline stage ${stageFilterName || 'selected stage'} with current filters.`
                : selectedCaptureBar
                ? `No leads found for ${selectedCaptureBar.label}, ${selectedCaptureBar.dateLabel} with current filters.`
                : 'No leads found for the current filter.'}
            </div>
          ) : null}

          {filteredLeads.map((lead) => (
            <div key={lead.id} className="grid min-w-[980px] grid-cols-[2fr_1fr_1fr_1.2fr_1.5fr_0.5fr] items-center border-b border-[#102548] px-6 py-5 last:border-b-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#11284d] text-[#cba6f7] font-semibold flex items-center justify-center">{getInitials(lead.firstName, lead.lastName)}</div>
                <div>
                  <p className="text-xl font-semibold leading-tight text-[#cdd6f4] sm:text-3xl">{lead.firstName} {lead.lastName}</p>
                  <p className="text-[#9399b2] text-[15px]">{lead.company?.name ?? 'No company linked'}</p>
                </div>
              </div>

              <div>
                <span className="px-4 py-1.5 rounded-full bg-[#cba6f7] text-[#11111b] text-sm font-semibold inline-flex items-center gap-1">
                  {scoreByStatus[lead.status]}
                  <Zap className="w-3 h-3" />
                </span>
              </div>

              <div className="text-[#a6adc8]">
                <p className="text-sm">{lead.source ?? 'Unknown'}</p>
              </div>

              <div>
                <span className="px-3 py-1 rounded-full text-xs uppercase tracking-[0.12em] bg-[#11353e] text-[#94e2d5]">{labelByStatus[lead.status]}</span>
              </div>

              <div className="text-[15px] text-[#a6adc8]">{actionByStatus[lead.status]}</div>

              <div className="flex items-center gap-2">
                <Link href="/ask-orion" className="text-[#a6adc8] hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]">
                  Ask
                </Link>
                <button
                  type="button"
                  onClick={() => void handleDeleteLead(lead)}
                  disabled={deletingLeadId === lead.id}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#5e3b52] bg-[#2a1a26] text-[#f2a7bd] hover:bg-[#3a2230] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5bde6] disabled:cursor-not-allowed disabled:opacity-60"
                  aria-label={`Delete ${lead.firstName} ${lead.lastName}`}
                  title="Delete contact"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}

          <div className="flex min-w-[980px] items-center justify-between px-6 py-4 text-sm text-[#9399b2]">
            <span>Showing {filteredLeads.length === 0 ? 0 : 1} to {filteredLeads.length} of {total} leads</span>
            <div className="flex items-center gap-2">
              <button type="button" className="w-8 h-8 rounded bg-[#cba6f7] text-[#11111b] font-semibold">1</button>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_0.9fr]">
          <section className="rounded-xl border border-[#313244] bg-[#181825] p-6">
            <h2 className="mb-5 text-2xl font-semibold text-[#cdd6f4] sm:text-4xl">Capture Activity</h2>
            <div className="h-[230px]">
              <div className="flex h-[190px] items-end gap-3">
                {captureActivity.map((bar) => (
                  <button
                    key={bar.key}
                    type="button"
                    onClick={() =>
                      setSelectedCaptureDayKey((current) => (current === bar.key ? null : bar.key))
                    }
                    aria-pressed={selectedCaptureDayKey === bar.key}
                    className="group flex h-full flex-1 items-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
                    title={`${bar.label}, ${bar.dateLabel}: ${bar.count} leads`}
                  >
                    <div
                      className="w-full rounded-md transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5"
                      style={{
                        height: `${bar.height}%`,
                        background:
                          selectedCaptureDayKey === bar.key
                            ? 'linear-gradient(180deg,#b4befe,#cba6f7)'
                            : bar.isToday
                              ? 'linear-gradient(180deg,#b4befe,#cba6f7)'
                              : '#0f2951',
                        opacity: selectedCaptureDayKey && selectedCaptureDayKey !== bar.key ? 0.55 : 1,
                      }}
                    />
                  </button>
                ))}
              </div>
              <div className="mt-2 grid grid-cols-7 gap-3 text-center text-[11px] uppercase tracking-[0.1em] text-[#9399b2]">
                {captureActivity.map((bar) => (
                  <span
                    key={`${bar.key}-label`}
                    className={selectedCaptureDayKey === bar.key ? 'text-[#b4befe]' : undefined}
                  >
                    {bar.label}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-4 text-xs text-[#a6adc8]">
              Last 7 days: {captureTotal} leads captured. Peak {capturePeak?.count ?? 0} on {capturePeak?.label ?? 'N/A'}.
            </p>
          </section>

          <section className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6">
            <Sparkles className="w-5 h-5 text-[#cba6f7] mb-6" />
            <h3 className="mb-3 text-2xl font-semibold text-[#cdd6f4] sm:text-4xl">AI Predictor</h3>
            <p className="mb-8 text-lg leading-8 text-[#a6adc8] sm:text-3xl">Live CRM now has <span className="text-[#cdd6f4] font-semibold">{total}</span> leads and contacts available for AI scoring.</p>
            <Link href="/analytics" className="block w-full rounded-xl border border-[#294476] bg-[#313244] py-3 text-center text-[#cdd6f4] font-semibold hover:bg-[#585b70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]">View Forecast</Link>
            <Link href="/ask-orion" className="mt-3 inline-block rounded-lg bg-[#cba6f7]/20 text-[#cba6f7] text-sm font-semibold py-2 px-5 hover:bg-[#cba6f7]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]">Ask</Link>
          </section>
        </div>

        <AskOrionDock
          scope="leads"
          prompt="Ask Orion to find high-value leads or draft an email..."
        />
      </div>
    </div>
  );
}

export default function LeadsPage(): React.ReactElement {
  return (
    <Suspense
      fallback={
        <div className="workspace-shell min-h-screen bg-transparent px-4 pb-24 pt-5 text-[#cdd6f4] sm:px-6 lg:px-8 md:pb-8">
          <div className="mx-auto max-w-6xl rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6 text-[#a6adc8]">
            Loading leads...
          </div>
        </div>
      }
    >
      <LeadsPageContent />
    </Suspense>
  );
}






