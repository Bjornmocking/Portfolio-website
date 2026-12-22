import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Presentation as PresentationIcon } from 'lucide-react';
import type { Sprint } from '../content/index';
import { PRESENTATION_TEXT } from '../content/presentation';
import { Presentation } from './Presentation';
import { Button } from './ui/Button';

const isTyping = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement && (target.isContentEditable || !!target.closest('input, textarea, select'));

const leaveFullscreen = () => {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
};

/** "Presenteer" button plus the P shortcut. Give it a key per sprint so it resets on navigation. */
export function PresentButton({ sprint }: { sprint: Sprint }) {
  const [open, setOpen] = useState(false);
  const isOpen = useRef(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const start = useCallback(() => {
    isOpen.current = true;
    setOpen(true);
    // Must be called directly from the key press or click. Without support (iPhone) or permission
    // the presentation is simply an overlay over the whole page.
    document.documentElement
      .requestFullscreen?.()
      .then(() => {
        if (!isOpen.current) leaveFullscreen();
      })
      .catch(() => {});
  }, []);

  const close = useCallback(() => {
    if (!isOpen.current) return;
    isOpen.current = false;
    setOpen(false);
    leaveFullscreen();
    buttonRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'p' || e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.defaultPrevented) return;
      // The mobile menu, the command menu and the presentation itself are all dialogs.
      if (isTyping(e.target) || document.querySelector('[role="dialog"]')) return;
      e.preventDefault();
      start();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [start]);

  // Navigating away (for example with the back button) ends the presentation.
  useEffect(
    () => () => {
      if (isOpen.current) leaveFullscreen();
      isOpen.current = false;
    },
    [],
  );

  return (
    <>
      <Button ref={buttonRef} variant="secondary" onClick={start} aria-haspopup="dialog" aria-keyshortcuts="P">
        <PresentationIcon className="size-4" aria-hidden="true" />
        {PRESENTATION_TEXT.open}
        <kbd aria-hidden="true" className="hidden font-sans text-label text-subtle sm:inline">
          P
        </kbd>
      </Button>
      {open && createPortal(<Presentation sprint={sprint} onClose={close} />, document.body)}
    </>
  );
}
