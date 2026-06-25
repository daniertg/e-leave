// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // SPA mode: this is an internal app that calls the CMS Core API from the
  // browser; no need for SSR.
  ssr: false,
  devtools: { enabled: false },
  compatibilityDate: '2024-11-01',
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      // Base URL of the CMS Core API. Override with NUXT_PUBLIC_API_BASE.
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3000/api',
    },
  },
  devServer: { port: 3001 },
  app: {
    head: {
      title: 'Izin Cuti — Self Service',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    },
  },
});
