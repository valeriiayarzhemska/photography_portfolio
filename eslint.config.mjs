import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { rules: { curly: ['error', 'all'] } },
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts']),
]);
