import React, { FormEvent, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { getProject } from '../content/index';
import { MessageSquareText, SendHorizonal, Sparkles, AlertCircle } from 'lucide-react';

type ChatMessage = {
  role: 'user' | 'assistant';
  text: string;
};

/** Friendly label for a route path, shown in the confirmation message after navigating. */
const labelForPath = (path: string): string => {
  if (path === '/') return 'de homepage';
  if (path === '/sprints') return 'het sprintoverzicht';
  if (path === '/projecten') return 'de projecten';
  if (path === '/leeruitkomsten') return 'de leeruitkomsten';
  if (path === '/dagboek') return 'het dagboek';
  if (path === '/over-mij') return '"Over mij"';
  const sprint = path.match(/^\/sprints\/(\d+)$/);
  if (sprint) return `Sprint ${sprint[1]}`;
  const project = path.match(/^\/projecten\/(.+)$/);
  if (project) return getProject(project[1])?.title ?? 'dat project';
  return 'dat onderdeel';
};

export const GeminiChatbot: React.FC = () => {
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: 'Hoi! Ik ben de portfolio-assistent van Bjorn. Vraag me iets over zijn minor, of zeg bijvoorbeeld "laat sprint 1 zien" en ik navigeer er direct naartoe.',
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Scrol alleen binnen het chatvenster zelf naar het nieuwste bericht,
    // in plaats van scrollIntoView te gebruiken - dat sleept namelijk ook de
    // hele pagina mee, wat botst met een eventuele paginanavigatie hieronder.
    const container = messagesContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, loading]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const trimmedPrompt = prompt.trim();

    if (!trimmedPrompt) {
      setError('Typ eerst een bericht.');
      return;
    }

    setLoading(true);
    setError('');

    const userMessage: ChatMessage = { role: 'user', text: trimmedPrompt };
    const assistantPlaceholder: ChatMessage = {
      role: 'assistant',
      text: 'Ik denk na...',
    };

    setMessages((prev) => [...prev, userMessage, assistantPlaceholder]);
    setPrompt('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: trimmedPrompt,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const message = data?.error || 'Er ging iets mis bij het ophalen van het antwoord.';
        throw new Error(message);
      }

      if (data?.functionCall?.name === 'navigate_to_section') {
        const target = data.functionCall.args?.target as string | undefined;
        const label = target ? labelForPath(target) : 'dat onderdeel';

        if (target) {
          navigate(target, { viewTransition: true });
        }

        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: 'assistant',
            text: `Ik breng je naar ${label} 👇`,
          };
          return updated;
        });
        return;
      }

      const answer = data?.answer || 'Ik kon geen antwoord genereren.';

      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = { role: 'assistant', text: answer };
        return updated;
      });
    } catch {
      setError('Het antwoord kon niet worden opgehaald. Probeer het later opnieuw.');
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: 'assistant',
          text: 'Er ging iets mis bij het ophalen van het antwoord. Probeer het later opnieuw.',
        };
        return updated;
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="gemini-chatbot-section" aria-labelledby="chatbot-title">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex size-9 items-center justify-center rounded-md border border-border bg-accent-soft text-accent">
          <MessageSquareText className="size-4" aria-hidden="true" />
        </div>
        <div>
          <p className="text-label font-medium uppercase text-subtle">Gemini AI Chatbot</p>
          <h2 id="chatbot-title" className="text-h3 font-semibold text-text">
            Mini chatbot
          </h2>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-surface p-4 sm:p-5">
        <p className="mb-4 text-small text-subtle">Veilig verbonden via je eigen backend.</p>

        {error && (
          <div role="alert" className="mb-4 flex items-center gap-2 rounded-md border border-border bg-surface-raised px-3 py-2 text-small text-text">
            <AlertCircle className="size-4 shrink-0 text-accent" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div
          ref={messagesContainerRef}
          role="log"
          aria-live="polite"
          aria-label="Gesprek met de portfolio-assistent"
          className="mb-4 max-h-80 space-y-3 overflow-y-auto rounded-md border border-border bg-bg p-4"
        >
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-lg px-3 py-2 text-small ${
                  message.role === 'user'
                    ? 'bg-accent text-bg'
                    : 'border border-border bg-surface-raised text-text'
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
          <label htmlFor="chatbot-input" className="sr-only">
            Jouw vraag
          </label>
          <input
            id="chatbot-input"
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Vraag iets over Bjorns portfolio..."
            className="min-h-11 flex-1 rounded-md border border-border bg-bg px-3.5 py-2.5 text-small text-text placeholder:text-subtle focus:border-accent"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent px-4 py-2.5 text-small font-medium text-bg transition-colors duration-150 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Sparkles className="size-4 animate-pulse" aria-hidden="true" />
                <span>Bezig...</span>
              </>
            ) : (
              <>
                <SendHorizonal className="size-4" aria-hidden="true" />
                <span>Verstuur</span>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};
