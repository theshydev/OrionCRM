import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { featureCards } from './home-data';

export function FeaturesSection(): React.ReactElement {
  return (
    <section id="features" className="relative z-10 px-4 pb-14 pt-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end sm:gap-6">
          <div>
            <p className="text-sm text-foreground/60">Orion CRM Capabilities</p>
            <h2 className="font-headline mt-2 text-3xl tracking-[-0.02em] text-foreground sm:text-4xl md:text-5xl">
              Built for an AI-powered CRM workflow
            </h2>
          </div>
          <Link href="/leads" className="hero-secondary rounded-full px-5 py-2.5 text-sm font-medium">
            Open Workspace
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {featureCards.map((feature) => {
            const Icon = feature.icon;

            return (
              <Link
                key={feature.title}
                href={feature.href}
                className="liquid-glass group rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/60"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.03] text-foreground/90">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-hero-sub/90">{feature.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground/85 group-hover:text-foreground">
                  Explore
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
