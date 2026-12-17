import { useEffect, useRef } from 'react';

import { CLOUD_CONTENTS } from './sections';

export function OnThisPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const links = [...root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
    const indicator = root.querySelector<HTMLElement>(
      'span[aria-hidden="true"]',
    );
    const byId = new Map<string, HTMLAnchorElement>();
    links.forEach((a) => byId.set(a.getAttribute('href')!.slice(1), a));
    const setActive = (id: string) => {
      links.forEach((a) => {
        const on = a.getAttribute('href') === `#${id}`;
        if (on) {
          a.setAttribute('data-active', 'true');
          a.setAttribute('aria-current', 'location');
          a.classList.add('text-shade-light-12', 'dark:text-shade-dark-12');
          a.classList.remove(
            'text-shade-light-9',
            'hover:text-shade-light-12',
            'dark:text-shade-dark-9',
            'dark:hover:text-shade-dark-12',
          );
        } else {
          a.removeAttribute('data-active');
          a.removeAttribute('aria-current');
          a.classList.remove('text-shade-light-12', 'dark:text-shade-dark-12');
          a.classList.add(
            'text-shade-light-9',
            'hover:text-shade-light-12',
            'dark:text-shade-dark-9',
            'dark:hover:text-shade-dark-12',
          );
        }
      });
      const link = byId.get(id);
      if (link && indicator) {
        indicator.style.top = `${link.offsetTop}px`;
        indicator.style.height = `${link.offsetHeight}px`;
      }
    };
    setActive(CLOUD_CONTENTS[0].id);
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        if (!visible.size) return;
        let best: string | undefined;
        let bestTop = Infinity;
        visible.forEach((id) => {
          const el = document.getElementById(id);
          if (!el) return;
          const top = el.getBoundingClientRect().top;
          if (top <= 200 && top < bestTop) {
            bestTop = top;
            best = id;
          }
        });
        if (!best) {
          let minTop = Infinity;
          visible.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;
            const top = el.getBoundingClientRect().top;
            if (top < minTop) {
              minTop = top;
              best = id;
            }
          });
        }
        if (best) setActive(best);
      },
      { rootMargin: '-100px 0px -80% 0px', threshold: [0, 0.1, 0.5, 1] },
    );
    byId.forEach((_link, id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className="max-xl:hidden xl:border-r xl:px-(--minimal-gutter) xl:py-20 border-rule"
    >
      <nav aria-label="On this page" className="relative xl:sticky xl:top-24">
        <span
          aria-hidden="true"
          className="absolute left-[calc(-1*var(--minimal-gutter)-1px)] w-[3px] bg-shade-light-12 transition-[top,height] duration-300 ease-out motion-reduce:transition-none dark:bg-shade-dark-12"
        ></span>
        <ul
          role="list"
          className="flex flex-col gap-4 [&:has(a:hover)_a:not(:hover):not([data-active])]:text-shade-light-9 dark:[&:has(a:hover)_a:not(:hover):not([data-active])]:text-shade-dark-9"
        >
          {CLOUD_CONTENTS.map((section, index) => (
            <li key={section.id}>
              <a
                href={section.href}
                {...(index === 0
                  ? { 'aria-current': 'location', 'data-active': 'true' }
                  : {})}
                className={`relative block text-sm/5 font-medium tracking-[-0.01em] after:absolute after:inset-x-0 after:-inset-y-2 transition-[color] duration-200 ease-out hover:duration-100 focus-visible:duration-100 motion-reduce:transition-none group/link ${
                  index === 0
                    ? 'text-shade-light-12 dark:text-shade-dark-12'
                    : 'text-shade-light-9 hover:text-shade-light-12 dark:text-shade-dark-9 dark:hover:text-shade-dark-12'
                }`}
              >
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
