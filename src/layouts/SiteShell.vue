<template>
  <div class="site-shell">
    <div class="site-bg" aria-hidden="true"></div>
    <SiteNav />
    <main>
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    <SiteFooter />
  </div>
</template>

<script setup>
import SiteFooter from '@/layouts/SiteFooter.vue'
import SiteNav from '@/layouts/SiteNav.vue'
</script>

<style scoped>
.site-shell {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  color: var(--color-text);
  background: var(--color-bg);
}

.site-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  background:
    radial-gradient(circle at 15% 16%, rgba(45, 212, 191, 0.2), transparent 24%),
    radial-gradient(circle at 84% 12%, rgba(125, 211, 252, 0.16), transparent 26%),
    linear-gradient(180deg, #07111f 0%, #070b14 42%, #05070d 100%);
}

.site-bg::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 163, 184, 0.08) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.72), transparent 82%);
}

.site-bg::after {
  content: '';
  position: absolute;
  inset: -20%;
  background: conic-gradient(
    from 160deg,
    transparent,
    rgba(94, 234, 212, 0.1),
    transparent,
    rgba(59, 130, 246, 0.08),
    transparent
  );
  animation: slow-spin 28s linear infinite;
}

main {
  position: relative;
  z-index: 1;
  flex: 1;
  width: 100%;
}

.page-enter-active,
.page-leave-active {
  transition:
    opacity 0.22s ease,
    transform 0.22s ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

@keyframes slow-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-bg::after {
    animation: none;
  }
}
</style>
