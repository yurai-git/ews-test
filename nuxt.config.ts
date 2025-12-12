// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/ui',
    '@nuxtjs/i18n',
  ],
  css: ['@/assets/stylesheets/ui.css'],
  i18n: {
    defaultLocale: 'en',
    locales: [
      { code: 'en', file: 'en-us.json' },
      { code: 'ja', file: 'ja-jp.json' },
    ],
    detectBrowserLanguage: {
      useCookie: false,
    },
    strategy: 'prefix'
  },
})
