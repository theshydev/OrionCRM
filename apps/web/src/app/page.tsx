'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BarChart3, Bot, ChevronDown, Target, Workflow } from 'lucide-react';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_065045_c44942da-53c6-4804-b734-f9e07fc22e08.mp4';

const brandLogos = ['Vortex', 'Nimbus', 'Prysma', 'Cirrus', 'Kynder', 'Halcyn'];

const featureCards = [
  {
    title: 'AI Lead Scoring',
    description:
      'Scores every lead in real time from engagement, social intent, and firmographic signals.',
    href: '/leads',
    icon: Target,
  },
  {
    title: 'Ask Orion Intelligence',
    description:
      'Conversational analysis for priorities, risks, forecasts, and follow-up strategy.',
    href: '/opportunities',
    icon: Bot,
  },
  {
    title: 'Automation Engine',
    description:
      'Run smart follow-ups, decay prevention, and trigger-based workflow execution by default.',
    href: '/settings',
    icon: Workflow,
  },
];

const dashboardModules = [
  {
    title: 'Leads & Contacts',
    details: ['AI score badges', 'Next-action guidance', 'Capture activity insights'],
    href: '/leads',
  },
  {
    title: 'Pipeline View',
    details: ['Stage-based boards', 'Win probability tracking', 'Predicted upsell tags'],
    href: '/pipeline',
  },
  {
    title: 'Opportunity Detail',
    details: ['Confidence score panel', 'Interaction timeline', 'Strategy tips and blockers'],
    href: '/opportunities',
  },
  {
    title: 'Automation Settings',
    details: ['Lead ingestion rules', 'Scoring logic toggles', 'Outbound sequence controls'],
    href: '/settings',
  },
];

export default function Home(): React.ReactElement {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const replayTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startPlaybackRef = useRef<(() => void) | null>(null);
  const hasInitialFadeRef = useRef(false);
  const isHeroBackgroundLockedRef = useRef(false);

  const toggleHeroBackground = (event: React.MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;

    if (target.closest('a, button, input, textarea, select, label')) {
      return;
    }

    const videoEl = videoRef.current;

    if (!videoEl) {
      return;
    }

    const nextLocked = !isHeroBackgroundLockedRef.current;
    isHeroBackgroundLockedRef.current = nextLocked;

    if (replayTimeoutRef.current) {
      clearTimeout(replayTimeoutRef.current);
      replayTimeoutRef.current = null;
    }

    if (nextLocked) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      videoEl.pause();
      videoEl.style.opacity = '0';
      return;
    }

    // Resume immediately on first click after dark-lock.
    hasInitialFadeRef.current = true;
    videoEl.style.opacity = '1';

    if (startPlaybackRef.current) {
      startPlaybackRef.current();
    }
  };

  useEffect(() => {
    const videoEl = videoRef.current;

    if (!videoEl) {
      return;
    }

    let disposed = false;

    const clearTick = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const tickOpacity = () => {
      if (disposed) {
        return;
      }

      if (isHeroBackgroundLockedRef.current) {
        videoEl.style.opacity = '0';
        return;
      }

      const currentTime = videoEl.currentTime;
      let nextOpacity = 1;

      if (!hasInitialFadeRef.current && currentTime < 0.5) {
        nextOpacity = Math.max(currentTime / 0.5, 0);
      }

      if (!hasInitialFadeRef.current && currentTime >= 0.5) {
        hasInitialFadeRef.current = true;
        nextOpacity = 1;
      }

      videoEl.style.opacity = String(nextOpacity);
      rafRef.current = requestAnimationFrame(tickOpacity);
    };

    const startPlayback = () => {
      if (disposed || isHeroBackgroundLockedRef.current) {
        return;
      }

      videoEl.currentTime = 0;

      if (!hasInitialFadeRef.current) {
        videoEl.style.opacity = '0';
      }

      void videoEl.play().catch(() => {
        // Autoplay may be blocked; element stays ready for manual play.
      });

      clearTick();
      rafRef.current = requestAnimationFrame(tickOpacity);
    };

    startPlaybackRef.current = startPlayback;

    const handleEnded = () => {
      if (isHeroBackgroundLockedRef.current) {
        return;
      }

      clearTick();

      if (replayTimeoutRef.current) {
        clearTimeout(replayTimeoutRef.current);
      }

      replayTimeoutRef.current = setTimeout(() => {
        startPlayback();
      }, 50);
    };

    const handleLoadedMetadata = () => {
      startPlayback();
    };

    videoEl.addEventListener('ended', handleEnded);

    if (videoEl.readyState >= 1) {
      startPlayback();
    } else {
      videoEl.addEventListener('loadedmetadata', handleLoadedMetadata, { once: true });
    }

    return () => {
      disposed = true;
      clearTick();

      if (replayTimeoutRef.current) {
        clearTimeout(replayTimeoutRef.current);
        replayTimeoutRef.current = null;
      }

      startPlaybackRef.current = null;

      videoEl.removeEventListener('ended', handleEnded);
      videoEl.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <section
        className="relative z-10 flex min-h-screen flex-col overflow-visible"
        onClick={toggleHeroBackground}
      >
        <video
          ref={videoRef}
          src={VIDEO_URL}
          muted
          playsInline
          preload="auto"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{ opacity: 0 }}
        />

        <header className="relative z-[4] w-full px-8 py-5">
          <div className="flex w-full items-center justify-between gap-6">
            <Image
              src="/orbit-logo.png"
              alt="ORION CRM"
              priority
              width={160}
              height={32}
              className="h-8 w-auto"
            />

            <nav className="flex items-center gap-8">
              <Link
                href="#features"
                className="flex items-center gap-1 text-foreground/90 transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/60"
              >
                Features
                <ChevronDown className="h-4 w-4" />
              </Link>
              <Link
                href="#dashboard"
                className="text-foreground/90 transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/60"
              >
                Solutions
              </Link>
              <Link
                href="#plans"
                className="text-foreground/90 transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/60"
              >
                Plans
              </Link>
              <Link
                href="/settings"
                className="flex items-center gap-1 text-foreground/90 transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/60"
              >
                Learning
                <ChevronDown className="h-4 w-4" />
              </Link>
            </nav>

            <Link href="/settings" className="hero-secondary rounded-full px-4 py-2 text-sm font-medium">
              Sign Up
            </Link>
          </div>

          <div className="mt-[3px] h-px w-full bg-gradient-to-r from-transparent via-foreground/20 to-transparent" />
        </header>

        <div className="relative z-[4] flex flex-1 items-center justify-center px-8">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[527px] w-[984px] -translate-x-1/2 -translate-y-1/2 bg-gray-950 opacity-90 blur-[82px]" />

          <div className="relative mx-auto w-full max-w-6xl">
            <h1 className="font-headline text-[72px] font-normal leading-[1.02] tracking-[-0.024em] text-foreground sm:text-[120px] lg:text-[170px] xl:text-[220px]">
              <span>Orion </span>
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(to left, #6366f1, #a855f7, #fcd34d)',
                }}
              >
                AI
              </span>
            </h1>

            <p className="mt-[9px] max-w-md text-lg leading-8 text-hero-sub opacity-80">
              The AI-native CRM for modern B2B sales teams
              <br />
              that scores leads, predicts outcomes, and automates follow-ups
            </p>

            <Link
              href="/dashboard"
              className="hero-secondary mt-[25px] inline-flex items-center rounded-full px-[29px] py-[24px] text-base font-medium"
            >
              Dashboard
            </Link>
          </div>
        </div>

        <footer className="relative z-[4] pb-10 px-8">
          <div className="mx-auto flex max-w-5xl items-center gap-12">
            <p className="shrink-0 text-sm text-foreground/50">
              Relied on by brands /
              <br />
              across the globe
            </p>

            <div className="relative flex-1 overflow-hidden">
              <div className="logo-marquee-track">
                {[0, 1].map((copyIdx) => (
                  <div key={copyIdx} className="flex shrink-0 items-center gap-16 pr-16">
                    {brandLogos.map((name) => (
                      <div key={`${copyIdx}-${name}`} className="flex shrink-0 items-center gap-3">
                        <span className="liquid-glass flex h-6 w-6 items-center justify-center rounded-lg text-[11px] font-semibold uppercase">
                          {name[0]}
                        </span>
                        <span className="text-base font-semibold text-foreground">{name}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </section>

      <section id="features" className="relative z-10 px-8 pb-14 pt-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-7 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm text-foreground/60">Orion CRM Capabilities</p>
              <h2 className="font-headline mt-2 text-4xl tracking-[-0.02em] text-foreground md:text-5xl">
                Built for an AI-powered CRM workflow
              </h2>
            </div>
            <Link href="/leads" className="hero-secondary rounded-full px-5 py-2.5 text-sm font-medium">
              Open Dashboard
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

      <section id="dashboard" className="relative z-10 px-8 pb-14 pt-4">
        <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-black/20 p-6 md:p-8">
          <div className="mb-8 flex items-center justify-between gap-6">
            <div>
              <p className="text-sm text-foreground/60">Interface Preview</p>
              <h2 className="font-headline mt-2 text-3xl tracking-[-0.02em] text-foreground md:text-4xl">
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

      <section id="plans" className="relative z-10 px-8 pb-24 pt-4">
        <div className="mx-auto max-w-6xl liquid-glass rounded-3xl p-8 md:p-10">
          <p className="text-sm text-foreground/60">Plans</p>
          <h2 className="font-headline mt-2 text-3xl tracking-[-0.02em] text-foreground md:text-4xl">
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
    </div>
  );
}
