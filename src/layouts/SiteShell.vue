<template>
  <div class="site-shell">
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
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-bg);
}

main {
  flex: 1;
  width: 100%;
}

/* 路由切换:克制过渡 */
.page-enter-active,
.page-leave-active {
  transition:
    opacity var(--transition-fast) ease,
    transform var(--transition-fast) ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  transform: translateY(4px);
}
</style>
