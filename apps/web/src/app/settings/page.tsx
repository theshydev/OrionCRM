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
    <div className="min-h-screen bg-[#020d24] text-[#d5e2ff] px-8 pt-5 pb-8">
      <header className="h-14 border-b border-[#13203d] flex items-center justify-between mb-8">
        <nav className="flex items-center gap-8 text-[15px] text-[#8ea2c8]">
          <Link href="/dashboard" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Dashboard</Link>
          <Link href="/leads" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Leads</Link>
          <Link href="/pipeline" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]">Pipeline</Link>
        </nav>
        <div className="flex items-center gap-4 text-[#93a6cc]">
          <button type="button" onClick={() => emitDemoAction('Notifications opened (demo mode).')} className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><Bell className="w-4 h-4" /></button>
          <Link href="/settings" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><Settings className="w-4 h-4" /></Link>
          <button type="button" onClick={() => emitDemoAction('Lead creation form opened (demo mode).')} className="rounded-xl bg-[#b084ff] text-[#250d49] px-5 py-2 font-semibold text-sm hover:bg-[#be9cff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] active:scale-[0.99]">Add Lead</button>
          <button type="button" onClick={() => emitDemoAction('Profile menu opened (demo mode).')} className="w-8 h-8 rounded-full bg-[#193461] flex items-center justify-center hover:bg-[#1f3f73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"><UserCircle2 className="w-4 h-4" /></button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto">
        <div className="flex items-start justify-between gap-6 mb-6">
          <div>
            <h1 className="text-6xl font-semibold text-white mb-3">Automation Settings</h1>
            <p className="text-3xl text-[#96abd2] max-w-3xl">Configure your intelligent workspace. Orion AI orchestrates your lead lifecycle through proprietary machine learning models, ensuring no opportunity is missed.</p>
          </div>
          <button type="button" onClick={() => emitDemoAction('Custom automation rule builder opened (demo mode).')} className="rounded-2xl bg-[#b084ff] text-[#220d46] px-8 py-5 min-w-[250px] text-[17px] font-semibold flex items-center justify-center gap-3 hover:bg-[#be9cff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] active:scale-[0.99]"><Plus className="w-5 h-5" />Create Custom Rule</button>
        </div>

        <div className="grid grid-cols-[1.4fr_0.65fr] gap-6 mb-6">
          <section className="rounded-xl border border-[#1a2c54] bg-[#0a1f42] p-6">
            <h2 className="text-5xl font-semibold text-white mb-4 flex items-center gap-3"><Sparkles className="w-6 h-6 text-[#89ecda]" />Ask Orion Intelligence</h2>
            <p className="text-3xl text-[#95a8d0] leading-8 mb-5">The core logic of your CRM. Customize how the AI identifies Hot Opportunities based on behavioral patterns, historical conversion data, and semantic email analysis.</p>
            <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.14em]">
              <span className="px-4 py-2 rounded-md border border-[#27406d] bg-[#0b2248] text-[#8de9d7]">Sentiment Analysis</span>
              <span className="px-4 py-2 rounded-md border border-[#27406d] bg-[#0b2248] text-[#b084ff]">Intent Mapping</span>
              <span className="px-4 py-2 rounded-md border border-[#27406d] bg-[#0b2248] text-[#8de9d7]">Predictive Scoring</span>
            </div>
          </section>

          <section className="rounded-xl border-l-2 border-l-[#b084ff] border border-[#1a2c54] bg-[#081a38] p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8ca0c9]">Automations Active</p>
            <p className="text-8xl font-semibold text-[#b084ff] mt-2">12</p>
            <p className="text-3xl text-[#95a8d0] mt-3">Saving your team approximately <span className="text-white font-semibold">34 hours</span> per week in manual entry.</p>
          </section>
        </div>

        <section className="mb-6">
          <h3 className="text-4xl tracking-[0.14em] uppercase text-[#dde8ff] mb-4">Lead Capture Rules</h3>
          <div className="rounded-xl border border-[#1a2c54] bg-[#051634]">
            <div className="px-6 py-5 border-b border-[#12284f] flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#0f2649] flex items-center justify-center"><Mail className="w-4 h-4 text-[#b084ff]" /></div>
                <div>
                  <p className="text-3xl font-semibold text-white">Email Lead Ingestion</p>
                  <p className="text-[15px] text-[#95a8d0]">Automatically extract and create contact profiles from inbound business emails.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 rounded-full text-xs bg-[#133843] text-[#89ecda]">Active</span>
                <Toggle defaultEnabled label="Email Lead Ingestion" />
              </div>
            </div>

            <div className="px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#0f2649] flex items-center justify-center"><Bot className="w-4 h-4 text-[#b084ff]" /></div>
                <div>
                  <p className="text-3xl font-semibold text-white">Social Intent Sync</p>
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

        <div className="grid grid-cols-2 gap-6">
          <section className="rounded-xl border border-[#1a2c54] bg-[#0a1f42] p-6">
            <h4 className="text-4xl tracking-[0.12em] uppercase text-[#dde8ff] mb-4">AI Scoring Logic</h4>
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-semibold text-white">Threshold Alert</p>
                  <p className="text-[15px] text-[#95a8d0]">Notify team when lead score &gt; 85</p>
                </div>
                <Toggle defaultEnabled label="Threshold Alert" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-semibold text-white">Decay Prevention</p>
                  <p className="text-[15px] text-[#95a8d0]">Auto-flag leads untouched for 48h</p>
                </div>
                <Toggle defaultEnabled label="Decay Prevention" />
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-[#1a2c54] bg-[#0a1f42] p-6">
            <h4 className="text-4xl tracking-[0.12em] uppercase text-[#dde8ff] mb-4">Outbound Automation</h4>
            <div className="rounded-xl border border-[#1f3565] bg-[#081a38] p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-3xl font-semibold text-white">Smart Follow-up</p>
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
