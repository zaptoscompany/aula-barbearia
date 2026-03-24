/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/components/**/*.{js,vue,ts}",
    "./app/layouts/**/*.vue",
    "./app/pages/**/*.vue",
    "./app/plugins/**/*.{js,ts}",
    "./app/app.vue",
    "./app/error.vue",
  ],
  theme: {
    extend: {
      colors: {
        // ─── Superfícies (fundos) ───────────────────────────────────────────
        // Uso: bg-surface-*, backgrounds de página, cards, modais
        surface: {
          black:   '#080808', // fundo mais profundo (body)
          base:    '#111111', // fundo principal da página
          raised:  '#1A1A1A', // cards, seções elevadas
          overlay: '#242424', // hover, dropdowns, tooltips
          border:  '#2E2E2E', // linhas divisórias sutis
        },

        // ─── Conteúdo (textos e ícones) ────────────────────────────────────
        // Uso: text-content-*
        content: {
          primary:   '#FAF7F2', // textos principais (branco quente)
          secondary: '#C8B8A2', // textos secundários, subtítulos
          muted:     '#7A6A58', // textos desabilitados, placeholders
          inverted:  '#111111', // texto sobre fundos claros (ex: botão dourado)
        },

        // ─── Dourado — cor de destaque / brand ─────────────────────────────
        // Uso: text-gold-*, bg-gold-*, border-gold-*
        gold: {
          light:   '#F5CC4A', // hover, highlights brilhantes
          DEFAULT: '#D4A017', // cor principal de destaque
          dark:    '#A67C00', // pressed, sombras douradas
          muted:   '#6B520A', // detalhes sutis em fundo escuro
        },

        // ─── Marrom — cor de apoio / warmth ────────────────────────────────
        // Uso: bg-brown-*, border-brown-*
        brown: {
          light:   '#C4865A', // destaques quentes, badges
          DEFAULT: '#7A3B10', // cor principal do marrom
          dark:    '#3D1F0D', // marrom profundo para backgrounds
          muted:   '#5C2E0E', // bordas e separadores marrons
        },

        // ─── Creme — neutros claros ────────────────────────────────────────
        // Uso: bg-cream-*, text-cream-* (seções com fundo claro)
        cream: {
          DEFAULT: '#FAF7F2', // branco quente (mesmo que content.primary)
          soft:    '#F0E6D6', // fundo de seções claras
          muted:   '#D4C5B0', // bordas e divisores em fundo claro
        },
      },
    },
  },
  plugins: [],
}
