'use client';

import { useEffect, useState } from 'react';
import { cn } from 'cn';

export type TermsContentsItem = {
  id: string;
  number: string;
  label: string;
};

export const TermsContents = ({ items }: { items: TermsContentsItem[] }) => {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');

  useEffect(() => {
    if (items.length === 0) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const offset = 140;
      let current = items[0].id;

      for (const item of items) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }

      setActiveId((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items]);

  return (
    <nav aria-label='Table of contents'>
      <ol className='space-y-0.5'>
        {items.map((item) => {
          const isActive = item.id === activeId;

          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  'group flex items-baseline gap-2.5 py-1.5 text-[13px] transition-colors duration-200',
                  isActive
                    ? 'text-foreground font-medium'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <span
                  className={cn(
                    'font-mono text-[10px] tabular-nums transition-colors duration-200',
                    isActive
                      ? 'text-foreground/60'
                      : 'text-muted-foreground/40 group-hover:text-muted-foreground/60'
                  )}
                >
                  {item.number}
                </span>
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
