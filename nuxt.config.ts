// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['@/assets/style/main.scss'],

  router: {
    options: {
      scrollBehaviorType: 'smooth'
    }
  },

  modules: [
    '@nuxt/image',
    '@nuxtjs/google-fonts'
  ],
  
  googleFonts: {
    families: {
      'Exo 2': [400, 500, 600, 700],
    },
    display: 'swap',
  },

})