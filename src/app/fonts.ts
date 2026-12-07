import { Manrope, Unbounded } from 'next/font/google';

// Unbounded is a Ukrainian-made typeface with full Cyrillic support.
export const display = Unbounded({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  variable: '--font-display',
  display: 'swap',
});

export const body = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-body',
  display: 'swap',
});

export const fontVariables = `${display.variable} ${body.variable}`;
