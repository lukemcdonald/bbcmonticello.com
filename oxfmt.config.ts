import shared from '@thelukemcdonald/config/oxfmt'
import { defineConfig } from 'oxfmt'

export default defineConfig({
  ...shared,
  ignorePatterns: [...shared.ignorePatterns, '.netlify/**', 'public/_redirects'],
  sortTailwindcss: {
    ...shared.sortTailwindcss,
    stylesheet: './src/styles/global.css',
  },
})
