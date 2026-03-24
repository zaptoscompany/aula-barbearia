<template>
  <section class="bg-surface-black py-24">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">

      <!-- Cabeçalho -->
      <div class="text-center mb-14">
        <p class="text-gold text-sm font-semibold tracking-widest uppercase mb-4">
          O que oferecemos
        </p>
        <h2 class="text-4xl lg:text-5xl font-bold text-content-primary leading-tight">
          Nossos <span class="text-gold">serviços</span>
        </h2>
        <p class="text-content-secondary text-lg mt-4 max-w-xl mx-auto">
          Cada corte é executado com precisão, técnica e os melhores produtos do mercado.
        </p>
      </div>

      <!-- Grid de cortes -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <CardCorte
          v-for="corte in cortes"
          :key="corte.nome"
          :imagem="corte.imagem"
          :nome="corte.nome"
          :preco="corte.preco"
        />
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import CardCorte from '~/components/CardCorte.vue'

const cortes = [
  {
    imagem: '/images/corte-modelo-1-1365x2048-otimizada.webp',
    nome: 'Degradê Moderno',
    preco: '55,00',
  },
  {
    imagem: '/images/corte-modelo-2-1365x2048-otimizada.webp',
    nome: 'Slick Back Clássico',
    preco: '65,00',
  },
  {
    imagem: '/images/corte-modelo-3-1365x2048-otimizada.webp',
    nome: 'Undercut Pompadour',
    preco: '70,00',
  },
]
</script>
