import Link from 'next/link';
import { ArrowRight, BarChart3 } from 'lucide-react';
import { dashboardModules } from './home-data';

export function DashboardSection(): React.ReactElement {
  return (
    <section id="dashboard" className="relative z-10 px-4 pb-14 pt-4 sm:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-black/20 p-6 md:p-8">
        <div className="mb-8 flex items-start justify-between gap-6">
          <div>
            <p className="text-sm text-foreground/60">Interface Preview</p>
            <h2 className="font-headline mt-2 text-2xl tracking-[-0.02em] text-foreground sm:text-3xl md:text-4xl">
              Dashboard views inspired by your Orion screenshots
            </h2>
          </div>
          <BarChart3 className="hidden h-10 w-10 text-foreground/35 md:block" />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {dashboardModules.map((module) => (
            <Link
              key={module.title}
              href={module.href}
              className="liquid-glass group rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/60"
            >
              <h3 className="text-xl font-semibold text-foreground">{module.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-hero-sub/90">
                {module.details.map((detail) => (
                  <li key={detail} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-foreground/60" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground/85 group-hover:text-foreground">
                Open view
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
