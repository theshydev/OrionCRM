'use client';

import Link from 'next/link';
import { Bell, Bot, ChevronRight, Mic, SendHorizontal, Settings, Sparkles, UserCircle2 } from 'lucide-react';
import { emitDemoAction } from '@/lib/demo-actions';

export default function OpportunitiesPage(): React.ReactElement {
  return (
    <div className="min-h-screen bg-[#020d24] px-4 pb-24 pt-5 text-[#d5e2ff] sm:px-6 lg:px-8 md:pb-8">
      <header className="mb-8 flex flex-col gap-4 border-b border-[#13203d] pb-4 sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:pb-0">
        <nav className="flex flex-wrap items-center gap-4 text-[15px] text-[#8ea2c8] sm:gap-8">
          <Link href="/dashboard" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Dashboard</Link>
          <Link href="/leads" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Leads</Link>
          <Link href="/opportunities" className="text-[#efe7ff] border-b-2 border-[#b084ff] pb-2 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Opportunities</Link>
        </nav>
        <div className="flex flex-wrap items-center gap-3 text-[#93a6cc] sm:gap-4">
          <button type="button" onClick={() => emitDemoAction('Notifications opened (demo mode).')} className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><Bell className="w-4 h-4" /></button>
          <Link href="/settings" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><Settings className="w-4 h-4" /></Link>
          <button type="button" onClick={() => emitDemoAction('Lead creation form opened (demo mode).')} className="rounded-xl bg-[#b084ff] text-[#250d49] px-5 py-2 font-semibold text-sm hover:bg-[#be9cff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] active:scale-[0.99]">Add Lead</button>
          <button type="button" onClick={() => emitDemoAction('Profile menu opened (demo mode).')} className="w-8 h-8 rounded-full bg-[#193461] flex items-center justify-center hover:bg-[#1f3f73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><UserCircle2 className="w-4 h-4" /></button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex flex-col items-start justify-between gap-5 xl:flex-row">
          <div>
            <div className="flex items-center gap-2 text-sm text-[#8ea2c8] mb-3">
              <span>Opportunities</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white">Global Dynamics Expansion</span>
            </div>
            <h1 className="text-3xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">Global Dynamics<br />Series C Funding.</h1>
            <div className="flex items-center gap-3 mt-4 text-xs uppercase tracking-[0.14em]">
              <span className="px-3 py-1 rounded-full bg-[#89ecda] text-[#133f3a]">Enterprise Deal</span>
              <span className="px-3 py-1 rounded-full bg-[#111f47] text-[#9f74ff]">Closing Q4</span>
              <span className="text-[#8ea2c8] normal-case tracking-normal text-sm">Active Intelligence Follow-up</span>
            </div>
          </div>
          <div className="w-full rounded-xl border border-[#1a2c54] bg-[#0a1f42] p-6 xl:w-[280px]">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8da2cb]">Confidence Score</p>
            <p className="text-7xl font-semibold text-[#b084ff] mt-2">92<span className="text-3xl">%</span></p>
            <p className="mt-3 text-lg text-[#9db0d5] sm:text-3xl">Probability has increased by <span className="text-white">+12%</span> following last night&apos;s stakeholder engagement.</p>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <section className="rounded-xl border border-[#1a2c54] bg-[#0a1f42] p-6">
            <h2 className="mb-6 text-2xl font-semibold text-white sm:text-4xl">Opportunity Summary</h2>
            <div className="mb-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#8da2cb] mb-2">Projected Value</p>
                <p className="text-2xl font-semibold text-white sm:text-4xl">$1,450,000</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#8da2cb] mb-2">Contact Point</p>
                <p className="text-2xl font-semibold text-white sm:text-3xl">Sarah Chen, CTO</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#8da2cb] mb-2">Sales Cycle</p>
                <p className="text-xl text-[#d6e5ff] sm:text-3xl">Day 42 of 60 (Ahead)</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#8da2cb] mb-2">Key Barrier</p>
                <p className="text-xl text-[#ff95ad] sm:text-3xl">Legacy Integration Fears</p>
              </div>
            </div>
            <div className="rounded-lg border border-[#1f3565] bg-[#081a38] p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-[#8da2cb] mb-2">Active Focus Area</p>
              <p className="text-xl text-[#dce8ff] sm:text-3xl">Human-Sounding Follow-up Active</p>
              <p className="text-[15px] text-[#90a3c9] mt-2 leading-6">Orion is currently simulating a consultative email thread addressing the CTO&apos;s specific concerns about API throughput from yesterday&apos;s call.</p>
            </div>
          </section>

          <div className="space-y-5">
            <section className="rounded-xl border border-[#1a2c54] bg-[#0a1f42] p-6">
              <h3 className="mb-5 text-2xl font-semibold text-white sm:text-4xl">Predictive Upsell</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xl font-semibold text-white sm:text-3xl">Quantum Compute Node <span className="text-xs px-2 py-1 rounded-full bg-[#143d42] text-[#89ecda] align-middle">High Probability</span></p>
                  <p className="text-[15px] text-[#97a9ce]">Current expansion trajectory suggests a 20% capacity shortfall by Q3. Proposal ready.</p>
                </div>
                <div>
                  <p className="text-xl font-semibold text-white sm:text-3xl">Edge Security Module</p>
                  <p className="text-[15px] text-[#97a9ce]">Logical attachment for their new EMEA data centers. Estimated +$120k ARR.</p>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-[#1a2c54] bg-[#0a1f42] p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-[#8da2cb] mb-3">Orion Strategy Tip</p>
              <p className="text-lg text-[#dde8ff] sm:text-3xl">The decision maker recently liked a post about modular architecture for scaling swappable nodes.</p>
            </section>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <section className="rounded-xl border border-[#1a2c54] bg-[#051634] p-6">
            <h3 className="mb-5 text-2xl font-semibold text-white sm:text-4xl">Automated Interaction Timeline</h3>
            <div className="space-y-4 text-[#9ab0d8]">
              <div className="rounded-lg border border-[#19305c] bg-[#081a38] p-4">
                <p className="text-xl text-white sm:text-3xl">Automation: Consultation Follow-up</p>
                <p className="text-[15px]">Sent to Sarah Chen • Human-sound simulation</p>
              </div>
              <div className="rounded-lg border border-[#19305c] bg-[#081a38] p-4">
                <p className="text-xl text-white sm:text-3xl">Outbound Call (14:02)</p>
                <p className="text-[15px]">Spoke with James Miller (VP Engineering) • 12 mins</p>
              </div>
              <div className="rounded-lg border border-[#19305c] bg-[#081a38] p-4">
                <p className="text-xl text-white sm:text-3xl">Contract Revision #2</p>
                <p className="text-[15px]">Internal shared draft • Legal team approved</p>
              </div>
            </div>
          </section>

          <div className="space-y-5">
            <section className="rounded-xl border border-[#1a2c54] bg-[#0a1f42] p-6 text-center">
              <div className="w-24 h-24 rounded-2xl mx-auto mb-4 overflow-hidden border border-[#27406d]">
                <img src="https://placehold.co/160x160" alt="Sarah Chen" className="w-full h-full object-cover" />
              </div>
              <p className="text-3xl font-semibold text-white sm:text-4xl">Sarah Chen</p>
              <p className="text-[#93a7ce]">Chief Technology Officer</p>
              <div className="mt-5 pt-5 border-t border-[#1c3260] text-left">
                <p className="text-xs uppercase tracking-[0.14em] text-[#8da2cb] mb-2">Sentiment Analysis</p>
                <p className="text-[#89ecda] text-sm">Optimistic</p>
              </div>
            </section>

            <section className="rounded-xl border border-[#1a2c54] bg-[#0a1f42] p-6">
              <h4 className="mb-3 text-2xl font-semibold text-white sm:text-3xl">Recent Mentions</h4>
              <p className="text-[15px] text-[#97a9ce] leading-6 mb-4">The team is concerned about the transition period. We need guaranteed 99.9% uptime during the migration.</p>
              <button type="button" onClick={() => emitDemoAction('Draft response generated from opportunity context (demo mode).')} className="w-full rounded-lg bg-[#152d56] border border-[#2a4578] py-2.5 text-white text-sm font-semibold hover:bg-[#1a396b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Draft Response</button>
            </section>
          </div>
        </div>

        <div className="sticky bottom-20 mt-6 md:bottom-6">
          <div className="rounded-2xl border border-[#17305a] bg-[#0b2247]/95 backdrop-blur px-5 py-3 flex items-center gap-4 shadow-[0_20px_40px_rgba(4,10,24,0.5)]">
            <Sparkles className="w-4 h-4 text-[#b084ff]" />
            <p className="text-[#8fa5cf] flex-1">Ask Orion about this deal... (e.g. what are the main risks? or draft an email)</p>
            <button type="button" onClick={() => emitDemoAction('Voice query capture started (demo mode).')} className="text-[#8fa5cf] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]" aria-label="Voice input"><Mic className="w-4 h-4" /></button>
            <button type="button" onClick={() => emitDemoAction('Orion answered your opportunity question (demo mode).')} className="w-11 h-11 rounded-xl bg-[#a777ff] text-[#240e48] flex items-center justify-center hover:bg-[#be9cff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] active:scale-[0.98]" aria-label="Send"><SendHorizontal className="w-5 h-5" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
