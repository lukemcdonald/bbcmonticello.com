import shared from '@thelukemcdonald/config/oxlint'
import { defineConfig } from 'oxlint'
import astro from 'ultracite/oxlint/astro'
import core from 'ultracite/oxlint/core'

export default defineConfig({
  extends: [core, astro, shared],
  ignorePatterns: [...(core.ignorePatterns ?? []), '.netlify/**'],
  rules: {
    // Conflicts with "return on its own line" in AGENTS.md
    'arrow-body-style': 'off',
    // Astro bundles <script> as modules and wraps define:vars scripts in a function
    'no-implicit-globals': 'off',
    // Astro components use `interface Props extends ...`
    'typescript/consistent-type-definitions': 'off',
  },
})
