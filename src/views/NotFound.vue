<template>
  <section class="not-found section-shell section-padding">
    <p class="not-found__code">404</p>
    <h1 class="not-found__title">页面不存在</h1>
    <p class="not-found__desc">你访问的页面可能已被删除,或地址有误。</p>
    <div class="not-found__actions">
      <RouterLink to="/blog" class="not-found__link not-found__link--primary">
        返回博客
      </RouterLink>
      <RouterLink to="/" class="not-found__link">
        返回首页
      </RouterLink>
    </div>
  </section>
</template>

<script setup>
document.title = '404 - YangZF Lab'
</script>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding-top: var(--space-20);
  padding-bottom: var(--space-20);
}

.not-found__code {
  margin: 0 0 var(--space-2);
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: 72px;
  font-weight: var(--weight-semibold);
  line-height: 1;
  letter-spacing: -0.04em;
}

.not-found__title {
  margin: 0 0 var(--space-3);
  color: var(--color-heading);
  font-size: var(--text-2xl);
  font-weight: var(--weight-semibold);
  letter-spacing: -0.01em;
}

.not-found__desc {
  margin: 0 0 var(--space-8);
  color: var(--color-secondary);
  font-size: var(--text-base);
  line-height: 1.6;
}

.not-found__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  justify-content: center;
}

.not-found__link {
  display: inline-flex;
  align-items: center;
  padding: 10px 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-heading);
  font-size: var(--text-base);
  font-weight: var(--weight-medium);
  transition:
    border-color var(--transition-base),
    color var(--transition-base),
    background var(--transition-base);
}

.not-found__link:hover {
  border-color: var(--color-border-strong);
}

.not-found__link--primary {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: #fff;
}

.not-found__link--primary:hover {
  background: var(--color-accent-hover, #1d4ed8);
  border-color: var(--color-accent-hover, #1d4ed8);
}

@media (max-width: 520px) {
  .not-found__code {
    font-size: 56px;
  }
}
</style>
