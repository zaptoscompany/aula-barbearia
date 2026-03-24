// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  postcss: {
    plugins: {
      tailwindcss: { config: './tailwind.config.js' },
      autoprefixer: {},
    },
  },
})