import { useEffect, useRef, useState } from 'react';

export function useHeroVideoPlayback(): {
  videoRef: React.MutableRefObject<HTMLVideoElement | null>;
  isHeroBackgroundHidden: boolean;
  toggleHeroBackground: () => void;
} {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const replayTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startPlaybackRef = useRef<(() => void) | null>(null);
  const hasInitialFadeRef = useRef(false);
  const isHeroBackgroundLockedRef = useRef(false);
  const [isHeroBackgroundHidden, setIsHeroBackgroundHidden] = useState(false);

  const toggleHeroBackground = () => {
    const videoEl = videoRef.current;

    if (!videoEl) {
      return;
    }

    const nextLocked = !isHeroBackgroundLockedRef.current;
    isHeroBackgroundLockedRef.current = nextLocked;
    setIsHeroBackgroundHidden(nextLocked);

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

  return { videoRef, isHeroBackgroundHidden, toggleHeroBackground };
}
