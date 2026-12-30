import type { OxfmtConfig } from 'oxfmt'
import type ultracite from 'ultracite/oxfmt'

// Always set by Ultracite. Typed exactly, so repos can spread them.
type Spreadable = 'ignorePatterns' | 'sortTailwindcss'

declare const config: Omit<OxfmtConfig, Spreadable> & Pick<typeof ultracite, Spreadable>

export default config
