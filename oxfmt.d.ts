import type { OxfmtConfig } from 'oxfmt'
import type ultracite from 'ultracite/oxfmt'

type Ultracite = typeof ultracite

// Keeps these two required, so repos can spread them without a type error.
declare const config: OxfmtConfig & Pick<Ultracite, 'ignorePatterns' | 'sortTailwindcss'>

export default config
