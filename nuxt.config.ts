import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
    compatibilityDate: '2025-07-28',
    modules: [
        [
            '@nuxtjs/google-fonts',
            {
                families: {
                    Lato: [400, 700, 900],
                    Merriweather: [400],
                    'Dancing Script': [400, 700]
                }
            }
        ],
        '@nuxt/image',
        '@nuxtjs/tailwindcss',
        '@pinia/nuxt',
        'nuxt-swiper'
    ],
    srcDir: 'app/'
})