// Type-checked only: the ways repos build on the shared Oxfmt config.
import { defineConfig } from 'oxfmt'

import shared from './oxfmt.js'

export default defineConfig({
  ...shared,
  ignorePatterns: [...shared.ignorePatterns, 'dist/**'],
  sortTailwindcss: { ...shared.sortTailwindcss, stylesheet: './src/global.css' },
})
