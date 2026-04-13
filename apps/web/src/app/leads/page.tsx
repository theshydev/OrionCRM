'use client';

import Link from 'next/link';
import { Bell, Calendar, Clock3, Filter, Mail, MoreVertical, Search, Settings, Sparkles, UserCircle2, Zap } from 'lucide-react';
import { emitDemoAction } from '@/lib/demo-actions';

const rows = [
  { initials: 'SM', name: 'Sarah Mitchell', company: 'Global Nexus Corp', score: 98, status: 'Interested', action: 'Schedule follow-up call' },
  { initials: 'JK', name: 'Julian Kross', company: 'Apex Venture Group', score: 82, status: 'Contacted', action: 'Send pricing deck' },
  { initials: 'EA', name: 'Elena Aris', company: 'EcoSystems Intl.', score: 74, status: 'Nurturing', action: 'Wait 48h for reply' },
  { initials: 'DW', name: 'David Wu', company: 'Nebula Soft', score: 92, status: 'Interested', action: 'Personalize demo invitation' },
];

export default function LeadsPage(): React.ReactElement {
  return (
    <div className="min-h-screen bg-[#020d24] px-4 pb-24 pt-5 text-[#d5e2ff] sm:px-6 lg:px-8 md:pb-8">
      <header className="mb-8 flex flex-col gap-4 border-b border-[#13203d] pb-4 sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:pb-0">
        <div className="relative w-full sm:w-[280px]">
          <Search className="w-4 h-4 text-[#7288b3] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            defaultValue="Search leads or contacts..."
            className="w-full rounded-xl border border-[#15284b] bg-[#081c3d] py-2.5 pl-9 pr-3 text-sm text-[#8ea2c8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"
          />
        </div>
        <nav className="flex flex-wrap items-center gap-4 text-[15px] text-[#8ea2c8] sm:gap-8">
          <Link href="/dashboard" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Dashboard</Link>
          <Link href="/leads" className="text-[#efe7ff] border-b-2 border-[#b084ff] pb-2 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Leads</Link>
          <Link href="/pipeline" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Pipeline</Link>
        </nav>
        <div className="flex flex-wrap items-center gap-3 text-[#93a6cc] sm:gap-4">
          <button type="button" onClick={() => emitDemoAction('Notifications opened (demo mode).')} className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><Bell className="w-4 h-4" /></button>
          <Link href="/settings" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><Settings className="w-4 h-4" /></Link>
          <button type="button" onClick={() => emitDemoAction('Lead creation form opened (demo mode).')} className="rounded-xl bg-[#b084ff] text-[#250d49] px-5 py-2 font-semibold text-sm hover:bg-[#be9cff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] active:scale-[0.99]">Add Lead</button>
          <button type="button" onClick={() => emitDemoAction('Profile menu opened (demo mode).')} className="w-8 h-8 rounded-full bg-[#193461] flex items-center justify-center hover:bg-[#1f3f73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><UserCircle2 className="w-4 h-4" /></button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto">
        <div className="mb-5 flex flex-col items-start justify-between gap-4 lg:flex-row">
          <div>
            <h1 className="text-3xl font-semibold text-white sm:text-5xl">Leads &amp; Contacts</h1>
            <p className="mt-2 text-lg text-[#90a3c9] sm:text-3xl">Orion has identified <span className="text-[#b084ff] font-semibold">124</span> qualified opportunities in the last 24 hours.</p>
          </div>
          <div className="mt-2 flex flex-wrap gap-3">
            <button type="button" onClick={() => emitDemoAction('Lead table filtered to high AI score (demo mode).')} className="px-6 py-3 rounded-xl bg-[#0e2447] border border-[#1c3260] text-white font-semibold hover:bg-[#14315f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><Filter className="inline w-4 h-4 mr-2" />High Score</button>
            <button type="button" onClick={() => emitDemoAction('Lead table sorted by recent activity (demo mode).')} className="px-6 py-3 rounded-xl bg-[#141f3e] border border-[#1c3260] text-white font-semibold hover:bg-[#1a2852] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><Clock3 className="inline w-4 h-4 mr-2" />Recent Activity</button>
          </div>
        </div>

        <section className="mb-6 overflow-x-auto rounded-xl border border-[#13284d] bg-[#051634]">
          <div className="grid min-w-[980px] grid-cols-[2fr_1fr_1fr_1.2fr_1.5fr_0.5fr] border-b border-[#13284d] px-6 py-4 text-xs uppercase tracking-[0.14em] text-[#7990bc]">
            <span>Lead Name</span>
            <span>AI Score</span>
            <span>Source</span>
            <span>Status</span>
            <span>Next Action</span>
            <span>Action</span>
          </div>

          {rows.map((row) => (
            <div key={row.name} className="grid min-w-[980px] grid-cols-[2fr_1fr_1fr_1.2fr_1.5fr_0.5fr] items-center border-b border-[#102548] px-6 py-5 last:border-b-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#11284d] text-[#b084ff] font-semibold flex items-center justify-center">{row.initials}</div>
                <div>
                  <p className="text-xl font-semibold leading-tight text-white sm:text-3xl">{row.name}</p>
                  <p className="text-[#8096c0] text-[15px]">{row.company}</p>
                </div>
              </div>

              <div>
                <span className="px-4 py-1.5 rounded-full bg-[#9f74ff] text-[#220d46] text-sm font-semibold inline-flex items-center gap-1">
                  {row.score}
                  <Zap className="w-3 h-3" />
                </span>
              </div>

              <div className="flex items-center gap-2 text-[#9fb2d8]">
                <button type="button" onClick={() => emitDemoAction(`Draft email prepared for ${row.name} (demo mode).`)} className="w-9 h-9 rounded-lg bg-[#0f2649] flex items-center justify-center hover:bg-[#173563] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><Mail className="w-4 h-4" /></button>
                <button type="button" onClick={() => emitDemoAction(`Follow-up meeting scheduled with ${row.name} (demo mode).`)} className="w-9 h-9 rounded-lg bg-[#0f2649] flex items-center justify-center hover:bg-[#173563] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><Calendar className="w-4 h-4" /></button>
              </div>

              <div>
                <span className="px-3 py-1 rounded-full text-xs uppercase tracking-[0.12em] bg-[#11353e] text-[#8fead9]">{row.status}</span>
              </div>

              <div className="text-[15px] text-[#aec0e3]">{row.action}</div>

              <div>
                <button type="button" onClick={() => emitDemoAction(`More actions opened for ${row.name} (demo mode).`)} className="text-[#8aa0cb] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><MoreVertical className="w-4 h-4" /></button>
              </div>
            </div>
          ))}

          <div className="flex min-w-[980px] items-center justify-between px-6 py-4 text-sm text-[#8096c0]">
            <span>Showing 1 to 4 of 124 leads</span>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => emitDemoAction('Moved to previous lead page (demo mode).')} className="w-8 h-8 rounded bg-[#0d1e3c] hover:bg-[#142a52] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">&lt;</button>
              <button type="button" onClick={() => emitDemoAction('Viewing lead page 1 (demo mode).')} className="w-8 h-8 rounded bg-[#9f74ff] text-[#220d46] font-semibold">1</button>
              <button type="button" onClick={() => emitDemoAction('Viewing lead page 2 (demo mode).')} className="w-8 h-8 rounded bg-[#0d1e3c] hover:bg-[#142a52] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">2</button>
              <button type="button" onClick={() => emitDemoAction('Moved to next lead page (demo mode).')} className="w-8 h-8 rounded bg-[#0d1e3c] hover:bg-[#142a52] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">&gt;</button>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_0.9fr]">
          <section className="rounded-xl border border-[#13284d] bg-[#04142e] p-6">
            <h2 className="mb-5 text-2xl font-semibold text-white sm:text-4xl">Capture Activity</h2>
            <div className="h-[210px] flex items-end gap-3">
              {[42, 64, 52, 78, 68, 90, 58].map((bar, idx) => (
                <div key={bar + idx} className="flex-1 rounded-md" style={{ height: `${bar}%`, background: idx === 5 ? 'linear-gradient(180deg,#c29dff,#a777ff)' : '#0f2951' }} />
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-[#1a2d52] bg-[#0a1f42] p-6">
            <Sparkles className="w-5 h-5 text-[#b084ff] mb-6" />
            <h3 className="mb-3 text-2xl font-semibold text-white sm:text-4xl">AI Predictor</h3>
            <p className="mb-8 text-lg leading-8 text-[#95a8d0] sm:text-3xl">Conversion probability has increased by <span className="text-[#d6e6ff] font-semibold">12%</span> this week based on engagement patterns.</p>
            <Link href="/analytics" className="block w-full rounded-xl border border-[#294476] bg-[#152d56] py-3 text-center text-white font-semibold hover:bg-[#1a396b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">View Forecast</Link>
            <button type="button" onClick={() => emitDemoAction('Orion generated lead recommendations (demo mode).')} className="mt-3 rounded-lg bg-[#9f74ff]/20 text-[#b993ff] text-sm font-semibold py-2 px-5 hover:bg-[#9f74ff]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Ask</button>
          </section>
        </div>

        <div className="sticky bottom-20 mt-6 md:bottom-6">
          <div className="rounded-2xl border border-[#17305a] bg-[#0b2247]/95 backdrop-blur px-5 py-3 flex items-center gap-4 shadow-[0_20px_40px_rgba(4,10,24,0.5)]">
            <div className="w-9 h-9 rounded-lg bg-[#b084ff] text-[#220d46] flex items-center justify-center"><Zap className="w-4 h-4" /></div>
            <p className="text-[#8fa5cf]">Ask Orion to find high-value leads or draft an email...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
