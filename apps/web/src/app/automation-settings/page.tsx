'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  Bell,
  Bot,
  Mail,
  Menu,
  Plus,
  Rocket,
  Settings,
  SlidersHorizontal,
  Sparkles,
  UserCircle2,
  X,
} from 'lucide-react';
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
      className={`w-10 h-6 rounded-full p-0.5 ${enabled ? 'bg-[#cba6f7]' : 'bg-[#7f849c]'} hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]`}
      aria-pressed={enabled}
    >
      <span className={`block w-5 h-5 rounded-full bg-white ${enabled ? 'ml-auto' : ''}`} />
    </button>
  );
}

export default function AutomationSettingsPage(): React.ReactElement {
  const [isMobileHeaderMenuOpen, setIsMobileHeaderMenuOpen] = useState(false);

  return (
    <div className="workspace-shell min-h-screen bg-transparent px-4 pb-24 pt-5 text-[#cdd6f4] sm:px-6 lg:px-8 md:pb-8">
      <header className="mb-8 flex flex-col gap-4 border-b border-[#313244] pb-4 sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:pb-0">
        <nav className="flex flex-wrap items-center gap-4 text-[15px] text-[#a6adc8] sm:gap-8">
          <Link href="/dashboard" className="hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]">Dashboard</Link>
          <Link href="/leads" className="hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]">Leads</Link>
          <Link href="/pipeline" className="hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]">Pipeline</Link>
        </nav>
        <div className="relative flex flex-wrap items-center gap-3 text-[#a6adc8] sm:gap-4">
          <button type="button" onClick={() => emitDemoAction('Notifications opened (demo mode).')} className="hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"><Bell className="w-4 h-4" /></button>
          <Link href="/automation-settings" className="hidden text-[#cdd6f4] hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] sm:block"><SlidersHorizontal className="w-4 h-4" /></Link>
          <Link href="/settings" className="hidden hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] sm:block"><Settings className="w-4 h-4" /></Link>
          <button type="button" onClick={() => emitDemoAction('Lead creation form opened (demo mode).')} className="rounded-xl bg-[#cba6f7] text-[#11111b] px-5 py-2 font-semibold text-sm hover:bg-[#b4befe] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] active:scale-[0.99]">Add Lead</button>
          <button type="button" onClick={() => emitDemoAction('Profile menu opened (demo mode).')} className="hidden w-8 h-8 rounded-full bg-[#45475a] items-center justify-center hover:bg-[#585b70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] sm:flex"><UserCircle2 className="w-4 h-4" /></button>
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
        <div className="mb-6 flex flex-col items-start justify-between gap-6 xl:flex-row">
          <div>
            <h1 className="mb-3 text-3xl font-semibold text-[#cdd6f4] sm:text-5xl lg:text-6xl">Automation Settings</h1>
            <p className="max-w-3xl text-lg text-[#a6adc8] sm:text-2xl lg:text-3xl">Configure automation rules, scoring heuristics, and workflow triggers used across your CRM pipeline.</p>
          </div>
          <button type="button" onClick={() => emitDemoAction('Custom automation rule builder opened (demo mode).')} className="flex items-center justify-center gap-3 rounded-2xl bg-[#cba6f7] px-6 py-4 text-base font-semibold text-[#11111b] hover:bg-[#b4befe] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] active:scale-[0.99] sm:min-w-[250px] sm:px-8 sm:py-5 sm:text-[17px]"><Plus className="w-5 h-5" />Create Custom Rule</button>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_0.65fr]">
          <section className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6">
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-semibold text-[#cdd6f4] sm:text-4xl lg:text-5xl"><Sparkles className="w-6 h-6 text-[#94e2d5]" />Ask Orion Intelligence</h2>
            <p className="mb-5 text-lg leading-8 text-[#a6adc8] sm:text-2xl lg:text-3xl">Tune assistant behavior, confidence nudges, and scoring rules used across lead and opportunity workflows.</p>
            <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.14em]">
              <span className="px-4 py-2 rounded-md border border-[#585b70] bg-[#1e1e2e] text-[#94e2d5]">Sentiment Heuristics</span>
              <span className="px-4 py-2 rounded-md border border-[#585b70] bg-[#1e1e2e] text-[#cba6f7]">Intent Mapping</span>
              <span className="px-4 py-2 rounded-md border border-[#585b70] bg-[#1e1e2e] text-[#94e2d5]">Predictive Scoring</span>
            </div>
          </section>

          <section className="rounded-xl border-l-2 border-l-[#cba6f7] border border-[#45475a] bg-[#1e1e2e] p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#9399b2]">Automations Active</p>
            <p className="mt-2 text-6xl font-semibold text-[#cba6f7] sm:text-8xl">12</p>
            <p className="mt-3 text-lg text-[#a6adc8] sm:text-2xl lg:text-3xl">Current automation stack is saving approximately <span className="text-[#cdd6f4] font-semibold">34 hours</span> per week.</p>
          </section>
        </div>

        <section className="mb-6">
          <h3 className="mb-4 text-2xl tracking-[0.14em] uppercase text-[#cdd6f4] sm:text-4xl">Lead Capture Rules</h3>
          <div className="rounded-xl border border-[#45475a] bg-[#181825]">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-[#313244] px-6 py-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#313244] flex items-center justify-center"><Mail className="w-4 h-4 text-[#cba6f7]" /></div>
                <div>
                  <p className="text-2xl font-semibold text-[#cdd6f4] sm:text-3xl">Email Lead Ingestion</p>
                  <p className="text-[15px] text-[#a6adc8]">Automatically extract and create contact profiles from inbound business emails.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 rounded-full text-xs bg-[#133843] text-[#94e2d5]">Active</span>
                <Toggle defaultEnabled label="Email Lead Ingestion" />
              </div>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#313244] flex items-center justify-center"><Bot className="w-4 h-4 text-[#cba6f7]" /></div>
                <div>
                  <p className="text-2xl font-semibold text-[#cdd6f4] sm:text-3xl">Social Intent Sync</p>
                  <p className="text-[15px] text-[#a6adc8]">Monitor social mentions and direct messages for potential sales inquiries.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 rounded-full text-xs bg-[#313244] text-[#9399b2]">Inactive</span>
                <Toggle defaultEnabled={false} label="Social Intent Sync" />
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6">
            <h4 className="mb-4 text-2xl tracking-[0.12em] uppercase text-[#cdd6f4] sm:text-4xl">AI Scoring Logic</h4>
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-semibold text-[#cdd6f4] sm:text-3xl">Threshold Alert</p>
                  <p className="text-[15px] text-[#a6adc8]">Notify team when lead score &gt; 85</p>
                </div>
                <Toggle defaultEnabled label="Threshold Alert" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-semibold text-[#cdd6f4] sm:text-3xl">Decay Prevention</p>
                  <p className="text-[15px] text-[#a6adc8]">Auto-flag leads untouched for 48h</p>
                </div>
                <Toggle defaultEnabled label="Decay Prevention" />
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6">
            <h4 className="mb-4 text-2xl tracking-[0.12em] uppercase text-[#cdd6f4] sm:text-4xl">Outbound Automation</h4>
            <div className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-2xl font-semibold text-[#cdd6f4] sm:text-3xl">Smart Follow-up</p>
                  <p className="text-[15px] text-[#a6adc8]">Trigger sequence after first contact if no reply within 3 days.</p>
                </div>
                <button type="button" onClick={() => emitDemoAction('Smart follow-up sequence enabled (demo mode).')} className="w-8 h-8 rounded-full bg-[#cba6f7] text-[#11111b] flex items-center justify-center hover:bg-[#b4befe] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]">✓</button>
              </div>
              <p className="text-sm text-[#9399b2]">Active for 2 sequences</p>
            </div>
            <Link href="/pipeline" className="mt-4 rounded-lg bg-[#313244] border border-[#45475a] py-2.5 px-4 text-[#cdd6f4] text-sm font-semibold hover:bg-[#585b70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] inline-flex items-center gap-2"><Rocket className="w-4 h-4" />View Sequence</Link>
          </section>
        </div>
      </div>
    </div>
  );
}






