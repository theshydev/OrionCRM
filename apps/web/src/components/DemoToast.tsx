'use client';

import { useEffect, useRef, useState } from 'react';
import { DEMO_ACTION_EVENT } from '@/lib/demo-actions';

export default function DemoToast(): React.ReactElement {
  const [message, setMessage] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleDemoAction = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      setMessage(customEvent.detail);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setMessage(null);
      }, 2200);
    };

    window.addEventListener(DEMO_ACTION_EVENT, handleDemoAction);

    return () => {
      window.removeEventListener(DEMO_ACTION_EVENT, handleDemoAction);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[80]">
      {message ? (
        <div className="rounded-xl border border-[#45475a] bg-[#1e1e2e]/95 px-4 py-3 text-sm text-[#cdd6f4] shadow-[0_20px_40px_rgba(4,10,24,0.5)] backdrop-blur">
          {message}
        </div>
      ) : null}
    </div>
  );
}




