import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SCREENSHOT_TEXT as TEXT } from '../content/index';
import type { Screenshot } from '../content/index';
import { Hint } from './ui/Hint';
import { Reveal } from './ui/Reveal';

const NAV_BUTTON =
  'inline-flex size-11 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:text-accent';

/**
 * Large view of the screenshots. A native modal dialog: the browser keeps the focus inside, closes it on Escape
 * and returns the focus to the thumbnail. The explicit role lets other shortcuts see that something is open.
 */
function Lightbox({ shots, start, onClose }: { shots: Screenshot[]; start: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(start);
  const shot = shots[index];
  const go = (step: number) => setIndex((i) => (i + step + shots.length) % shots.length);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.body.dataset.scrollLocked = '';
    return () => {
      delete document.body.dataset.scrollLocked;
      dialog?.close();
    };
  }, []);
  useEffect(() => areaRef.current?.scrollTo(0, 0), [index]);

  return (
    <dialog
      ref={ref}
      role="dialog"
      aria-label={TEXT.dialog}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        else if (e.key === 'ArrowRight') go(1);
        // Keep the command menu closed: it would open behind this dialog.
        else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') e.preventDefault();
        else return;
        e.stopPropagation();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-bg text-text"
    >
      <div className="flex h-full flex-col">
        <div className="flex justify-end px-4 pt-3">
          <button type="button" onClick={onClose} aria-label={TEXT.close} className={NAV_BUTTON}>
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>
        {/* Tall phone screenshots scroll; clicking next to the image closes the view. */}
        <div
          ref={areaRef}
          tabIndex={0}
          role="group"
          aria-label={shot.alt}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          className="flex min-h-0 flex-1 items-start justify-center overflow-y-auto px-4 py-2"
        >
          <img
            key={shot.file}
            src={`/screenshots/${shot.file}.webp`}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            className={`h-auto w-full rounded-md border border-border ${shot.width > shot.height ? 'max-w-5xl' : 'max-w-sm'}`}
          />
        </div>
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <p aria-live="polite" className="text-small text-muted">
            {shot.caption}{' '}
            <span className="whitespace-nowrap tabular-nums text-subtle">
              {index + 1} / {shots.length}
            </span>
          </p>
          <div className="flex shrink-0">
            <button type="button" onClick={() => go(-1)} aria-label={TEXT.previous} className={NAV_BUTTON}>
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={TEXT.next} className={NAV_BUTTON}>
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

/** Thumbnails of a project; a click opens the large image. */
export function ScreenshotGallery({ shots, inventedData }: { shots: Screenshot[]; inventedData: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const columns = shots.length % 3 === 0 ? 3 : 2;
  return (
    <>
      <Hint text={TEXT.intro} touch={TEXT.introTouch} className="mb-4" />
      <ul className={`grid gap-x-4 gap-y-6 ${columns === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {shots.map((shot, i) => (
          <Reveal as="li" index={i % columns} key={shot.file}>
            <figure>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-haspopup="dialog"
                className="press block w-full overflow-hidden rounded-lg border border-border hover:border-accent"
              >
                <img
                  src={`/screenshots/${shot.file}-klein.webp`}
                  alt={shot.alt}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="aspect-4/3 h-auto w-full object-cover object-top"
                />
              </button>
              <figcaption className="mt-2 text-small text-muted">{shot.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
      {inventedData && <p className="mt-6 text-small text-muted">{TEXT.inventedData}</p>}
      {open !== null && <Lightbox shots={shots} start={open} onClose={() => setOpen(null)} />}
    </>
  );
}
