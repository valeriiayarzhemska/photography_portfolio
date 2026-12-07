'use client';

import { useRef, type MouseEvent, type ReactNode } from 'react';

type Props = {
  summary: ReactNode;
  children: ReactNode;
  className?: string;
  summaryClassName?: string;
};

const EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * A native <details> that opens and closes with a smooth height animation.
 * Without JS it still works as a plain <details>; with reduced motion it
 * toggles instantly. `data-state` on the <details> flips right away, so icons
 * can turn while the panel is still moving (`group-data-[state=open]:…`).
 */
export function Disclosure({
  summary,
  children,
  className = '',
  summaryClassName = '',
}: Props) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<Animation | null>(null);

  const setState = (open: boolean) => {
    if (detailsRef.current) {
      detailsRef.current.dataset.state = open ? 'open' : 'closed';
    }
  };

  const onClick = (event: MouseEvent<HTMLElement>) => {
    const details = detailsRef.current;
    const panel = panelRef.current;
    if (
      !details ||
      !panel ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return; // Native toggle; `onToggle` keeps data-state in sync.
    }
    event.preventDefault();

    // "closed" also covers a panel that is still closing: then it reopens.
    const opening = details.dataset.state !== 'open';
    // A closed <details> still lays out its content in Chrome: start from 0.
    const from = details.open ? panel.getBoundingClientRect().height : 0;
    animationRef.current?.cancel();

    if (opening) {
      details.open = true;
    }
    setState(opening);
    const to = opening ? panel.scrollHeight : 0;

    const animation = panel.animate(
      {
        height: [`${from}px`, `${to}px`],
        opacity: opening ? [from ? 1 : 0, 1] : [1, 0],
      },
      {
        duration: Math.min(450, 220 + Math.abs(to - from) * 0.4),
        easing: EASING,
      },
    );
    animationRef.current = animation;
    animation.onfinish = () => {
      animationRef.current = null;
      if (!opening) {
        details.open = false;
      }
    };
  };

  return (
    <details
      ref={detailsRef}
      data-state="closed"
      className={`group ${className}`}
      // Opened another way (find in page, no JS yet): keep the state right.
      onToggle={(event) => {
        if (!animationRef.current) {
          setState(event.currentTarget.open);
        }
      }}
    >
      <summary
        onClick={onClick}
        className={`cursor-pointer list-none [&::-webkit-details-marker]:hidden ${summaryClassName}`}
      >
        {summary}
      </summary>
      <div ref={panelRef} className="overflow-hidden">
        {children}
      </div>
    </details>
  );
}
