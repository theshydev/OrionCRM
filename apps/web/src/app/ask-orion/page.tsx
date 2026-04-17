'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Loader2, Send, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface AskOrionResponse {
  success: boolean;
  data?: {
    question: string;
    answer: string;
    scope: 'global' | 'leads' | 'opportunities' | 'pipeline';
  };
  error?: {
    code: string;
    message: string;
  };
}

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

const starterPrompts = [
  'Which opportunities are highest risk this week?',
  'Give me top 3 actions to improve conversion this week.',
  'Summarize pipeline bottlenecks and next steps.',
];

const scopes = [
  { value: 'global', label: 'Global' },
  { value: 'leads', label: 'Leads' },
  { value: 'opportunities', label: 'Opportunities' },
  { value: 'pipeline', label: 'Pipeline' },
] as const;

function getApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
}

export default function AskOrionPage(): React.ReactElement {
  const [question, setQuestion] = useState('');
  const [scope, setScope] = useState<(typeof scopes)[number]['value']>('global');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const query = params.get('q')?.trim();
    const scopeParam = params.get('scope');

    if (query) {
      setQuestion(query);
    }

    if (scopeParam && scopes.some((option) => option.value === scopeParam)) {
      setScope(scopeParam as (typeof scopes)[number]['value']);
    }
  }, []);

  const canSubmit = useMemo(() => question.trim().length > 0 && !loading, [loading, question]);

  const askOrion = async (nextQuestion: string): Promise<void> => {
    setLoading(true);
    setError(null);

    const userText = nextQuestion.trim();
    setMessages((prev) => [...prev, { role: 'user', text: userText }]);

    try {
      const response = await fetch(`${getApiBaseUrl()}/api/ask-orion`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: userText,
          scope,
        }),
      });

      const payload = (await response.json()) as AskOrionResponse;

      if (!response.ok || !payload.success || !payload.data) {
        setError(payload.error?.message ?? 'Ask Orion failed. Please try again.');
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: 'I could not answer right now. Check API settings and GEMINI_API_KEY.',
          },
        ]);
        return;
      }

      setMessages((prev) => [...prev, { role: 'assistant', text: payload.data!.answer }]);
      setQuestion('');
    } catch {
      setError('Network error while contacting API. Make sure backend is running.');
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'I could not reach the API. Please start backend and try again.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    const userText = question.trim();
    if (!userText) {
      return;
    }
    await askOrion(userText);
  };

  return (
    <div className="workspace-shell min-h-screen bg-transparent px-4 pb-24 pt-6 text-[#cdd6f4] sm:px-6 lg:px-8 md:pb-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-6 rounded-2xl border border-[#18335d] bg-[#1e1e2e] p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-[#a6adc8]">AI Assistant</p>
          <h1 className="mt-2 text-3xl font-semibold text-[#cdd6f4] sm:text-4xl">Ask Orion</h1>
          <p className="mt-3 text-base text-[#a6adc8] sm:text-lg">
            Ask questions about leads, opportunities, and pipeline health using real CRM data context.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {starterPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => askOrion(prompt)}
                disabled={loading}
                className="rounded-lg border border-[#45475a] bg-[#313244] px-3 py-2 text-sm text-[#bac2de] hover:bg-[#45475a] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Sparkles className="mr-1 inline h-4 w-4 text-[#94e2d5]" />
                {prompt}
              </button>
            ))}
          </div>
        </header>

        <section className="rounded-2xl border border-[#45475a] bg-[#181825] p-4 sm:p-6">
          <form onSubmit={handleSubmit} className="mb-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {scopes.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setScope(option.value)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] ${
                    scope === option.value
                      ? 'bg-[#cba6f7] text-[#11111b]'
                      : 'bg-[#313244] text-[#bac2de] hover:bg-[#45475a]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <textarea
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask Orion: What should I prioritize this week?"
                rows={3}
                className="w-full resize-none rounded-xl border border-[#45475a] bg-[#181825] px-4 py-3 text-sm text-[#cdd6f4] placeholder:text-[#9399b2] focus:border-[#89b4fa] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!canSubmit}
                className="inline-flex min-w-[90px] items-center justify-center rounded-xl bg-[#cba6f7] px-4 py-3 font-semibold text-[#11111b] hover:bg-[#b4befe] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </button>
            </div>
          </form>

          {error ? <p className="mb-4 text-sm text-[#f38ba8]">{error}</p> : null}

          <div className="space-y-3">
            {messages.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#585b70] p-6 text-center text-[#a6adc8]">
                Ask a question to start your first real Ask Orion conversation.
              </div>
            ) : null}

            {messages.map((message, index) => (
              <article
                key={`${message.role}-${index}`}
                className={`rounded-xl p-4 ${
                  message.role === 'user'
                    ? 'ml-auto max-w-[90%] bg-[#313244] text-[#cdd6f4]'
                    : 'mr-auto max-w-[90%] border border-[#1f3d6d] bg-[#1e1e2e] text-[#cdd6f4]'
                }`}
              >
                <p className="mb-1 text-xs uppercase tracking-[0.1em] text-[#a6adc8]">
                  {message.role === 'user' ? 'You' : 'Orion'}
                </p>
                {message.role === 'assistant' ? (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-[#203e69] bg-[#1a1d33] px-4 py-3">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          h1: ({ children }) => (
                            <h3 className="mb-3 mt-1 text-xl font-semibold tracking-[0.01em] text-[#d8e4ff]">{children}</h3>
                          ),
                          h2: ({ children }) => (
                            <h4 className="mb-3 mt-1 text-lg font-semibold text-[#d2defa]">{children}</h4>
                          ),
                          h3: ({ children }) => (
                            <h5 className="mb-2 mt-1 text-base font-semibold text-[#c9d8f7]">{children}</h5>
                          ),
                          p: ({ children }) => <p className="text-[15px] leading-7 text-[#b9c9e6]">{children}</p>,
                          ul: ({ children }) => <ul className="my-3 space-y-2 pl-5 text-[#b9c9e6]">{children}</ul>,
                          ol: ({ children }) => <ol className="my-3 space-y-2 pl-5 text-[#b9c9e6]">{children}</ol>,
                          li: ({ children }) => <li className="text-[15px] leading-7 marker:text-[#8adfcd]">{children}</li>,
                          strong: ({ children }) => <strong className="font-semibold text-[#e3ecff]">{children}</strong>,
                          em: ({ children }) => <em className="italic text-[#c6d7f8]">{children}</em>,
                          code: ({ children }) => (
                            <code className="rounded-md bg-[#12294c] px-1.5 py-0.5 text-[13px] text-[#b9d2ff]">{children}</code>
                          ),
                        }}
                      >
                        {message.text}
                      </ReactMarkdown>
                    </div>
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap text-sm leading-7">{message.text}</p>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}






