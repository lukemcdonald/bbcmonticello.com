import { defineConfig } from 'oxfmt'
import ultracite from 'ultracite/oxfmt'

export default defineConfig({
  ...ultracite,
  ignorePatterns: [...ultracite.ignorePatterns, '.netlify/**', 'public/_redirects'],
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
  sortTailwindcss: {
    ...ultracite.sortTailwindcss,
    stylesheet: './src/styles/global.css',
  },
})
