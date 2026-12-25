import { useId, useState } from 'react';
import { Link } from 'react-router';
import { Plus } from 'lucide-react';
import { FAQ } from '../content/index';
import { SectionHeading } from './ui/SectionHeading';

/** Without JS nothing can be opened, so then every answer is simply shown. */
const NO_SCRIPT_CSS = '.faq-panel{visibility:visible!important;grid-template-rows:1fr!important;opacity:1!important}';

/** Accordion with one question open at a time. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();

  return (
    <>
      <SectionHeading title={FAQ.title} />
      <noscript>
        <style>{NO_SCRIPT_CSS}</style>
      </noscript>
      <div className="divide-y divide-border border-y border-border">
        {FAQ.items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q}>
              <h3>
                <button
                  type="button"
                  id={`${id}-q${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${id}-a${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left font-medium text-text transition-colors duration-150 hover:text-accent"
                >
                  {item.q}
                  <Plus
                    aria-hidden="true"
                    className={`size-5 shrink-0 text-accent transition-[rotate] duration-300 ease-out-soft ${isOpen ? 'rotate-45' : ''}`}
                  />
                </button>
              </h3>
              {/* A closed panel is also invisible, so its link cannot get the focus. */}
              <div
                id={`${id}-a${i}`}
                role="region"
                aria-labelledby={`${id}-q${i}`}
                className={`faq-panel grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out-soft ${
                  isOpen ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
                }`}
              >
                {/* Room on the sides, or the focus outline of the link is cut off. */}
                <div className="-mx-2 min-h-0 overflow-hidden px-2">
                  <div className="max-w-prose pb-5 text-muted">
                    <p>{item.a}</p>
                    {item.link && (
                      <Link to={item.link.to} viewTransition className="press mt-1 inline-flex min-h-11 items-center text-small font-medium text-accent hover:text-accent-hover">
                        <span className="link-line">{item.link.label}</span>
                        <span aria-hidden="true" className="link-arrow ml-1">→</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
