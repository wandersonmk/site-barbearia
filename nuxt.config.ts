// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  pages: true,
  components: [{ path: '~/components', pathPrefix: false }],
  srcDir: 'app'
})
