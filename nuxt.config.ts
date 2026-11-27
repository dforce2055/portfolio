// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: { enabled: true },

  modules: ['@nuxt/ui', '@nuxtjs/i18n'],

  css: [
    // Poppins is self-hosted (no request to a font CDN at build or run time)
    '@fontsource/poppins/400.css',
    '@fontsource/poppins/500.css',
    '@fontsource/poppins/600.css',
    '@fontsource/poppins/700.css',
    '~/assets/css/main.css',
  ],

  fonts: {
    families: [{ name: 'Poppins', provider: 'none' }],
  },

  // Dark is the default, same as nexusdigital.ar
  colorMode: {
    preference: 'dark',
    fallback: 'dark',
  },

  // Icons come from the locally installed Lucide collection (no icon API calls)
  icon: {
    serverBundle: { collections: ['lucide'] },
    clientBundle: {
      scan: true,
      // Icons referenced from app/data/content.ts (not found by the scan)
      icons: ['lucide:bot', 'lucide:chart-line', 'lucide:shopping-cart', 'lucide:code-xml'],
    },
  },

  i18n: {
    // EN at "/", ES under "/es"
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    detectBrowserLanguage: false,
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'es', language: 'es-AR', name: 'Español', file: 'es.json' },
    ],
  },

  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/images/favicon-32x32.png' },
        { rel: 'apple-touch-icon', href: '/images/apple-touch-icon.png' },
      ],
    },
  },

  // Static site for Firebase Hosting (output in .output/public)
  nitro: {
    prerender: {
      routes: ['/', '/es'],
    },
  },
})
