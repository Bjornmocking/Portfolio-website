import { useEffect, useRef, type Dispatch, type FormEvent, type RefObject, type SetStateAction } from 'react';
import { Link, useLocation, type NavigateFunction } from 'react-router';
import { AlertCircle, SendHorizonal, X } from 'lucide-react';
import { CHAT_HISTORY, CHAT_MAX_LENGTH, CHAT_REPLIES, CHAT_TEXT, getChatPages } from '../../content/index';
import { parseChatText, type Part } from '../../lib/chat-markdown';
import { CHAT_LAYER } from './ChatWidget';

export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  /** The page the chatbot opened with this answer. */
  page?: { path: string; label: string };
  /** Shown in the window, but never sent along as memory. */
  error?: boolean;
}

interface Props {
  messages: ChatMessage[];
  setMessages: Dispatch<SetStateAction<ChatMessage[]>>;
  draft: string;
  setDraft: Dispatch<SetStateAction<string>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  busy: RefObject<boolean>;
  navigate: NavigateFunction;
  focusSignal: number;
  onClose: () => void;
}

const TIMEOUT_MS = 28_000;
const COUNTER_FROM = 400;
const PANEL_ID = 'chat-panel';

/** Set when the chatbot navigates while the visitor is in the chat, so the new page cannot take the focus. */
let keepFocus = false;

const currentPath = (): string => {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const withHash = path + window.location.hash;
  return getChatPages().some((p) => p.path === withHash) ? withHash : path;
};

/** The memory of the model: an answer that navigated also says where it went. */
const toHistory = (messages: ChatMessage[]) =>
  messages
    .filter((m) => !m.error)
    .slice(-CHAT_HISTORY)
    .map(({ role, text, page }) => ({
      role,
      text: page ? `${text} ${CHAT_TEXT.navigatedBefore}${page.label}${CHAT_TEXT.navigatedAfter}` : text,
    }));

/**
 * Sends one question. It only uses state of the widget, which stays mounted,
 * so the answer also arrives after the window is closed or the page has changed.
 */
async function ask(
  question: string,
  { messages, setMessages, setLoading, busy, navigate }: Pick<Props, 'messages' | 'setMessages' | 'setLoading' | 'busy' | 'navigate'>,
) {
  if (busy.current) return false;
  busy.current = true;
  const asked: ChatMessage = { role: 'user', text: question };
  setMessages((prev) => [...prev, asked]);
  setLoading(true);

  let reply: ChatMessage = { role: 'assistant', text: CHAT_REPLIES.unavailable, error: true };
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: toHistory([...messages, asked]), currentPath: currentPath() }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const data = await response.json();
    if (response.ok && typeof data?.answer === 'string') {
      // Only pages from our own fixed list can be opened.
      const page = getChatPages().find((p) => p.path === data.page?.path);
      reply = { role: 'assistant', text: data.answer, ...(page ? { page: { path: page.path, label: page.label } } : {}) };
    } else if (!response.ok && typeof data?.error === 'string') {
      reply.text = data.error;
    }
  } catch {
    // Network problem, timeout or no JSON: the standard message stays.
  }

  setMessages((prev) => [...prev, reply]);
  setLoading(false);
  busy.current = false;
  if (reply.page) {
    keepFocus = !!document.getElementById(PANEL_ID)?.contains(document.activeElement);
    navigate(reply.page.path, { viewTransition: true });
  }
  return true;
}

const inline = (parts: Part[]) =>
  parts.map((part, i) => (part.bold ? <strong key={i} className="font-semibold">{part.text}</strong> : part.text));

function AnswerText({ text }: { text: string }) {
  return (
    <div className="space-y-2">
      {parseChatText(text).map((block, i) => {
        if (block.type === 'paragraph') return <p key={i}>{inline(block.parts)}</p>;
        const List = block.ordered ? 'ol' : 'ul';
        return (
          <List key={i} className={`space-y-1 pl-5 ${block.ordered ? 'list-decimal' : 'list-disc'}`}>
            {block.items.map((item, j) => (
              <li key={j}>{inline(item)}</li>
            ))}
          </List>
        );
      })}
    </div>
  );
}

/** The chat window. Not modal: the page stays usable next to it. */
export function ChatPanel(props: Props) {
  const { messages, draft, setDraft, loading, focusSignal, onClose } = props;
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const { key } = useLocation();

  const focusInput = () => inputRef.current?.focus({ preventScroll: true });

  useEffect(() => {
    focusInput();
  }, [focusSignal]);

  // Runs after the effects of the new page.
  useEffect(() => {
    if (!keepFocus) return;
    keepFocus = false;
    focusInput();
  }, [key]);

  // Only the log scrolls; scrollIntoView would move the page too.
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, loading]);

  const send = (question: string) => {
    focusInput();
    return ask(question, props);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const question = draft.trim();
    if (!question || props.busy.current) return;
    setDraft('');
    void send(question);
  };

  return (
    <section
      id={PANEL_ID}
      aria-label={CHAT_TEXT.title}
      style={CHAT_LAYER}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || e.defaultPrevented) return;
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }}
      className="slide-in fixed inset-x-0 bottom-0 z-[45] flex max-h-[65dvh] flex-col rounded-t-lg border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] shadow-2xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:max-h-[min(36rem,calc(100dvh-7rem))] sm:w-96 sm:rounded-lg sm:border"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border py-1 pl-4 pr-1">
        <h2 className="text-small font-semibold text-text">{CHAT_TEXT.title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={CHAT_TEXT.close}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:text-accent"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label={CHAT_TEXT.log}
        tabIndex={0}
        className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 text-small"
      >
        {messages.length === 0 && (
          <div className="space-y-3">
            <p className="text-text">{CHAT_TEXT.welcome}</p>
            <p className="text-label font-medium uppercase text-subtle">{CHAT_TEXT.examplesTitle}</p>
            <ul className="space-y-2">
              {CHAT_TEXT.examples.map((example) => (
                <li key={example}>
                  <button
                    type="button"
                    onClick={() => void send(example)}
                    disabled={loading}
                    className="min-h-11 w-full rounded-md border border-border px-3 py-2 text-left text-muted transition-colors duration-150 hover:border-accent hover:text-accent"
                  >
                    {example}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {messages.map((message, i) => (
          <div key={i} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] break-words rounded-lg px-3 py-2 ${
                message.role === 'user'
                  ? 'bg-accent text-bg'
                  : `border bg-surface-raised text-text ${message.error ? 'border-accent' : 'border-border'}`
              }`}
            >
              <span className="sr-only">{message.role === 'user' ? CHAT_TEXT.you : CHAT_TEXT.bot}</span>
              {message.error ? (
                <p className="flex gap-2">
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{message.text}</span>
                </p>
              ) : message.role === 'user' ? (
                message.text
              ) : (
                <AnswerText text={message.text} />
              )}
              {message.page && (
                <p className="mt-2 text-muted">
                  {CHAT_TEXT.navigatedBefore}
                  {/* Vertical padding on an inline link enlarges the touch target without moving the text. */}
                  <Link to={message.page.path} viewTransition className="py-3 text-accent underline hover:text-accent-hover">
                    {message.page.label}
                  </Link>
                  {CHAT_TEXT.navigatedAfter}
                </p>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="flex gap-1.5 rounded-lg border border-border bg-surface-raised px-3 py-3.5">
              {[0, 200, 400].map((delay) => (
                <span key={delay} aria-hidden="true" style={{ animationDelay: `${delay}ms` }} className="size-1.5 animate-pulse rounded-full bg-muted" />
              ))}
              <span className="sr-only">{CHAT_TEXT.loading}</span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={onSubmit} className="border-t border-border p-3">
        <label htmlFor="chat-input" className="sr-only">
          {CHAT_TEXT.inputLabel}
        </label>
        <div className="flex gap-2">
          <input
            ref={inputRef}
            id="chat-input"
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={CHAT_TEXT.placeholder}
            maxLength={CHAT_MAX_LENGTH}
            autoComplete="off"
            enterKeyHint="send"
            className="min-h-11 min-w-0 flex-1 rounded-md border border-border bg-bg px-3 text-body text-text placeholder:text-subtle focus:border-accent sm:text-small"
          />
          <button
            type="submit"
            disabled={loading}
            aria-label={CHAT_TEXT.send}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md bg-accent text-bg transition-colors duration-150 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            <SendHorizonal className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-2 flex items-start justify-between gap-3 text-label tracking-normal text-subtle">
          <p>{CHAT_TEXT.notice}</p>
          {draft.length >= COUNTER_FROM && (
            <p className="shrink-0 tabular-nums">
              {draft.length}/{CHAT_MAX_LENGTH}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
