<template>
  <section class="bg-surface-raised py-24">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">

      <!-- Cabeçalho -->
      <div class="text-center mb-16">
        <p class="text-gold text-sm font-semibold tracking-widest uppercase mb-4">
          Fale conosco
        </p>
        <h2 class="text-4xl lg:text-5xl font-bold text-content-primary leading-tight">
          Onde nos <span class="text-gold">encontrar</span>
        </h2>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

        <!-- Lado esquerdo — Informações -->
        <div class="flex flex-col gap-8">

          <!-- Nome / marca -->
          <div>
            <h3 class="text-2xl font-bold text-content-primary mb-1">Barbearia Clássica</h3>
            <p class="text-content-muted text-sm tracking-widest uppercase">Desde 2009</p>
          </div>

          <div class="flex flex-col gap-6">

            <!-- Endereço -->
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0 w-10 h-10 rounded-full bg-surface-overlay border border-surface-border flex items-center justify-center">
                <svg class="w-5 h-5 text-gold" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>
                </svg>
              </div>
              <div>
                <p class="text-content-secondary font-medium mb-0.5">Endereço</p>
                <p class="text-content-muted leading-relaxed">
                  Rua das Palmeiras, 142 — Centro<br />
                  São Paulo, SP — 01310-000
                </p>
              </div>
            </div>

            <!-- Telefone -->
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0 w-10 h-10 rounded-full bg-surface-overlay border border-surface-border flex items-center justify-center">
                <svg class="w-5 h-5 text-gold" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <div>
                <p class="text-content-secondary font-medium mb-0.5">Telefone / WhatsApp</p>
                <a href="tel:+5511999999999" class="text-content-muted hover:text-gold transition-colors">
                  (11) 99999-9999
                </a>
              </div>
            </div>

            <!-- E-mail -->
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0 w-10 h-10 rounded-full bg-surface-overlay border border-surface-border flex items-center justify-center">
                <svg class="w-5 h-5 text-gold" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 8l-9 6-9-6M3 6h18a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z"/>
                </svg>
              </div>
              <div>
                <p class="text-content-secondary font-medium mb-0.5">E-mail</p>
                <a href="mailto:contato@barbearia.com.br" class="text-content-muted hover:text-gold transition-colors">
                  contato@barbearia.com.br
                </a>
              </div>
            </div>

            <!-- Horários -->
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0 w-10 h-10 rounded-full bg-surface-overlay border border-surface-border flex items-center justify-center">
                <svg class="w-5 h-5 text-gold" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" stroke-linecap="round" stroke-linejoin="round"/>
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 7v5l3 3"/>
                </svg>
              </div>
              <div>
                <p class="text-content-secondary font-medium mb-1">Horário de funcionamento</p>
                <div class="flex flex-col gap-0.5 text-content-muted text-sm">
                  <p><span class="text-content-secondary">Seg – Sex</span>&nbsp;&nbsp;09:00 – 20:00</p>
                  <p><span class="text-content-secondary">Sábado</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;09:00 – 18:00</p>
                  <p><span class="text-content-muted">Domingo</span>&nbsp;&nbsp;&nbsp;&nbsp;Fechado</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        <!-- Lado direito — Mapa -->
        <div class="relative rounded-2xl overflow-hidden border border-surface-border h-[420px] lg:h-full min-h-[420px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1606!2d-46.6547!3d-23.5629!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzQ2LjQiUyA0NsKwMzknMTYuOSJX!5e0!3m2!1spt-BR!2sbr!4v1700000000000"
            width="100%"
            height="100%"
            style="border:0; filter: grayscale(100%) invert(90%) contrast(90%);"
            allowfullscreen
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title="Localização da Barbearia"
          />
          <!-- Moldura decorativa -->
          <div class="absolute inset-0 rounded-2xl ring-1 ring-gold-muted pointer-events-none" />
        </div>

      </div>
    </div>
  </section>
</template>
