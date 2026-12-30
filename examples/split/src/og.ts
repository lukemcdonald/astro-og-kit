import { defineOg } from '@thelukemcdonald/astro-og-kit'

export const og = defineOg({
  font: { family: 'Inter', files: ['src/assets/Inter-SemiBold.ttf'], weight: 600 },
  colors: { accent: '#c6c6bd', background: '#122023', foreground: '#f4f3ec', muted: '#c6c6bd' },
  logo: { src: 'public/logo.svg', width: 72 },
  footer: 'example.com',
})
