<template>
  <div class="chat-input">
    <textarea
      ref="textareaRef"
      v-model="text"
      class="chat-input__textarea"
      :placeholder="placeholder"
      :disabled="disabled"
      rows="1"
      @keydown="handleKeydown"
      @input="autoResize"
    ></textarea>

    <button
      class="chat-input__btn"
      type="button"
      :class="{ 'chat-input__btn--streaming': isStreaming }"
      :disabled="!canSend && !isStreaming"
      :title="isStreaming ? '停止生成' : '发送'"
      @click="handleButtonClick"
    >
      <!-- 流式中:显示停止图标 -->
      <svg
        v-if="isStreaming"
        class="chat-input__icon"
        viewBox="0 0 16 16"
        fill="currentColor"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="10" height="10" rx="2" />
      </svg>

      <!-- 空闲:显示发送图标 -->
      <svg
        v-else
        class="chat-input__icon"
        viewBox="0 0 16 16"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d="M2.5 8.5l11-6-6 11-1-4-4-1z"
          stroke="currentColor"
          stroke-width="1.2"
          stroke-linejoin="round"
          fill="currentColor"
        />
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'

const props = defineProps({
  // 是否正在流式输出(用于切换按钮为停止)
  isStreaming: {
    type: Boolean,
    default: false
  },
  // 是否禁用输入框(发送中)
  disabled: {
    type: Boolean,
    default: false
  },
  placeholder: {
    type: String,
    default: '问我任何关于杨之斐的问题…'
  }
})

const emit = defineEmits(['send', 'stop'])

const text = ref('')
const textareaRef = ref(null)

const canSend = computed(() => text.value.trim().length > 0 && !props.disabled)

// Enter 发送,Shift+Enter 换行
const handleKeydown = (e) => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault()
    handleSend()
  }
}

const handleSend = () => {
  if (!canSend.value || props.isStreaming) return
  const content = text.value.trim()
  if (!content) return
  emit('send', content)
  text.value = ''
  nextTick(() => autoResize())
}

const handleButtonClick = () => {
  if (props.isStreaming) {
    emit('stop')
    return
  }
  handleSend()
}

// textarea 自适应高度
const autoResize = () => {
  const el = textareaRef.value
  if (!el) return
  el.style.height = 'auto'
  el.style.height = Math.min(el.scrollHeight, 120) + 'px'
}
</script>

<style scoped>
.chat-input {
  display: flex;
  align-items: flex-end;
  gap: var(--space-2);
  padding: var(--space-2);
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
  border-radius: 0 0 var(--radius-lg) var(--radius-lg);
}

.chat-input__textarea {
  flex: 1;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 8px 12px;
  font-family: var(--font-sans);
  font-size: var(--text-base);
  line-height: 1.5;
  resize: none;
  outline: none;
  background: var(--color-surface-muted);
  color: var(--color-text);
  max-height: 120px;
  transition: border-color var(--transition-fast);
}

.chat-input__textarea:focus {
  border-color: var(--color-accent);
  background: var(--color-surface);
  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.1);
}

.chat-input__textarea:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.chat-input__textarea::placeholder {
  color: var(--color-muted);
}

.chat-input__btn {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: var(--radius-md);
  background: var(--color-accent);
  color: #ffffff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background var(--transition-fast);
}

.chat-input__btn:hover:not(:disabled) {
  background: var(--color-accent-hover);
}

.chat-input__btn:disabled {
  background: var(--color-muted);
  cursor: not-allowed;
}

.chat-input__btn--streaming {
  background: #ef4444;
}

.chat-input__btn--streaming:hover {
  background: #dc2626;
}

.chat-input__icon {
  width: 16px;
  height: 16px;
}
</style>
