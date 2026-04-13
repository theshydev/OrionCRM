'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Bell, Bot, Mail, Plus, Rocket, Settings, Sparkles, UserCircle2 } from 'lucide-react';
import { emitDemoAction } from '@/lib/demo-actions';

function Toggle({ defaultEnabled, label }: { defaultEnabled: boolean; label: string }): React.ReactElement {
  const [enabled, setEnabled] = useState(defaultEnabled);

  return (
    <button
      type="button"
      onClick={() => {
        const nextValue = !enabled;
        setEnabled(nextValue);
        emitDemoAction(`${label} ${nextValue ? 'enabled' : 'disabled'} (demo mode).`);
      }}
      className={`w-10 h-6 rounded-full p-0.5 ${enabled ? 'bg-[#a777ff]' : 'bg-[#5d6b89]'} hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]`}
      aria-pressed={enabled}
    >
      <span className={`block w-5 h-5 rounded-full bg-white ${enabled ? 'ml-auto' : ''}`} />
    </button>
  );
}

export default function SettingsPage(): React.ReactElement {
  return (
    <div className="min-h-screen bg-[#020d24] px-4 pb-24 pt-5 text-[#d5e2ff] sm:px-6 lg:px-8 md:pb-8">
      <header className="mb-8 flex flex-col gap-4 border-b border-[#13203d] pb-4 sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:pb-0">
        <nav className="flex flex-wrap items-center gap-4 text-[15px] text-[#8ea2c8] sm:gap-8">
          <Link href="/dashboard" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Dashboard</Link>
          <Link href="/leads" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Leads</Link>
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
        <div className="mb-6 flex flex-col items-start justify-between gap-6 xl:flex-row">
          <div>
            <h1 className="mb-3 text-3xl font-semibold text-white sm:text-5xl lg:text-6xl">Automation Settings</h1>
            <p className="max-w-3xl text-lg text-[#96abd2] sm:text-2xl lg:text-3xl">Configure your intelligent workspace. Orion AI orchestrates your lead lifecycle through proprietary machine learning models, ensuring no opportunity is missed.</p>
          </div>
          <button type="button" onClick={() => emitDemoAction('Custom automation rule builder opened (demo mode).')} className="flex items-center justify-center gap-3 rounded-2xl bg-[#b084ff] px-6 py-4 text-base font-semibold text-[#220d46] hover:bg-[#be9cff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] active:scale-[0.99] sm:min-w-[250px] sm:px-8 sm:py-5 sm:text-[17px]"><Plus className="w-5 h-5" />Create Custom Rule</button>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_0.65fr]">
          <section className="rounded-xl border border-[#1a2c54] bg-[#0a1f42] p-6">
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-white sm:text-4xl lg:text-5xl"><Sparkles className="w-6 h-6 text-[#89ecda]" />Ask Orion Intelligence</h2>
            <p className="mb-5 text-lg leading-8 text-[#95a8d0] sm:text-2xl lg:text-3xl">The core logic of your CRM. Customize how the AI identifies Hot Opportunities based on behavioral patterns, historical conversion data, and semantic email analysis.</p>
            <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.14em]">
              <span className="px-4 py-2 rounded-md border border-[#27406d] bg-[#0b2248] text-[#8de9d7]">Sentiment Analysis</span>
              <span className="px-4 py-2 rounded-md border border-[#27406d] bg-[#0b2248] text-[#b084ff]">Intent Mapping</span>
              <span className="px-4 py-2 rounded-md border border-[#27406d] bg-[#0b2248] text-[#8de9d7]">Predictive Scoring</span>
            </div>
          </section>

          <section className="rounded-xl border-l-2 border-l-[#b084ff] border border-[#1a2c54] bg-[#081a38] p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8ca0c9]">Automations Active</p>
            <p className="mt-2 text-6xl font-semibold text-[#b084ff] sm:text-8xl">12</p>
            <p className="mt-3 text-lg text-[#95a8d0] sm:text-2xl lg:text-3xl">Saving your team approximately <span className="text-white font-semibold">34 hours</span> per week in manual entry.</p>
          </section>
        </div>

        <section className="mb-6">
          <h3 className="mb-4 text-2xl tracking-[0.14em] uppercase text-[#dde8ff] sm:text-4xl">Lead Capture Rules</h3>
          <div className="rounded-xl border border-[#1a2c54] bg-[#051634]">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-[#12284f] px-6 py-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#0f2649] flex items-center justify-center"><Mail className="w-4 h-4 text-[#b084ff]" /></div>
                <div>
                  <p className="text-2xl font-semibold text-white sm:text-3xl">Email Lead Ingestion</p>
                  <p className="text-[15px] text-[#95a8d0]">Automatically extract and create contact profiles from inbound business emails.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 rounded-full text-xs bg-[#133843] text-[#89ecda]">Active</span>
                <Toggle defaultEnabled label="Email Lead Ingestion" />
              </div>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#0f2649] flex items-center justify-center"><Bot className="w-4 h-4 text-[#b084ff]" /></div>
                <div>
                  <p className="text-2xl font-semibold text-white sm:text-3xl">Social Intent Sync</p>
                  <p className="text-[15px] text-[#95a8d0]">Monitor LinkedIn mentions and direct messages for potential sales inquiries.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 rounded-full text-xs bg-[#12284f] text-[#8ca0c9]">Inactive</span>
                <Toggle defaultEnabled={false} label="Social Intent Sync" />
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-[#1a2c54] bg-[#0a1f42] p-6">
            <h4 className="mb-4 text-2xl tracking-[0.12em] uppercase text-[#dde8ff] sm:text-4xl">AI Scoring Logic</h4>
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-semibold text-white sm:text-3xl">Threshold Alert</p>
                  <p className="text-[15px] text-[#95a8d0]">Notify team when lead score &gt; 85</p>
                </div>
                <Toggle defaultEnabled label="Threshold Alert" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-semibold text-white sm:text-3xl">Decay Prevention</p>
                  <p className="text-[15px] text-[#95a8d0]">Auto-flag leads untouched for 48h</p>
                </div>
                <Toggle defaultEnabled label="Decay Prevention" />
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-[#1a2c54] bg-[#0a1f42] p-6">
            <h4 className="mb-4 text-2xl tracking-[0.12em] uppercase text-[#dde8ff] sm:text-4xl">Outbound Automation</h4>
            <div className="rounded-xl border border-[#1f3565] bg-[#081a38] p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-2xl font-semibold text-white sm:text-3xl">Smart Follow-up</p>
                  <p className="text-[15px] text-[#95a8d0]">Trigger sequence after first contact if no reply within 3 days.</p>
                </div>
                <button type="button" onClick={() => emitDemoAction('Smart follow-up sequence enabled (demo mode).')} className="w-8 h-8 rounded-full bg-[#b084ff] text-[#220d46] flex items-center justify-center hover:bg-[#be9cff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">✓</button>
              </div>
              <p className="text-sm text-[#8ca0c9]">Active for 2 sequences</p>
            </div>
            <Link href="/pipeline" className="mt-4 rounded-lg bg-[#152d56] border border-[#2a4578] py-2.5 px-4 text-white text-sm font-semibold hover:bg-[#1a396b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] inline-flex items-center gap-2"><Rocket className="w-4 h-4" />View Sequence</Link>
          </section>
        </div>
      </div>
    </div>
  );
}
