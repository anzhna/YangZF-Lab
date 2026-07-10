<template>
  <header class="site-nav" :class="{ 'site-nav--scrolled': isScrolled }">
    <div class="site-nav__inner">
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

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-label="Toggle navigation"
        @click="menuOpen = !menuOpen"
      >
        <span class="menu-toggle__bar"></span>
        <span class="menu-toggle__bar"></span>
        <span class="menu-toggle__bar"></span>
      </button>
    </div>

    <nav v-if="menuOpen" class="mobile-nav" aria-label="Mobile navigation">
      <RouterLink
        v-for="link in siteConfig.navLinks"
        :key="link.to"
        :to="link.to"
        class="mobile-nav__link"
        @click="menuOpen = false"
      >
        {{ link.label }}
      </RouterLink>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { siteConfig } from '@/config/site'

const menuOpen = ref(false)
const isScrolled = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 8
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.site-nav {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: saturate(180%) blur(8px);
  border-bottom: 1px solid transparent;
  transition:
    background var(--transition-base),
    border-color var(--transition-base),
    box-shadow var(--transition-base);
}

/* 滚动后:轻微模糊增强 + 极浅阴影 + 边框显形 */
.site-nav--scrolled {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: saturate(180%) blur(12px);
  border-bottom-color: var(--color-border);
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.03);
}

.site-nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  width: min(var(--container-max), calc(100% - 40px));
  margin: 0 auto;
}

.brand {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  color: var(--color-heading);
  font-weight: var(--weight-semibold);
  font-size: var(--text-md);
}

.brand__mark {
  display: grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  color: var(--color-accent);
  background: var(--color-accent-soft);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
}

.desktop-nav {
  display: flex;
  gap: 4px;
  align-items: center;
}

.nav-link {
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  color: var(--color-secondary);
  font-size: var(--text-base);
  font-weight: var(--weight-medium);
  transition:
    color var(--transition-fast),
    background var(--transition-fast);
}

.nav-link:hover {
  color: var(--color-heading);
  background: var(--color-surface-muted);
}

.nav-link.router-link-active {
  color: var(--color-heading);
}

.menu-toggle {
  display: none;
  flex-direction: column;
  gap: 4px;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  cursor: pointer;
  align-items: center;
  justify-content: center;
}

.menu-toggle__bar {
  display: block;
  width: 14px;
  height: 1.5px;
  background: var(--color-heading);
}

.mobile-nav {
  display: none;
  flex-direction: column;
  padding: 8px 0;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
}

.mobile-nav__link {
  padding: 12px 20px;
  color: var(--color-secondary);
  font-size: var(--text-base);
  font-weight: var(--weight-medium);
  transition: color var(--transition-fast);
}

.mobile-nav__link:hover,
.mobile-nav__link.router-link-active {
  color: var(--color-heading);
  background: var(--color-surface-muted);
}

@media (max-width: 760px) {
  .desktop-nav {
    display: none;
  }

  .menu-toggle {
    display: inline-flex;
  }

  .mobile-nav {
    display: flex;
  }
}
</style>
