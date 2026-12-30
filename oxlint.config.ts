import { defineConfig } from 'oxlint'
import core from 'ultracite/oxlint/core'

import shared from './oxlint.js'

export default defineConfig({
  extends: [core, shared],
  ignorePatterns: core.ignorePatterns,
})
