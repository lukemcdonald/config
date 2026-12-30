import { defineConfig } from 'oxlint'

// Personal rule changes only. List this last in `extends`, after the Ultracite presets.
export default defineConfig({
  rules: {
    'func-style': 'off',
    'no-use-before-define': 'off',
    'unicorn/filename-case': 'off',
  },
})
