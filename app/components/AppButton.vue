<template>
  <button :class="classes" v-bind="$attrs">
    <slot />
  </button>
</template>

<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'outline'
}

const { variant = 'primary' } = defineProps<Props>()

const classes = computed(() => {
  const base = 'font-semibold py-3 px-8 rounded transition-colors text-sm tracking-wide'

  const variants = {
    primary: 'bg-gold hover:bg-gold-light text-content-inverted',
    outline: 'border border-surface-border hover:border-gold text-content-secondary hover:text-gold',
  }

  return `${base} ${variants[variant]}`
})
</script>
