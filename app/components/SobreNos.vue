<template>
  <section class="bg-surface-base py-24">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        <!-- Lado esquerdo — Texto -->
        <div class="flex flex-col justify-center">
          <p class="text-gold text-sm font-semibold tracking-widest uppercase mb-4">
            Quem somos
          </p>

          <h2 class="text-4xl lg:text-5xl font-bold text-content-primary leading-tight mb-6">
            Mais do que um corte,<br />
            <span class="text-gold">uma experiência.</span>
          </h2>

          <p class="text-content-secondary text-lg leading-relaxed mb-6">
            Nascemos da paixão pela barbearia clássica e evoluímos para oferecer o melhor
            dos dois mundos: a tradição dos mestres barbeiros aliada às técnicas modernas
            de estilo e cuidado pessoal.
          </p>

          <p class="text-content-secondary text-lg leading-relaxed mb-10">
            Nossa barbearia é um espaço onde cada detalhe importa — desde o ambiente
            aconchegante até os produtos premium que utilizamos. Aqui, você não é apenas
            um cliente, é parte da nossa história.
          </p>

          <div class="grid grid-cols-2 gap-6 pt-8 border-t border-surface-border">
            <div>
              <p class="text-3xl font-bold text-gold mb-1">15+</p>
              <p class="text-content-muted text-sm tracking-wide uppercase">Anos de tradição</p>
            </div>
            <div>
              <p class="text-3xl font-bold text-gold mb-1">8</p>
              <p class="text-content-muted text-sm tracking-wide uppercase">Profissionais especializados</p>
            </div>
            <div>
              <p class="text-3xl font-bold text-gold mb-1">+5k</p>
              <p class="text-content-muted text-sm tracking-wide uppercase">Clientes satisfeitos</p>
            </div>
            <div>
              <p class="text-3xl font-bold text-gold mb-1">4.9★</p>
              <p class="text-content-muted text-sm tracking-wide uppercase">Avaliação média</p>
            </div>
          </div>
        </div>

        <!-- Lado direito — Imagem -->
        <div class="relative">
          <img
            src="/images/frente.webp"
            alt="Fachada da Barbearia"
            class="w-full rounded-2xl object-cover border border-surface-border"
          />

          <!-- Moldura decorativa dourada -->
          <div class="absolute inset-0 rounded-2xl ring-1 ring-gold-muted pointer-events-none" />

          <!-- Detalhe decorativo -->
          <div class="absolute -bottom-4 -left-4 w-32 h-32 bg-gold opacity-10 rounded-full blur-2xl pointer-events-none" />
        </div>

      </div>
    </div>
  </section>
</template>
