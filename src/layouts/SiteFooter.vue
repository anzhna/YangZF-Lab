<template>
  <footer class="site-footer">
    <div>
      <strong>{{ siteConfig.name }}</strong>
      <span>Build systems. Ship demos. Keep learning.</span>
    </div>
    <nav aria-label="Footer links">
      <a :href="siteConfig.github" target="_blank" rel="noreferrer">GitHub</a>
      <a :href="`mailto:${siteConfig.email}`">{{ siteConfig.email }}</a>
      <span>Copyright © {{ year }} {{ siteConfig.owner }}</span>
    </nav>
  </footer>
</template>

<script setup>
import { siteConfig } from '@/config/site'

const year = new Date().getFullYear()
</script>

<style scoped>
.site-footer {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 24px;
  align-items: center;
  justify-content: space-between;
  padding: 34px clamp(20px, 5vw, 72px);
  border-top: 1px solid rgba(148, 163, 184, 0.14);
  color: var(--color-subtle);
  background: rgba(5, 7, 13, 0.54);
}

.site-footer div,
.site-footer nav {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
}

strong {
  color: var(--color-heading);
}

a {
  color: var(--color-subtle);
  text-decoration: none;
}

a:hover {
  color: var(--color-accent);
}

@media (max-width: 780px) {
  .site-footer {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
