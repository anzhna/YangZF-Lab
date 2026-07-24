<template>
  <div class="welcome-panel">
    <div class="welcome-panel__avatar" aria-hidden="true">杨</div>
    <div class="welcome-panel__text">
      <h3 class="welcome-panel__title">你好,我是杨之斐。</h3>
      <p class="welcome-panel__subtitle">可以问我任何关于项目、技术栈、实习经历的问题。</p>
    </div>
  </div>
</template>

<script setup>
// 快捷问题按钮已上移到 SuggestionChips 组件,常驻在输入框上方
</script>

<style scoped>
.welcome-panel {
  padding: var(--space-8) var(--space-5);
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
  text-align: center;
}

.welcome-panel__avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-xl);
  font-weight: var(--weight-semibold);
  flex-shrink: 0;
}

.welcome-panel__text {
  max-width: 320px;
}

.welcome-panel__title {
  margin: 0;
  font-size: var(--text-md);
  font-weight: var(--weight-semibold);
  color: var(--color-heading);
  line-height: 1.4;
}

.welcome-panel__subtitle {
  margin: var(--space-2) 0 0;
  font-size: var(--text-sm);
  color: var(--color-secondary);
  line-height: 1.6;
}
</style>
