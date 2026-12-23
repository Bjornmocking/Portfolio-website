import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router';
import { MessageCircle } from 'lucide-react';
import { CHAT_REPLIES, CHAT_TEXT } from '../../content/index';
import type { ChatMessage } from './ChatPanel';

/** Keeps the chat out of the page transition of the rest of the site. */
export const CHAT_LAYER = { viewTransitionName: 'chat' } as const;

/** Only where there is free margin next to the page, so it never covers content. The header has a chat button below that width. */
const FAB =
  'fixed bottom-4 right-4 z-[45] hidden size-14 items-center justify-center rounded-full! bg-accent text-bg shadow-lg press hover:bg-accent-hover min-[1200px]:inline-flex';

const loadPanel = () => import('./ChatPanel');
const preload = () => void loadPanel().catch(() => {});

const ChatPanel = lazy(() =>
  loadPanel()
    .then((m) => ({ default: m.ChatPanel }))
    // Without this a failed download (offline, or after a new deploy) would break the whole page.
    .catch(() => ({
      default: () => (
        <p role="alert" style={CHAT_LAYER} className="fixed bottom-4 left-4 right-4 z-[45] rounded-lg border border-border bg-surface p-4 text-small text-text shadow-lg sm:left-auto sm:w-96">
          {CHAT_REPLIES.unavailable}
        </p>
      ),
    })),
);

/** Floating chat on every page. It holds the conversation; the window itself is loaded on first use. */
export function ChatWidget() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusSignal, setFocusSignal] = useState(0);
  const busy = useRef(false);
  const fab = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const restoreFocus = useRef(false);
  const navigate = useNavigate();

  const show = useCallback(() => {
    const active = document.activeElement;
    if (active instanceof HTMLElement && active !== document.body) opener.current = active;
    setOpen(true);
    setFocusSignal((n) => n + 1);
  }, []);

  const close = useCallback(() => {
    restoreFocus.current = true;
    setOpen(false);
  }, []);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    window.addEventListener('open-chat', show);
    return () => window.removeEventListener('open-chat', show);
  }, [show]);

  // After closing, so the round button is visible again when it gets the focus.
  useEffect(() => {
    if (open || !restoreFocus.current) return;
    restoreFocus.current = false;
    const target = opener.current?.isConnected ? opener.current : fab.current;
    opener.current = null;
    target?.focus({ preventScroll: true });
  }, [open]);

  if (!mounted) return null;

  const button = (
    <button
      ref={fab}
      type="button"
      onClick={show}
      onPointerEnter={preload}
      onFocus={preload}
      aria-label={CHAT_TEXT.open}
      aria-expanded={open}
      style={CHAT_LAYER}
      className={FAB}
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </button>
  );

  return createPortal(
    open ? (
      <Suspense fallback={button}>
        <ChatPanel
          messages={messages}
          setMessages={setMessages}
          draft={draft}
          setDraft={setDraft}
          loading={loading}
          setLoading={setLoading}
          busy={busy}
          navigate={navigate}
          focusSignal={focusSignal}
          onClose={close}
        />
      </Suspense>
    ) : (
      button
    ),
    document.body,
  );
}
