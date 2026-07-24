<template>
  <div class="suggestion-chips">
    <button
      v-for="q in questions"
      :key="q"
      type="button"
      class="suggestion-chips__chip"
      :disabled="disabled"
      @click="$emit('pick', q)"
    >
      {{ q }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  // 流式输出时禁用点击
  disabled: {
    type: Boolean,
    default: false
  }
})

defineEmits(['pick'])

// 常驻推荐问题(聊天过程中也保留)
const questions = [
  '介绍一下你的项目',
  '介绍实习经历',
  '介绍技术栈'
]
</script>

<style scoped>
.suggestion-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 8px var(--space-2);
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
  flex-shrink: 0;
}

.suggestion-chips__chip {
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-secondary);
  padding: 4px 10px;
  border-radius: 999px; /* 圆角胶囊 */
  font-size: var(--text-xs);
  font-family: var(--font-sans);
  line-height: 1.4;
  cursor: pointer;
  white-space: nowrap;
  transition:
    border-color var(--transition-fast),
    background var(--transition-fast),
    color var(--transition-fast),
    transform var(--transition-fast);
}

.suggestion-chips__chip:hover:not(:disabled) {
  border-color: var(--color-accent);
  background: var(--color-accent-soft);
  color: var(--color-accent);
  transform: translateY(-1px);
}

.suggestion-chips__chip:active:not(:disabled) {
  transform: translateY(0);
}

.suggestion-chips__chip:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
