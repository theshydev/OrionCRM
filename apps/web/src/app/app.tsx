'use client';

import { DashboardSection } from '@/components/home/DashboardSection';
import { FeaturesSection } from '@/components/home/FeaturesSection';
import { HeroSection } from '@/components/home/HeroSection';
import { PlansSection } from '@/components/home/PlansSection';
import { useHeroVideoPlayback } from '@/components/home/use-hero-video-playback';

export default function App(): React.ReactElement {
  const { videoRef, isHeroBackgroundHidden, toggleHeroBackground } = useHeroVideoPlayback();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <HeroSection
        videoRef={videoRef}
        isHeroBackgroundHidden={isHeroBackgroundHidden}
        onToggleBackground={toggleHeroBackground}
      />
      <FeaturesSection />
      <DashboardSection />
      <PlansSection />
    </div>
  );
}
