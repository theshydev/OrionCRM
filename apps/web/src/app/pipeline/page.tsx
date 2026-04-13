'use client';

import Link from 'next/link';
import { Bell, Mic, Settings, UserCircle2, Zap } from 'lucide-react';
import { emitDemoAction } from '@/lib/demo-actions';

function DealCard({
  name,
  value,
  probability,
  note,
  highlighted,
}: {
  name: string;
  value: string;
  probability: number;
  note?: string;
  highlighted?: boolean;
}): React.ReactElement {
  return (
    <article
      className={`rounded-xl border p-4 ${
        highlighted ? 'bg-[#12305c] border-[#36548a]' : 'bg-[#081b3a] border-[#15284b]'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <p className="text-xl font-semibold leading-tight text-white sm:text-3xl">{name}</p>
        <p className="text-xl font-semibold text-[#b084ff] sm:text-3xl">{value}</p>
      </div>
      <p className="text-xs uppercase tracking-[0.14em] text-[#8da2cb] mb-2">Win Probability</p>
      <p className="text-[#b9c9e6] mb-3">{probability}%</p>
      <div className="h-2 rounded-full bg-[#0a1a34] overflow-hidden mb-3">
        <div className="h-full rounded-full bg-[#b084ff]" style={{ width: `${probability}%` }} />
      </div>
      {note ? <p className="text-sm text-[#8fead9]">{note}</p> : null}
    </article>
  );
}

export default function PipelinePage(): React.ReactElement {
  return (
    <div className="min-h-screen bg-[#020d24] px-4 pb-24 pt-5 text-[#d5e2ff] sm:px-6 lg:px-8 md:pb-8">
      <header className="mb-8 flex flex-col gap-4 border-b border-[#13203d] pb-4 sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:pb-0">
        <nav className="flex flex-wrap items-center gap-4 text-[15px] text-[#8ea2c8] sm:gap-8">
          <Link href="/dashboard" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Dashboard</Link>
          <Link href="/leads" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Leads</Link>
          <Link href="/pipeline" className="text-[#efe7ff] border-b-2 border-[#b084ff] pb-2 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Pipeline</Link>
        </nav>
        <div className="flex flex-wrap items-center gap-3 text-[#93a6cc] sm:gap-4">
          <button type="button" onClick={() => emitDemoAction('Notifications opened (demo mode).')} className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><Bell className="w-4 h-4" /></button>
          <Link href="/settings" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><Settings className="w-4 h-4" /></Link>
          <button type="button" onClick={() => emitDemoAction('Lead creation form opened (demo mode).')} className="rounded-xl bg-[#b084ff] text-[#250d49] px-5 py-2 font-semibold text-sm hover:bg-[#be9cff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] active:scale-[0.99]">Add Lead</button>
          <button type="button" onClick={() => emitDemoAction('Profile menu opened (demo mode).')} className="w-8 h-8 rounded-full bg-[#193461] flex items-center justify-center hover:bg-[#1f3f73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><UserCircle2 className="w-4 h-4" /></button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="flex items-center gap-2 text-2xl font-semibold text-white sm:text-4xl"><span className="w-2 h-2 rounded-full bg-[#8ea2c8]" />Lead In</h2>
              <span className="w-7 h-7 rounded bg-[#10264a] flex items-center justify-center text-[#8ea2c8]">3</span>
            </div>
            <div className="space-y-4">
              <DealCard name="Marcus Chen" value="$45,000" probability={32} note="AI: High Velocity Lead" />
              <DealCard name="Elena Rodriguez" value="$12,400" probability={18} />
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="flex items-center gap-2 text-2xl font-semibold text-white sm:text-4xl"><span className="w-2 h-2 rounded-full bg-[#b084ff]" />Qualified</h2>
              <span className="w-7 h-7 rounded bg-[#10264a] flex items-center justify-center text-[#8ea2c8]">2</span>
            </div>
            <DealCard name="Julian Vance" value="$89,000" probability={64} note="Predicted Upsell: Cloud Expansion" highlighted />
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="flex items-center gap-2 text-2xl font-semibold text-white sm:text-4xl"><span className="w-2 h-2 rounded-full bg-[#b084ff]" />Proposal</h2>
              <span className="w-7 h-7 rounded bg-[#10264a] flex items-center justify-center text-[#8ea2c8]">1</span>
            </div>
            <DealCard name="Sarah Jenkins" value="$120,500" probability={78} />
          </section>
        </div>

        <div className="mt-10 flex max-w-3xl items-center gap-4 rounded-2xl border border-[#17305a] bg-[#0b2247]/95 px-5 py-3 shadow-[0_20px_40px_rgba(4,10,24,0.5)] backdrop-blur">
          <div className="w-9 h-9 rounded-lg bg-[#9f74ff] text-[#220d46] flex items-center justify-center"><Zap className="w-4 h-4" /></div>
          <p className="text-[#8fa5cf] flex-1">Ask Orion to predict upsell for specific leads...</p>
          <button type="button" onClick={() => emitDemoAction('Voice query capture started (demo mode).')} className="w-10 h-10 rounded-full bg-[#1a345f] text-[#9ec9df] hover:bg-[#244676] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]" aria-label="Voice input"><Mic className="w-4 h-4 mx-auto" /></button>
        </div>
      </div>
    </div>
  );
}
