import { defineConfig } from 'oxfmt'

import shared from './oxfmt.js'

export default defineConfig({
  ...shared,
  ignorePatterns: [...shared.ignorePatterns, 'CHANGELOG.md'],
})
