import Link from 'next/link';

export function PlansSection(): React.ReactElement {
  return (
    <section id="plans" className="relative z-10 px-4 pb-24 pt-4 sm:px-8">
      <div className="mx-auto max-w-6xl liquid-glass rounded-3xl p-6 md:p-10">
        <p className="text-sm text-foreground/60">Plans</p>
        <h2 className="font-headline mt-2 text-2xl tracking-[-0.02em] text-foreground sm:text-3xl md:text-4xl">
          Launch Orion AI with your revenue team
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-hero-sub/90">
          Start with AI lead scoring, confidence tracking, and automation sequences, then expand to
          full conversational intelligence with Ask Orion.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link href="/settings" className="hero-secondary rounded-full px-6 py-3 text-sm font-medium">
            View Plan Options
          </Link>
          <Link href="/opportunities" className="hero-secondary rounded-full px-6 py-3 text-sm font-medium">
            See Opportunity Intelligence
          </Link>
        </div>
      </div>
    </section>
  );
}
