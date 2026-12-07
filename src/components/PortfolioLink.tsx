import Link from 'next/link';

import { ArrowIcon } from './Icons';

type Props = {
  href: string;
  children: React.ReactNode;
  /** Light text for dark sections. */
  light?: boolean;
  className?: string;
};

/** "See the portfolio →" text link from home page blocks to the portfolio. */
export function PortfolioLink({
  href,
  children,
  light,
  className = '',
}: Props) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-11 items-center gap-3 border-b pb-1 text-sm font-semibold transition-colors ${
        light
          ? 'border-paper/40 hover:border-paper text-paper'
          : 'border-ink/30 hover:border-ink text-ink'
      } ${className}`}
    >
      {children}
      <ArrowIcon className="w-7 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
    </Link>
  );
}
