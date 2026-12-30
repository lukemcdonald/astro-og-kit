import { defineConfig } from 'astro/config'

import ogKit from '@thelukemcdonald/astro-og-kit/integration'

import { og } from './src/og.ts'

export default defineConfig({
  base: '/docs',
  integrations: [ogKit(og)],
  site: 'https://example.com',
})
