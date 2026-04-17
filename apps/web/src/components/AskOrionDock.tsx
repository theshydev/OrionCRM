'use client';

import { useRouter } from 'next/navigation';
import { SendHorizontal, Sparkles } from 'lucide-react';
import { useState } from 'react';

interface AskOrionDockProps {
  prompt: string;
  scope?: 'global' | 'leads' | 'opportunities' | 'pipeline';
  className?: string;
}

export default function AskOrionDock({ prompt, scope, className }: AskOrionDockProps): React.ReactElement {
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(false);
  const [question, setQuestion] = useState('');

  function handleSubmit(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) {
      return;
    }

    const query = new URLSearchParams();
    query.set('q', trimmedQuestion);
    if (scope) {
      query.set('scope', scope);
    }

    router.push(`/ask-orion?${query.toString()}`);
    setIsExpanded(false);
    setQuestion('');
  }

  return (
    <div className={['sticky bottom-20 mt-6 flex justify-end md:bottom-6', className].filter(Boolean).join(' ')}>
      <div
        className={`overflow-hidden rounded-2xl border border-[#45475a] bg-[#1e1e2e]/95 shadow-[0_20px_40px_rgba(4,10,24,0.5)] backdrop-blur transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isExpanded
            ? 'w-full max-w-[760px] opacity-100 translate-y-0'
            : 'w-[170px] opacity-100 translate-y-0 shadow-[0_14px_30px_rgba(124,92,255,0.35)]'
        }`}
      >
        {!isExpanded ? (
          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            className="group flex h-12 w-full items-center gap-2 bg-[linear-gradient(135deg,#112a53,#0d2448)] px-3 text-[#cdd6f4] hover:bg-[linear-gradient(135deg,#143466,#0f2b57)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
            aria-label="Expand Ask Orion"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#6c7086] bg-[#173462] text-[#b4befe]">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold tracking-[0.01em]">Ask Orion</span>
            <span className="ml-auto h-2.5 w-2.5 rounded-full bg-[#94e2d5] opacity-90 animate-[pulse_1.8s_ease-in-out_infinite]" />
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="flex items-center gap-3 px-4 py-3">
            <Sparkles className="h-4 w-4 shrink-0 text-[#cba6f7]" />
            <input
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              className="h-10 flex-1 rounded-lg border border-[#45475a] bg-[#181825] px-3 text-sm text-[#cdd6f4] placeholder:text-[#9399b2] focus:border-[#89b4fa] focus:outline-none"
              placeholder={prompt}
              aria-label="Ask Orion question"
            />
            <button
              type="submit"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#cba6f7] text-[#240e48] hover:bg-[#b4befe] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
              aria-label="Send question to Ask Orion"
            >
              <SendHorizontal className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className="rounded-lg border border-[#45475a] bg-[#313244] px-2 py-1 text-xs font-semibold text-[#bac2de] hover:bg-[#45475a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4befe]"
              aria-label="Collapse Ask Orion"
            >
              Close
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
