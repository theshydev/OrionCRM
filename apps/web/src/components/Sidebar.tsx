'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { emitDemoAction } from '@/lib/demo-actions';
import {
  BarChart3,
  Bot,
  GitBranch,
  HelpCircle,
  LogOut,
  MessageSquare,
  Rocket,
  Users,
  Workflow,
} from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const crmNavigation: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
  { name: 'Contacts', href: '/leads', icon: Users },
  { name: 'Opportunities', href: '/opportunities', icon: Rocket },
  { name: 'Pipeline', href: '/pipeline', icon: GitBranch },
  { name: 'Analytics', href: '/analytics', icon: Workflow },
];

const mobileNavigation: NavItem[] = [...crmNavigation];

export default function Sidebar(): React.ReactElement {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const showSettingsNav = pathname.startsWith('/settings');

  const showDemoMessage = (message: string): void => {
    emitDemoAction(message);
  };

  if (isHome) {
    return <></>;
  }

  const isActiveLink = (href: string): boolean => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <aside className="hidden w-[260px] min-h-screen flex-col border-r border-[#13203d] bg-[#040f2a] md:flex">
      <Link
        href="/"
        className="px-6 py-6 flex items-center gap-3 border-b border-[#13203d] hover:bg-[#081733] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"
      >
        <div className="relative w-9 h-9 flex-shrink-0 rounded-lg overflow-hidden">
          <Image src="/orbit-logo.png" alt="Orion" fill className="object-cover" />
        </div>
        <div>
          <span className="text-white font-semibold text-xl leading-none">Orion CRM</span>
          <p className="text-[10px] tracking-[0.16em] uppercase text-[#6e82a8] mt-0.5">Intelligent Partner</p>
        </div>
      </Link>

      <nav className="px-3 py-5 space-y-1">
        {crmNavigation.map((item) => {
          const Icon = item.icon;
          const isActive = isActiveLink(item.href);

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`
                relative flex items-center gap-3 px-4 py-3 rounded-lg group
                ${isActive ? 'bg-[#11254b] text-[#b084ff]' : 'text-[#90a5cc] hover:bg-[#0f203f] hover:text-[#d4e0ff]'}
              `}
              aria-current={isActive ? 'page' : undefined}
            >
              {isActive ? <span className="absolute right-0 top-1/2 -translate-y-1/2 w-[3px] h-10 rounded-l bg-[#b084ff]" /> : null}
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-[#b084ff]' : 'text-[#8092b5] group-hover:text-[#d4e0ff]'}`} />
              <span className="text-[17px] font-medium">{item.name}</span>
            </Link>
          );
        })}

        {showSettingsNav ? (
          <Link
            href="/settings"
            className="relative flex items-center gap-3 px-4 py-3 rounded-lg bg-[#11254b] text-[#b084ff]"
            aria-current="page"
          >
            <span className="absolute right-0 top-1/2 -translate-y-1/2 w-[3px] h-10 rounded-l bg-[#b084ff]" />
            <Bot className="w-4 h-4" />
            <span className="text-[17px] font-medium">Ask Orion</span>
          </Link>
        ) : null}
      </nav>

      <div className="flex-1 px-4">
        {pathname.startsWith('/leads') ? (
          <div className="rounded-xl border border-[#1a2d52] bg-[#0a1f41] p-4 text-[#b9c8e6]">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7f90b3] mb-2">Feature Spotlight</p>
            <p className="text-lg font-semibold text-white">Automated Capture</p>
            <p className="text-sm text-[#9db0d5] mt-2 leading-6">Orion is currently syncing leads from 14 active channels.</p>
            <button
              type="button"
              onClick={() => showDemoMessage('Lead sync manager opened (demo mode).')}
              className="mt-4 w-full rounded-lg bg-[#142a52] text-[#be9cff] py-2 text-sm font-semibold hover:bg-[#1a3361] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] active:scale-[0.99]"
            >
              Manage Sync
            </button>
          </div>
        ) : null}

        {pathname.startsWith('/opportunities') ? (
          <div className="rounded-xl border border-[#1a2d52] bg-[#0a1f41] p-4 text-[#b9c8e6]">
            <p className="text-sm text-[#9db0d5] mb-3">Need assistance?</p>
            <button
              type="button"
              onClick={() => showDemoMessage('Orion assistant opened for this opportunity (demo mode).')}
              className="w-full rounded-lg bg-[#b084ff] text-[#220f47] py-2.5 text-sm font-semibold hover:bg-[#be9cff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] active:scale-[0.99]"
            >
              Ask Orion
            </button>
          </div>
        ) : null}

        {pathname.startsWith('/pipeline') ? (
          <button
            type="button"
            onClick={() => showDemoMessage('Pipeline assistant launched (demo mode).')}
            className="w-full mt-auto rounded-2xl bg-[#b084ff] text-[#220f47] py-4 text-base font-semibold hover:bg-[#be9cff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] active:scale-[0.99]"
          >
            Ask Orion
          </button>
        ) : null}
      </div>

      <div className="px-4 py-4 border-t border-[#13203d] space-y-1">
        <button
          type="button"
          onClick={() => showDemoMessage('Help center opened (demo mode).')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#90a5cc] hover:bg-[#0f203f] hover:text-[#d4e0ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"
        >
          <HelpCircle className="w-4 h-4" />
          <span className="text-[17px]">Help</span>
        </button>
        <button
          type="button"
          onClick={() => showDemoMessage('Logout simulation complete (demo mode).')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#90a5cc] hover:bg-[#0f203f] hover:text-[#d4e0ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-[17px]">Logout</span>
        </button>

        {pathname.startsWith('/settings') ? (
          <button
            type="button"
            onClick={() => showDemoMessage('Upgrade flow opened (demo mode).')}
            className="mt-2 w-full rounded-lg bg-[#152b53] py-2 text-sm font-semibold text-[#b9c8e6] hover:bg-[#1a3361] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"
          >
            Upgrade Plan
          </button>
        ) : null}

        <button
          type="button"
          onClick={() => showDemoMessage('Contact panel opened (demo mode).')}
          className="w-full rounded-lg bg-[#152b53] py-2 text-sm font-semibold text-[#b9c8e6] hover:bg-[#1a3361] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"
        >
          <MessageSquare className="inline w-4 h-4 mr-2" />
          Contact
        </button>
      </div>
      </aside>

      <nav className="fixed inset-x-0 bottom-0 z-[75] border-t border-[#13203d] bg-[#040f2a]/95 backdrop-blur md:hidden">
        <div className="grid grid-cols-5">
          {mobileNavigation.map((item) => {
            const Icon = item.icon;
            const isActive = isActiveLink(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex flex-col items-center gap-1 px-1 py-2 text-[10px] font-medium leading-none ${
                  isActive ? 'text-[#b084ff]' : 'text-[#90a5cc]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="h-4 w-4" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}