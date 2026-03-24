<template>
  <div class="bg-surface-raised border border-surface-border rounded-2xl overflow-hidden hover:border-gold-muted transition-colors group">

    <!-- Imagem quadrada -->
    <div class="aspect-square overflow-hidden">
      <img
        :src="imagem"
        :alt="nome"
        class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
      />
    </div>

    <!-- Informações -->
    <div class="p-5 flex items-center justify-between">
      <div>
        <h3 class="text-content-primary font-semibold text-lg">{{ nome }}</h3>
        <p class="text-content-muted text-sm mt-0.5">Corte profissional</p>
      </div>
      <div class="text-right">
        <p class="text-gold font-bold text-xl">R$ {{ preco }}</p>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
defineProps<{
  imagem: string
  nome: string
  preco: string
}>()
</script>
