import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { SCREENSHOT_TEXT } from '../content/index';
import type { Project } from '../content/index';
import { Hint } from './ui/Hint';

/** Size of the floating preview (4:3, like the thumbnails) and its distance from the pointer. */
const WIDTH = 272;
const HEIGHT = 204;
const GAP = 28;

const thumbnail = (file: string) => `/screenshots/${file}-klein.webp`;

/** Numbered list of the featured projects, with a preview that follows the mouse. */
export function WorkList({ projects }: { projects: Project[] }) {
  const box = useRef<HTMLDivElement>(null);
  /** The images of the preview only load once a mouse reaches the list. */
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState(0);

  // Moves the box directly, without a render for every mouse move.
  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (!box.current) return;
    const area = e.currentTarget.getBoundingClientRect();
    const pointer = e.clientX - area.left;
    // Stays between the project name on the left and the arrow on the right, so both can be read.
    const x = Math.min(Math.max(pointer + GAP, area.width * 0.565), area.width - WIDTH - 56);
    box.current.style.translate = `${x}px ${e.clientY - area.top - HEIGHT / 2}px`;
  };

  const enter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !box.current) return;
    // Start at the pointer instead of flying in from where the box was.
    box.current.style.transition = 'none';
    follow(e);
    void box.current.offsetWidth;
    box.current.style.transition = '';
    setArmed(true);
    setShown(true);
  };

  return (
    <>
      <div
        className="relative"
        onPointerEnter={enter}
        onPointerMove={(e) => e.pointerType === 'mouse' && follow(e)}
        onPointerLeave={() => setShown(false)}
      >
        <ol className="dim-list divide-y divide-border border-y border-border">
          {projects.map((project, i) => {
            const { kind, fact, preview } = project.highlight!;
            const number = String(i + 1).padStart(2, '0');
            return (
              <li key={project.slug} onPointerEnter={() => setActive(i)}>
                <Link
                  to={`/projecten/${project.slug}`}
                  viewTransition
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-6 active:bg-surface md:grid-cols-[3rem_minmax(0,1fr)_auto_6rem_1.5rem] md:gap-x-6 md:py-10"
                >
                  <span className="col-span-2 flex items-center justify-between text-small tabular-nums text-subtle md:hidden">
                    <span>
                      <span aria-hidden="true">{number} · </span>
                      {kind}
                    </span>
                    <ArrowRight aria-hidden="true" className="size-5" />
                  </span>
                  <span aria-hidden="true" className="text-small tabular-nums text-subtle max-md:hidden md:col-start-1 md:row-start-1">
                    {number}
                  </span>
                  <div className="min-w-0 md:col-start-2 md:row-start-1">
                    <h3 className="text-work font-semibold text-text">{project.title}</h3>
                    <p className="mt-1 text-small text-accent">{fact}</p>
                  </div>
                  <img
                    src={thumbnail(preview)}
                    alt=""
                    width={88}
                    height={66}
                    loading="lazy"
                    decoding="async"
                    className="work-thumb aspect-4/3 w-22 shrink-0 rounded-md border border-border object-cover object-top md:col-start-3 md:row-start-1"
                  />
                  <span className="text-small text-muted max-md:hidden md:col-start-4 md:row-start-1">{kind}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-6 text-subtle transition-[rotate,color] duration-250 ease-out-soft group-hover:-rotate-45 group-hover:text-accent group-focus-visible:-rotate-45 group-focus-visible:text-accent max-md:hidden md:col-start-5 md:row-start-1"
                  />
                </Link>
              </li>
            );
          })}
        </ol>
        <div
          ref={box}
          aria-hidden="true"
          className={`work-float pointer-events-none absolute left-0 top-0 z-20 overflow-hidden rounded-lg border border-border bg-surface ${
            shown ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
          style={{ width: WIDTH, height: HEIGHT }}
        >
          {armed &&
            projects.map((project, i) => (
              <img
                key={project.slug}
                src={thumbnail(project.highlight!.preview)}
                alt=""
                className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-200 ${i === active ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
        </div>
      </div>
      <Hint text={SCREENSHOT_TEXT.inventedDataHint} className="mt-4" />
    </>
  );
}
