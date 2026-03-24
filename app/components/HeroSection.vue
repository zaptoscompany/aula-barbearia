<template>
  <section class="relative min-h-screen bg-surface-black overflow-x-hidden">

    <!-- Gradiente de fundo -->
    <div class="absolute inset-0 bg-gradient-to-br from-surface-black via-brown-dark to-surface-base opacity-90" />
    <div class="absolute inset-0 bg-gradient-to-r from-surface-black via-transparent to-transparent" />

    <!-- Detalhe decorativo dourado -->
    <div class="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-gold to-transparent opacity-60" />

    <!-- Conteúdo -->
    <div class="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 min-h-screen flex items-center">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 w-full py-16 lg:py-24">

        <!-- Lado esquerdo — Texto -->
        <div class="flex flex-col justify-center">
          <p class="text-gold text-sm font-semibold tracking-widest uppercase mb-4">
            Desde 2010 · Tradição e Estilo
          </p>

          <h1 class="text-5xl lg:text-6xl font-bold text-content-primary leading-tight mb-6">
            A arte do<br />
            <span class="text-gold">corte perfeito</span><br />
            está aqui.
          </h1>

          <p class="text-content-secondary text-lg leading-relaxed mb-10 max-w-md">
            Profissionais especializados, produtos premium e um ambiente feito para
            você se sentir bem. Agende agora e experimente a diferença.
          </p>

          <div class="flex flex-col sm:flex-row gap-4">
            <AppButton variant="primary">Agendar Horário</AppButton>
            <AppButton variant="outline">Ver Serviços</AppButton>
          </div>

          <!-- Estatísticas -->
          <div class="flex gap-10 mt-14 pt-10 border-t border-surface-border">
            <div>
              <p class="text-2xl font-bold text-gold">+5k</p>
              <p class="text-content-muted text-xs mt-1 tracking-wide uppercase">Clientes</p>
            </div>
            <div>
              <p class="text-2xl font-bold text-gold">15+</p>
              <p class="text-content-muted text-xs mt-1 tracking-wide uppercase">Anos de experiência</p>
            </div>
            <div>
              <p class="text-2xl font-bold text-gold">4.9</p>
              <p class="text-content-muted text-xs mt-1 tracking-wide uppercase">Avaliação</p>
            </div>
          </div>
        </div>

        <!-- Lado direito — Imagem -->
        <div class="flex items-center justify-center">
          <div class="relative w-full aspect-square rounded-2xl overflow-hidden border border-surface-border">

            <img
              src="/images/barbeiro.webp"
              alt="Barbeiro realizando corte profissional"
              class="absolute inset-0 w-full h-full object-cover"
            />

            <!-- Moldura decorativa dourada -->
            <div class="absolute inset-0 rounded-2xl ring-1 ring-gold-muted" />

            <!-- Canto decorativo -->
            <div class="absolute -bottom-2 -right-2 w-24 h-24 bg-gold opacity-10 rounded-full blur-2xl" />
          </div>
        </div>

      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
import AppButton from '~/components/AppButton.vue'
</script>
