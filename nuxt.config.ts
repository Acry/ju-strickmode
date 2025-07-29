export default defineNuxtConfig({
    compatibilityDate: '2025-07-28',
    modules: [

        '@nuxtjs/google-fonts',
        '@nuxt/image',
        '@nuxtjs/tailwindcss',
        '@pinia/nuxt',
        'nuxt-swiper'
    ],
    googleFonts: {
  families: {
    Lato: [400, 700, 900],
    Merriweather: [400],
    'Dancing Script': [400, 700]
  }
}
})