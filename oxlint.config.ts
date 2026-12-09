import { defineConfig } from 'oxlint'
import astro from 'ultracite/oxlint/astro'
import core from 'ultracite/oxlint/core'

export default defineConfig({
  extends: [core, astro],
  ignorePatterns: [...(core.ignorePatterns ?? []), '.netlify/**'],
  rules: {
    // Conflicts with "return on its own line" in AGENTS.md
    'arrow-body-style': 'off',
    'func-style': 'off',
    // Astro bundles <script> as modules and wraps define:vars scripts in a function
    'no-implicit-globals': 'off',
    'no-use-before-define': 'off',
    // Astro components use `interface Props extends ...`
    'typescript/consistent-type-definitions': 'off',
    // Astro components are PascalCase files
    'unicorn/filename-case': 'off',
  },
})
