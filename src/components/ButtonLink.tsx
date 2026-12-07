import type { ComponentProps } from 'react';

type Variant = 'solid' | 'outline' | 'solid-light' | 'outline-light';

const variants: Record<Variant, string> = {
  solid: 'bg-ink text-paper hover:bg-ink-soft',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-paper',
  'solid-light': 'bg-paper text-ink hover:bg-mist',
  'outline-light':
    'border border-paper/60 text-paper hover:border-paper hover:bg-paper hover:text-ink',
};

type Props = ComponentProps<'a'> & { variant?: Variant };

export function ButtonLink({
  variant = 'solid',
  className = '',
  ...props
}: Props) {
  const external = props.href?.startsWith('http');
  return (
    <a
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
      className={`inline-flex min-h-12 items-center justify-center gap-3 px-6 text-sm font-semibold tracking-wide whitespace-nowrap transition-colors duration-200 ${variants[variant]} ${className}`}
    />
  );
}
