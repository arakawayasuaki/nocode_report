export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  css: ['~/assets/main.scss'],
  build: {
    transpile: ['chart.js']
  },

  modules: ['@nuxt/ui'],
  typescript: {
    tsConfig: {
      include: ['../app.config.ts']
    }
  }
})