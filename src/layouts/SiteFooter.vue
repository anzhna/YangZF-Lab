<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <div class="site-footer__brand">
        <strong>{{ siteConfig.owner }} Lab</strong>
        <span>构建系统,交付作品,持续学习。</span>
      </div>

      <nav class="site-footer__links" aria-label="Footer links">
        <a :href="siteConfig.github" target="_blank" rel="noreferrer">GitHub</a>
        <a :href="`mailto:${siteConfig.email}`">邮箱</a>
      </nav>
    </div>
    <div class="site-footer__bottom">
      <span>© {{ year }} {{ siteConfig.owner }}. 保留所有权利。</span>
    </div>
  </footer>
</template>

<script setup>
import { siteConfig } from '@/config/site'

const year = new Date().getFullYear()
</script>

<style scoped>
.site-footer {
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
}

.site-footer__inner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  width: min(var(--container-max), calc(100% - 40px));
  margin: 0 auto;
  padding: var(--space-12) 0 var(--space-6);
}

.site-footer__brand {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.site-footer__brand strong {
  color: var(--color-heading);
  font-size: var(--text-md);
  font-weight: var(--weight-semibold);
}

.site-footer__brand span {
  color: var(--color-muted);
  font-size: var(--text-sm);
}

.site-footer__links {
  display: flex;
  gap: 20px;
  align-items: center;
}

.site-footer__links a {
  color: var(--color-secondary);
  font-size: var(--text-base);
  font-weight: var(--weight-medium);
}

.site-footer__links a:hover {
  color: var(--color-accent);
}

.site-footer__bottom {
  width: min(var(--container-max), calc(100% - 40px));
  margin: 0 auto;
  padding: var(--space-5) 0 var(--space-8);
  border-top: 1px solid var(--color-border);
  color: var(--color-muted);
  font-size: var(--text-sm);
}

@media (max-width: 560px) {
  .site-footer__inner {
    flex-direction: column;
    gap: 20px;
  }
}
</style>
