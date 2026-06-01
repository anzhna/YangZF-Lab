<template>
  <header class="page-header reveal">
    <p class="eyebrow">{{ eyebrow }}</p>
    <h1>{{ title }}</h1>
    <p v-if="description" class="description">{{ description }}</p>
  </header>
</template>

<script setup>
defineProps({
  eyebrow: {
    type: String,
    default: 'YangZF Lab'
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
.page-header {
  max-width: 780px;
  padding-top: 42px;
}

.eyebrow {
  margin: 0 0 14px;
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: 0.82rem;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  color: var(--color-heading);
  font-size: clamp(2.4rem, 6vw, 5.2rem);
  line-height: 1.02;
}

.description {
  max-width: 680px;
  margin: 22px 0 0;
  color: var(--color-muted);
  font-size: 1.05rem;
  line-height: 1.8;
}
</style>
