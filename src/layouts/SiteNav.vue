<template>
  <header class="site-nav">
    <RouterLink class="brand" to="/" aria-label="YangZF Lab home">
      <span class="brand__mark">Y</span>
      <span class="brand__text">YangZF Lab</span>
    </RouterLink>

    <nav class="desktop-nav" aria-label="Primary navigation">
      <RouterLink
        v-for="link in siteConfig.navLinks"
        :key="link.to"
        :to="link.to"
        class="nav-link"
      >
        {{ link.label }}
      </RouterLink>
    </nav>

  </header>
</template>

<script setup>
import { siteConfig } from '@/config/site'
</script>

<style scoped>
.site-nav {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  padding: 0 clamp(20px, 5vw, 72px);
  border-bottom: 1px solid rgba(148, 163, 184, 0.14);
  background: rgba(7, 11, 20, 0.72);
  backdrop-filter: blur(18px);
}

.brand {
  display: inline-flex;
  gap: 12px;
  align-items: center;
  color: var(--color-heading);
  font-weight: 700;
  text-decoration: none;
}

.brand__mark {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border: 1px solid rgba(94, 234, 212, 0.5);
  border-radius: 8px;
  color: var(--color-accent);
  background: rgba(20, 184, 166, 0.12);
  box-shadow: 0 0 28px rgba(45, 212, 191, 0.18);
  font-family: var(--font-mono);
}

.brand__text {
  letter-spacing: 0;
}

.desktop-nav {
  display: flex;
  gap: 8px;
  align-items: center;
}

.nav-link {
  color: var(--color-subtle);
  text-decoration: none;
  transition:
    color 0.2s ease,
    background 0.2s ease;
}

.nav-link {
  border-radius: 8px;
  padding: 9px 13px;
  font-size: 0.94rem;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--color-heading);
  background: rgba(148, 163, 184, 0.1);
}

@media (max-width: 760px) {
  .site-nav {
    align-items: flex-start;
    flex-direction: column;
    height: auto;
    gap: 12px;
    padding-top: 16px;
    padding-bottom: 16px;
  }
}
</style>
