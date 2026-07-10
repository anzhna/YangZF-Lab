<template>
  <header class="page-header reveal">
    <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
    <h1 class="title">{{ title }}</h1>
    <p v-if="description" class="description">{{ description }}</p>
  </header>
</template>

<script setup>
defineProps({
  eyebrow: {
    type: String,
    default: ''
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
  max-width: var(--reading-max);
  padding-top: var(--space-12);
  padding-bottom: var(--space-6);
}

.eyebrow {
  margin: 0 0 var(--space-3);
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.title {
  margin: 0;
  color: var(--color-heading);
  font-size: var(--text-3xl);
  font-weight: var(--weight-semibold);
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.description {
  max-width: var(--reading-max);
  margin: var(--space-4) 0 0;
  color: var(--color-secondary);
  font-size: var(--text-md);
  line-height: 1.7;
}

@media (max-width: 760px) {
  .page-header {
    padding-top: var(--space-10);
  }

  .title {
    font-size: var(--text-2xl);
  }
}
</style>
