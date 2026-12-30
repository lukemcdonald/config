import oxfmt from '@thelukemcdonald/config/oxfmt'
import oxlint from '@thelukemcdonald/config/oxlint'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import ultracite from 'ultracite/oxfmt'

test('oxlint export only holds rules, so presets stay in each repo', () => {
  assert.deepEqual(Object.keys(oxlint), ['rules'])
})

test('oxfmt export keeps the Ultracite values it does not change', () => {
  assert.deepEqual(oxfmt.sortTailwindcss, ultracite.sortTailwindcss)
  assert.deepEqual(oxfmt.ignorePatterns, ultracite.ignorePatterns)
  assert.equal(oxfmt.semi, false)
})
