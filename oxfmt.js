import { defineConfig } from 'oxfmt'
import ultracite from 'ultracite/oxfmt'

// Oxfmt has no `extends`, so spread this into each repo's config.
export default defineConfig({
  ...ultracite,
  printWidth: 100,
  proseWrap: 'preserve',
  semi: false,
  singleAttributePerLine: true,
  singleQuote: true,
  sortImports: {
    groups: [
      'type-import',
      ['value-builtin', 'value-external'],
      'value-internal',
      ['value-parent', 'value-sibling', 'value-index'],
      'unknown',
    ],
    ignoreCase: true,
    internalPattern: ['@/'],
    newlinesBetween: true,
    order: 'asc',
  },
})
