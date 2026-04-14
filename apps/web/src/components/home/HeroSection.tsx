'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { brandLogos, VIDEO_URL } from './home-data';

interface HeroSectionProps {
  videoRef: React.MutableRefObject<HTMLVideoElement | null>;
  isHeroBackgroundHidden: boolean;
  onToggleBackground: () => void;
}

export function HeroSection({
  videoRef,
  isHeroBackgroundHidden,
  onToggleBackground,
}: HeroSectionProps): React.ReactElement {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleLabel = isHeroBackgroundHidden ? 'Show background motion' : 'Hide background motion';

  return (
    <section className="relative z-10 flex min-h-screen flex-col overflow-visible">
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        style={{ opacity: 0 }}
      />

      <header className="relative z-[4] w-full px-4 py-4 sm:px-8 sm:py-5">
        <div className="flex w-full items-center justify-between gap-6">
          <Image
            src="/orbit-logo.png"
            alt="ORION CRM"
            priority
            width={160}
            height={32}
            className="h-7 w-auto sm:h-8"
          />

          <nav className="hidden items-center gap-8 md:flex">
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
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleBackground}
              aria-label={toggleLabel}
              title={toggleLabel}
              className="group relative inline-flex h-9 w-9 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/60"
            >
              <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[#f9e2af]/80 via-[#cba6f7]/70 to-[#89b4fa]/80 opacity-80 blur-[1px] transition-opacity duration-200 group-hover:opacity-100" />
              <span className="absolute inset-[1.6px] rounded-full bg-black/55 backdrop-blur-sm" />
              <span
                className={`absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/65 transition-opacity duration-200 ${isHeroBackgroundHidden ? 'opacity-55' : 'opacity-90'}`}
              />
              <span
                className={`absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#f9e2af] transition-transform duration-200 ${isHeroBackgroundHidden ? '-translate-y-1 opacity-55' : '-translate-y-[7px] opacity-100'}`}
              />
            </button>

            <Link href="/settings" className="hero-secondary hidden rounded-full px-3 py-2 text-xs font-medium sm:px-4 sm:text-sm md:inline-flex">
              Sign Up
            </Link>

            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="hero-secondary inline-flex h-9 w-9 items-center justify-center rounded-full p-0 md:hidden"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="mt-[3px] h-px w-full bg-gradient-to-r from-transparent via-foreground/20 to-transparent" />

        {isMobileMenuOpen ? (
          <div className="mt-3 md:hidden">
            <div className="liquid-glass space-y-2 rounded-2xl p-3">
              <Link
                href="#features"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm text-foreground/90 hover:bg-white/10"
              >
                Features
              </Link>
              <Link
                href="#dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm text-foreground/90 hover:bg-white/10"
              >
                Solutions
              </Link>
              <Link
                href="#plans"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm text-foreground/90 hover:bg-white/10"
              >
                Plans
              </Link>
              <Link
                href="/settings"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hero-secondary mt-1 inline-flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium"
              >
                Sign Up
              </Link>
            </div>
          </div>
        ) : null}
      </header>

      <div className="relative z-[4] flex flex-1 items-center justify-center px-4 sm:px-8">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[92vw] -translate-x-1/2 -translate-y-1/2 bg-gray-950 opacity-90 blur-[82px] sm:h-[527px] sm:w-[984px]" />

        <div className="relative mx-auto w-full max-w-6xl">
          <h1 className="font-headline text-[56px] font-normal leading-[1.02] tracking-[-0.024em] text-foreground sm:text-[120px] lg:text-[170px] xl:text-[220px]">
            <span>Orion </span>
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(to left, #89b4fa, #cba6f7, #f9e2af)',
              }}
            >
              AI
            </span>
          </h1>

          <p className="mt-[9px] max-w-md text-base leading-7 text-hero-sub opacity-80 sm:text-lg sm:leading-8">
            The AI-native CRM for modern B2B sales teams
            <br />
            that scores leads, predicts outcomes, and automates follow-ups
          </p>

          <Link
            href="/dashboard"
            className="hero-secondary mt-[25px] inline-flex items-center rounded-full px-6 py-3 text-sm font-medium sm:px-[29px] sm:py-[24px] sm:text-base"
          >
            Open Workspace
          </Link>
        </div>
      </div>

      <footer className="relative z-[4] px-4 pb-10 sm:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-12">
          <p className="shrink-0 text-xs text-foreground/50 sm:text-sm">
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
  );
}



