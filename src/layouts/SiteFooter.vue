<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <div class="site-footer__brand">
        <strong>{{ footerConfig.brand }}</strong>
      </div>

      <nav class="site-footer__links" aria-label="Footer links">
        <a
          v-for="link in footerConfig.links"
          :key="link.label"
          :href="link.url"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noreferrer' : undefined"
        >{{ link.label }}</a>
      </nav>
    </div>
    <div class="site-footer__bottom">
      <span>© {{ footerConfig.copyright.year }} {{ footerConfig.copyright.text }}</span>
    </div>
  </footer>
</template>

<script setup>
import { footerConfig } from '@/config/footer'
</script>

<style scoped>
.site-footer {
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
}

/* 宽度与主内容对齐:品牌靠左、链接靠右(space-between) */
.site-footer__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  width: min(var(--container-max), calc(100% - 40px));
  margin: 0 auto;
  padding: var(--space-3) 0 var(--space-2);
}

.site-footer__brand strong {
  color: var(--color-heading);
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
}

.site-footer__links {
  display: flex;
  gap: 16px;
  align-items: center;
}

.site-footer__links a {
  color: var(--color-secondary);
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  transition: color var(--transition-fast);
}

.site-footer__links a:hover {
  color: var(--color-accent);
}

.site-footer__bottom {
  width: min(var(--container-max), calc(100% - 40px));
  margin: 0 auto;
  padding: 0 0 var(--space-3);
  color: var(--color-muted);
  font-size: var(--text-xs);
}

@media (max-width: 560px) {
  .site-footer__inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>
