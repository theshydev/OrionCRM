'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  BarChart3,
  Bot,
  GitBranch,
  HelpCircle,
  LogOut,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Rocket,
  SlidersHorizontal,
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
  { name: 'Automation', href: '/automation-settings', icon: SlidersHorizontal },
  { name: 'Ask Orion', href: '/ask-orion', icon: Bot },
];

const mobileNavigation: NavItem[] = [
  { name: 'Home', href: '/dashboard', icon: BarChart3 },
  { name: 'Leads', href: '/leads', icon: Users },
  { name: 'Deals', href: '/opportunities', icon: Rocket },
  { name: 'Pipe', href: '/pipeline', icon: GitBranch },
  { name: 'Stats', href: '/analytics', icon: Workflow },
];

export default function Sidebar(): React.ReactElement {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const savedValue = window.localStorage.getItem('orion-sidebar-collapsed');
    if (savedValue === '1') {
      setIsCollapsed(true);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('orion-sidebar-collapsed', isCollapsed ? '1' : '0');
  }, [isCollapsed]);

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
      <aside
        className={`orion-surface-soft hidden min-h-screen flex-col border-r border-[#13203d] transition-[width] duration-300 md:flex ${
          isCollapsed ? 'w-[84px]' : 'w-[260px]'
        }`}
      >
      <div className={`border-b border-[#13203d] ${isCollapsed ? 'px-2 py-4' : 'px-4 py-4'}`}>
        <div className={`flex ${isCollapsed ? 'flex-col items-center gap-3' : 'items-center gap-2'}`}>
          <Link
            href="/"
            aria-label="Go to home"
            className={`rounded-lg hover:bg-[#0f203f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] ${
              isCollapsed ? 'flex h-11 w-11 items-center justify-center' : 'flex flex-1 items-center gap-3 px-2 py-2'
            }`}
          >
            <div className="relative h-9 w-9 flex-shrink-0 overflow-hidden rounded-lg">
              <Image src="/orbit-logo.png" alt="Orion" fill sizes="36px" className="object-cover" />
            </div>
            {!isCollapsed ? (
              <div>
                <span className="text-[#d5e2ff] font-semibold text-xl leading-none">Orion CRM</span>
                <p className="text-[10px] tracking-[0.16em] uppercase text-[#7f90b3] mt-0.5">Intelligent Partner</p>
              </div>
            ) : null}
          </Link>

          <button
            type="button"
            onClick={() => setIsCollapsed((value) => !value)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#2c3f66] bg-[#102443] text-[#a7b9dc] hover:bg-[#173462] hover:text-[#d5e2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <nav className={`${isCollapsed ? 'space-y-2 px-2 py-4' : 'space-y-1 px-3 py-5'}`}>
        {crmNavigation.map((item) => {
          const Icon = item.icon;
          const isActive = isActiveLink(item.href);

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`
                relative flex items-center rounded-lg group
                ${isCollapsed ? 'justify-center px-0 py-3' : 'gap-3 px-4 py-3'}
                ${isActive ? 'bg-[#11254b] text-[#b084ff]' : 'text-[#90a5cc] hover:bg-[#0f203f] hover:text-[#d5e2ff]'}
              `}
              aria-current={isActive ? 'page' : undefined}
              title={isCollapsed ? item.name : undefined}
            >
              {isActive ? <span className={`absolute right-0 top-1/2 -translate-y-1/2 w-[3px] rounded-l bg-[#b084ff] ${isCollapsed ? 'h-6' : 'h-10'}`} /> : null}
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-[#b084ff]' : 'text-[#7f90b3] group-hover:text-[#d5e2ff]'}`} />
              {!isCollapsed ? <span className="text-[17px] font-medium">{item.name}</span> : null}
            </Link>
          );
        })}

      </nav>

      <div className={`flex-1 ${isCollapsed ? 'px-2' : 'px-4'}`}>
        {pathname.startsWith('/leads') ? (
          isCollapsed ? (
            <Link
              href="/automation-settings"
              className="flex h-11 w-full items-center justify-center rounded-xl bg-[#152b53] text-[#b9c8e6] hover:bg-[#1a3361] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"
              title="Manage Sync"
              aria-label="Manage Sync"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </Link>
          ) : (
            <div className="orion-surface rounded-xl p-4 text-[#b9c8e6]">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#7f90b3] mb-2">Feature Spotlight</p>
              <p className="text-lg font-semibold text-[#d5e2ff]">Automated Capture</p>
              <p className="text-sm text-[#9db0d5] mt-2 leading-6">Orion is currently syncing leads from 14 active channels.</p>
              <Link
                href="/automation-settings"
                className="mt-4 w-full rounded-lg bg-[#152b53] text-[#b9c8e6] py-2 text-sm font-semibold hover:bg-[#1a3361] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] active:scale-[0.99]"
              >
                Manage Sync
              </Link>
            </div>
          )
        ) : null}

        {pathname.startsWith('/opportunities') ? (
          isCollapsed ? (
            <Link
              href="/ask-orion?scope=opportunities"
              className="flex h-11 w-full items-center justify-center rounded-xl bg-[#b084ff] text-[#220f47] hover:bg-[#be9cff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff]"
              title="Ask Orion"
              aria-label="Ask Orion"
            >
              <Bot className="h-4 w-4" />
            </Link>
          ) : (
            <div className="orion-surface rounded-xl p-4 text-[#b9c8e6]">
              <p className="text-sm text-[#9db0d5] mb-3">Need assistance?</p>
              <Link
                href="/ask-orion?scope=opportunities"
                className="w-full rounded-lg bg-[#b084ff] text-[#220f47] py-2.5 text-sm font-semibold hover:bg-[#be9cff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] active:scale-[0.99]"
              >
                Ask Orion
              </Link>
            </div>
          )
        ) : null}

        {pathname.startsWith('/pipeline') ? (
          <Link
            href="/ask-orion?scope=pipeline"
            className={`w-full mt-auto bg-[#b084ff] text-[#220f47] font-semibold hover:bg-[#be9cff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] active:scale-[0.99] ${
              isCollapsed
                ? 'flex h-11 items-center justify-center rounded-xl'
                : 'rounded-2xl py-4 text-base'
            }`}
            title={isCollapsed ? 'Ask Orion' : undefined}
            aria-label="Ask Orion"
          >
            {isCollapsed ? <Bot className="h-4 w-4" /> : 'Ask Orion'}
          </Link>
        ) : null}
      </div>

      <div className={`border-t border-[#13203d] ${isCollapsed ? 'space-y-2 px-2 py-4' : 'space-y-1 px-4 py-4'}`}>
        <Link
          href="/settings"
          className={`w-full rounded-lg text-[#90a5cc] hover:bg-[#0f203f] hover:text-[#d5e2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] ${
            isCollapsed ? 'flex h-10 items-center justify-center' : 'flex items-center gap-3 px-3 py-2.5'
          }`}
          title={isCollapsed ? 'Help' : undefined}
          aria-label="Help"
        >
          <HelpCircle className="w-4 h-4" />
          {!isCollapsed ? <span className="text-[17px]">Help</span> : null}
        </Link>

        <Link
          href="/"
          className={`w-full rounded-lg text-[#90a5cc] hover:bg-[#0f203f] hover:text-[#d5e2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] ${
            isCollapsed ? 'flex h-10 items-center justify-center' : 'flex items-center gap-3 px-3 py-2.5'
          }`}
          title={isCollapsed ? 'Logout' : undefined}
          aria-label="Logout"
        >
          <LogOut className="w-4 h-4" />
          {!isCollapsed ? <span className="text-[17px]">Logout</span> : null}
        </Link>

        <Link
          href="/plans"
          className={`mt-2 w-full rounded-lg bg-[#152b53] text-center font-semibold text-[#b9c8e6] hover:bg-[#1a3361] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] ${
            isCollapsed
              ? 'flex h-10 items-center justify-center'
              : 'block py-2 text-sm'
          }`}
          title={isCollapsed ? 'Upgrade Plan' : undefined}
          aria-label="Upgrade Plan"
        >
          {isCollapsed ? <Rocket className="h-4 w-4" /> : 'Upgrade Plan'}
        </Link>

        <Link
          href="/ask-orion?scope=general"
          className={`w-full rounded-lg bg-[#152b53] font-semibold text-[#b9c8e6] hover:bg-[#1a3361] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#be9cff] ${
            isCollapsed
              ? 'flex h-10 items-center justify-center'
              : 'py-2 text-sm'
          }`}
          title={isCollapsed ? 'Contact' : undefined}
          aria-label="Contact"
        >
          <MessageSquare className={`inline w-4 h-4 ${isCollapsed ? '' : 'mr-2'}`} />
          {!isCollapsed ? 'Contact' : null}
        </Link>
      </div>
      </aside>

      <nav className="fixed inset-x-0 bottom-0 z-[75] border-t border-[#13203d] bg-[#040f2a]/92 backdrop-blur md:hidden">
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





