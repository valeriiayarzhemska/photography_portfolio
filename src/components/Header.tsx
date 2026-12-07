'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { ChevronIcon } from './Icons';
import { PageLink } from './PageLink';

export type NavItem = {
  href: string;
  label: string;
  /** Sub-items shown in a dropdown (desktop) or indented (mobile). */
  children?: { href: string; label: string }[];
  /** Highlights the item as the current section. */
  current?: boolean;
};

type Props = {
  logo: string;
  logoHref: string;
  items: NavItem[];
  bookHref: string;
  bookLabel: string;
  menuLabel: string;
  closeLabel: string;
  submenuLabel: string;
  langHref: string;
  langShort: string;
  langLabel: string;
};

/** Internal pages go through next/link (prefetch, no full reload); anchors stay plain. */
function NavLink({
  href,
  ...props
}: React.ComponentProps<'a'> & { href: string }) {
  if (href.startsWith('#')) {
    return <a href={href} {...props} />;
  }
  return <PageLink href={href} {...props} />;
}

function Dropdown({
  item,
  submenuLabel,
}: {
  item: NavItem;
  submenuLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [open]);

  const focusItem = (step: 1 | -1 | 'first' | 'last') => {
    const links = [
      ...(ref.current?.querySelectorAll<HTMLAnchorElement>('[role="menu"] a') ??
        []),
    ];
    const current = links.indexOf(document.activeElement as HTMLAnchorElement);
    const next =
      step === 'first'
        ? 0
        : step === 'last'
          ? links.length - 1
          : (current + step + links.length) % links.length;
    links[next]?.focus();
  };

  return (
    <li
      ref={ref}
      className="group relative flex h-16 items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!ref.current?.contains(event.relatedTarget as Node)) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation();
          setOpen(false);
          ref.current?.querySelector('button')?.focus();
        } else if (event.key === 'ArrowDown') {
          event.preventDefault();
          if (!open) {
            setOpen(true);
            requestAnimationFrame(() => focusItem('first'));
          } else {
            focusItem(1);
          }
        } else if (event.key === 'ArrowUp' && open) {
          event.preventDefault();
          focusItem(-1);
        }
      }}
    >
      <span className="flex items-center">
        <NavLink
          href={item.href}
          aria-current={item.current ? 'page' : undefined}
          className={`hover:text-ink py-2 transition-colors ${item.current ? 'text-ink' : 'text-muted'}`}
        >
          {item.label}
        </NavLink>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-haspopup="menu"
          aria-label={submenuLabel}
          onClick={() => setOpen((value) => !value)}
          className="text-muted hover:text-ink -mr-2 flex size-8 items-center justify-center"
        >
          <ChevronIcon
            className={`size-3.5 transition-transform ${open ? '-rotate-90' : 'rotate-90'}`}
          />
        </button>
      </span>
      <div
        className={`absolute top-full -left-4 duration-200 ease-out motion-reduce:transition-none ${
          open
            ? 'visible translate-y-0 opacity-100 transition-[opacity,translate]'
            : 'invisible -translate-y-1.5 opacity-0 transition-[opacity,translate,visibility]'
        }`}
      >
        <ul
          id={menuId}
          role="menu"
          aria-label={item.label}
          className="border-line bg-paper min-w-48 border py-2 shadow-[0_12px_32px_-16px_rgb(0_0_0/0.25)]"
        >
          {item.children?.map((child) => (
            <li key={child.href} role="none">
              <NavLink
                role="menuitem"
                href={child.href}
                onClick={() => setOpen(false)}
                className="hover:bg-mist focus-visible:bg-mist block px-4 py-2.5 text-[0.8125rem] outline-offset-[-2px]"
              >
                {child.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function Header({
  logo,
  logoHref,
  items,
  bookHref,
  bookLabel,
  menuLabel,
  closeLabel,
  submenuLabel,
  langHref,
  langShort,
  langLabel,
}: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="border-line bg-paper/95 sticky top-0 z-40 border-b backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <NavLink
          href={logoHref}
          className="heading text-sm tracking-normal md:text-base"
          onClick={close}
        >
          {logo}
        </NavLink>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-6 text-[0.8125rem] whitespace-nowrap 2xl:gap-7">
            {items.map((item) =>
              item.children?.length ? (
                <Dropdown
                  key={item.href}
                  item={item}
                  submenuLabel={submenuLabel}
                />
              ) : (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    aria-current={item.current ? 'page' : undefined}
                    className={`hover:text-ink transition-colors ${item.current ? 'text-ink' : 'text-muted'}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={langHref}
            hrefLang={langShort.toLowerCase()}
            aria-label={langLabel}
            title={langLabel}
            className="text-muted hover:text-ink flex size-11 items-center justify-center text-xs font-semibold tracking-widest"
          >
            {langShort}
          </a>
          <NavLink
            href={bookHref}
            className="bg-ink text-paper hover:bg-ink-soft hidden min-h-10 items-center px-5 text-[0.8125rem] font-semibold sm:inline-flex"
          >
            {bookLabel}
          </NavLink>
          <button
            type="button"
            className="flex size-11 flex-col items-center justify-center gap-1.5 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? closeLabel : menuLabel}
            onClick={() => setOpen((value) => !value)}
          >
            <span
              className={`bg-ink h-px w-6 transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
            />
            <span
              className={`bg-ink h-px w-6 transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={`border-line bg-paper absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t duration-300 ease-out motion-reduce:transition-none xl:hidden ${
          open
            ? 'visible translate-y-0 opacity-100 transition-[opacity,translate]'
            : 'invisible -translate-y-2 opacity-0 transition-[opacity,translate,visibility]'
        }`}
      >
        <nav aria-label="Mobile" className="container-page py-8">
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.href} className="border-line border-b">
                <NavLink
                  href={item.href}
                  onClick={close}
                  aria-current={item.current ? 'page' : undefined}
                  className="heading block py-5 text-xl"
                >
                  {item.label}
                </NavLink>
                {item.children?.length ? (
                  <ul className="-mt-2 flex flex-wrap gap-x-6 gap-y-1 pb-5">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <NavLink
                          href={child.href}
                          onClick={close}
                          className="text-muted hover:text-ink inline-flex min-h-11 items-center text-[0.9375rem]"
                        >
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <NavLink
            href={bookHref}
            onClick={close}
            className="bg-ink text-paper mt-8 flex min-h-12 items-center justify-center text-sm font-semibold"
          >
            {bookLabel}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
