'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  Bell,
  Globe,
  Lock,
  Menu,
  Settings,
  SlidersHorizontal,
  User,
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

export default function SettingsPage(): React.ReactElement {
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
          <Link href="/automation-settings" className="hidden hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] sm:block"><SlidersHorizontal className="w-4 h-4" /></Link>
          <Link href="/settings" className="hidden text-[#cdd6f4] hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] sm:block"><Settings className="w-4 h-4" /></Link>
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
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-[#cdd6f4] sm:text-5xl">General Settings</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-[#a6adc8] sm:text-lg sm:leading-8">
            Manage user profile, workspace defaults, and app-level preferences. Automation rules are now in the dedicated Automation Settings page.
          </p>
          <Link
            href="/automation-settings"
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#45475a] bg-[#313244] px-4 py-2 text-sm font-semibold text-[#cdd6f4] hover:bg-[#585b70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Open Automation Settings
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-[#cdd6f4] sm:text-3xl">
              <User className="w-5 h-5 text-[#cba6f7]" />
              User Profile
            </h2>
            <div className="space-y-4">
              <div className="rounded-lg border border-[#45475a] bg-[#1e1e2e] p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-[#a6adc8]">Display Name</p>
                <p className="mt-1 text-base font-semibold text-[#cdd6f4]">Orion Demo Admin</p>
              </div>
              <div className="rounded-lg border border-[#45475a] bg-[#1e1e2e] p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-[#a6adc8]">Email</p>
                <p className="mt-1 text-base font-semibold text-[#cdd6f4]">admin@orioncrm.demo</p>
              </div>
              <button
                type="button"
                onClick={() => emitDemoAction('Edit profile opened (demo mode).')}
                className="rounded-lg bg-[#cba6f7] px-4 py-2 text-sm font-semibold text-[#11111b] hover:bg-[#b4befe] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
              >
                Edit Profile
              </button>
            </div>
          </section>

          <section className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-[#cdd6f4] sm:text-3xl">
              <Globe className="w-5 h-5 text-[#94e2d5]" />
              App Preferences
            </h2>
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold text-[#cdd6f4]">Email Notifications</p>
                  <p className="text-sm text-[#a6adc8]">Get updates for new leads and opportunity changes.</p>
                </div>
                <Toggle defaultEnabled label="Email Notifications" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold text-[#cdd6f4]">Compact Table View</p>
                  <p className="text-sm text-[#a6adc8]">Use denser rows in leads and analytics tables.</p>
                </div>
                <Toggle defaultEnabled={false} label="Compact Table View" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold text-[#cdd6f4]">Demo Action Toasts</p>
                  <p className="text-sm text-[#a6adc8]">Show in-app feedback when demo actions run.</p>
                </div>
                <Toggle defaultEnabled label="Demo Action Toasts" />
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-[#45475a] bg-[#1e1e2e] p-6 lg:col-span-2">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-[#cdd6f4] sm:text-3xl">
              <Lock className="w-5 h-5 text-[#cba6f7]" />
              Security and Access
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => emitDemoAction('Password reset requested (demo mode).')}
                className="rounded-lg border border-[#45475a] bg-[#313244] px-4 py-3 text-sm font-semibold text-[#cdd6f4] hover:bg-[#45475a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
              >
                Reset Password
              </button>
              <button
                type="button"
                onClick={() => emitDemoAction('2FA setup opened (demo mode).')}
                className="rounded-lg border border-[#45475a] bg-[#313244] px-4 py-3 text-sm font-semibold text-[#cdd6f4] hover:bg-[#45475a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
              >
                Configure 2FA
              </button>
              <button
                type="button"
                onClick={() => emitDemoAction('Session list opened (demo mode).')}
                className="rounded-lg border border-[#45475a] bg-[#313244] px-4 py-3 text-sm font-semibold text-[#cdd6f4] hover:bg-[#45475a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
              >
                Active Sessions
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}






