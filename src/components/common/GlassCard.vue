<template>
  <article class="glass-card">
    <slot />
  </article>
</template>

<style scoped>
.glass-card {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 8px;
  background:
    linear-gradient(145deg, rgba(15, 23, 42, 0.74), rgba(15, 23, 42, 0.42)),
    rgba(15, 23, 42, 0.56);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.34);
  backdrop-filter: blur(18px);
}

.glass-card::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(120deg, rgba(94, 234, 212, 0.14), transparent 36%);
  opacity: 0.72;
}

.glass-card > :deep(*) {
  position: relative;
}
</style>
