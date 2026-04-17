'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

interface WorkspaceTopNavItem {
  label: string;
  href: string;
}

interface WorkspaceTopNavProps {
  items: WorkspaceTopNavItem[];
}

interface IndicatorState {
  left: number;
  width: number;
}

function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') {
    return pathname === '/';
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function WorkspaceTopNav({ items }: WorkspaceTopNavProps): React.ReactElement {
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement | null>(null);
  const [indicator, setIndicator] = useState<IndicatorState>({ left: 0, width: 0 });

  useEffect(() => {
    function updateIndicator(): void {
      const navEl = navRef.current;
      if (!navEl) {
        return;
      }

      const activeLink = navEl.querySelector<HTMLAnchorElement>('a[data-active="true"]');
      if (!activeLink) {
        setIndicator({ left: 0, width: 0 });
        return;
      }

      const navRect = navEl.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();

      setIndicator({
        left: linkRect.left - navRect.left,
        width: linkRect.width,
      });
    }

    const frameId = window.requestAnimationFrame(updateIndicator);
    window.addEventListener('resize', updateIndicator);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', updateIndicator);
    };
  }, [pathname, items]);

  return (
    <div ref={navRef} className="relative flex flex-wrap items-center gap-4 text-[15px] text-[#a6adc8] sm:gap-8">
      <span
        className="pointer-events-none absolute bottom-0 h-0.5 rounded-full bg-[#cba6f7] transition-[left,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          left: indicator.left,
          width: indicator.width,
          opacity: indicator.width > 0 ? 1 : 0,
        }}
      />
      {items.map((item) => {
        const active = isActivePath(pathname, item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            data-active={active ? 'true' : 'false'}
            className={`relative z-[1] border-b-2 border-transparent pb-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe] ${
              active ? 'text-[#cdd6f4]' : 'hover:text-[#cdd6f4]'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
