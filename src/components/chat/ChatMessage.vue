<template>
  <div class="chat-msg" :class="`chat-msg--${message.role}`">
    <!-- 用户消息:右侧气泡 -->
    <div v-if="message.role === 'user'" class="chat-msg__bubble chat-msg__bubble--user">
      <p class="chat-msg__text">{{ message.content }}</p>
    </div>

    <!-- AI 消息:左侧气泡 + markdown 渲染 -->
    <div v-else class="chat-msg__bubble chat-msg__bubble--ai">
      <!-- 头像 -->
      <div class="chat-msg__avatar" aria-hidden="true">杨</div>

      <div class="chat-msg__content">
        <!-- Loading 状态(还没收到 token) -->
        <div v-if="isLoading" class="chat-msg__loading">
          <span class="chat-msg__loading-dot"></span>
          <span class="chat-msg__loading-dot"></span>
          <span class="chat-msg__loading-dot"></span>
          <span class="chat-msg__loading-hint">正在思考…</span>
        </div>

        <!-- 错误状态 -->
        <div v-else-if="message.error" class="chat-msg__error">
          {{ message.content }}
        </div>

        <!-- 正常内容:markdown 渲染 -->
        <div
          v-else
          class="chat-msg__markdown post-content"
          v-html="renderedHtml"
        ></div>

        <!-- 意图标签(调试用,可后续隐藏) -->
        <div v-if="message.intent && !isLoading" class="chat-msg__intent">
          <span class="chat-msg__intent-tag">{{ message.intent }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { renderMarkdown } from '@/utils/markdown'

const props = defineProps({
  message: {
    type: Object,
    required: true
  },
  // 当前聊天状态,用于判断是否显示 loading
  status: {
    type: String,
    default: 'idle'
  }
})

// 渲染 markdown 为 HTML
const renderedHtml = computed(() => renderMarkdown(props.message.content))

// 是否显示 loading(本条 AI 消息还没收到任何 token 且当前正在流式)
const isLoading = computed(
  () =>
    props.message.role === 'assistant' &&
    !props.message.content &&
    props.status !== 'idle' &&
    props.status !== 'error'
)
</script>

<style scoped>
.chat-msg {
  display: flex;
  margin-bottom: var(--space-4);
  width: 100%;
}

.chat-msg--user {
  justify-content: flex-end;
}

.chat-msg--assistant {
  justify-content: flex-start;
}

/* —— 用户气泡 —— */
.chat-msg__bubble--user {
  max-width: 85%;
  background: var(--color-accent);
  color: #ffffff;
  padding: 10px 14px;
  border-radius: var(--radius-lg);
  border-bottom-right-radius: var(--radius-sm);
}

.chat-msg__bubble--user .chat-msg__text {
  margin: 0;
  font-size: var(--text-base);
  line-height: 1.55;
  white-space: pre-wrap;
  word-break: break-word;
}

/* —— AI 气泡 —— */
.chat-msg__bubble--ai {
  display: flex;
  gap: var(--space-3);
  max-width: 92%;
  align-items: flex-start;
}

.chat-msg__avatar {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: var(--weight-semibold);
  margin-top: 2px;
}

.chat-msg__content {
  flex: 1;
  min-width: 0;
  background: var(--color-surface-muted);
  padding: 10px 14px;
  border-radius: var(--radius-lg);
  border-bottom-left-radius: var(--radius-sm);
}

/* —— markdown 内容样式 —— */
/* 复用全局 .post-content,但收紧 chat 场景的字号/间距 */
.chat-msg__markdown {
  font-size: var(--text-base);
  line-height: 1.65;
  color: var(--color-text);
}

.chat-msg__markdown :deep(p) {
  margin: 0 0 var(--space-2);
}

.chat-msg__markdown :deep(p:last-child) {
  margin-bottom: 0;
}

.chat-msg__markdown :deep(h1),
.chat-msg__markdown :deep(h2),
.chat-msg__markdown :deep(h3),
.chat-msg__markdown :deep(h4) {
  margin: var(--space-3) 0 var(--space-2);
  font-weight: var(--weight-semibold);
  color: var(--color-heading);
}

.chat-msg__markdown :deep(h1) { font-size: var(--text-lg); }
.chat-msg__markdown :deep(h2) { font-size: var(--text-md); }
.chat-msg__markdown :deep(h3) { font-size: var(--text-base); }

.chat-msg__markdown :deep(ul),
.chat-msg__markdown :deep(ol) {
  margin: var(--space-2) 0;
  padding-left: var(--space-5);
}

.chat-msg__markdown :deep(li) {
  margin: 2px 0;
}

.chat-msg__markdown :deep(code) {
  font-family: var(--font-mono);
  font-size: 0.9em;
  background: rgba(0, 0, 0, 0.05);
  padding: 2px 5px;
  border-radius: var(--radius-sm);
}

.chat-msg__markdown :deep(pre) {
  margin: var(--space-3) 0;
  padding: var(--space-3);
  background: #1e1e1e;
  border-radius: var(--radius-md);
  overflow-x: auto;
}

.chat-msg__markdown :deep(pre code) {
  background: transparent;
  padding: 0;
  color: #e5e7eb;
  font-size: 12.5px;
  line-height: 1.55;
}

.chat-msg__markdown :deep(blockquote) {
  margin: var(--space-2) 0;
  padding: var(--space-2) var(--space-3);
  border-left: 3px solid var(--color-accent);
  background: var(--color-accent-soft);
  color: var(--color-secondary);
}

.chat-msg__markdown :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: var(--space-3) 0;
  font-size: var(--text-sm);
}

.chat-msg__markdown :deep(th),
.chat-msg__markdown :deep(td) {
  border: 1px solid var(--color-border);
  padding: 6px 10px;
  text-align: left;
}

.chat-msg__markdown :deep(th) {
  background: var(--color-surface-muted);
  font-weight: var(--weight-semibold);
}

.chat-msg__markdown :deep(a) {
  color: var(--color-accent);
  text-decoration: none;
}

.chat-msg__markdown :deep(a:hover) {
  text-decoration: underline;
}

/* —— Loading 动画 —— */
.chat-msg__loading {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 2px 0;
}

.chat-msg__loading-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-muted);
  animation: chat-msg-bounce 1.4s infinite ease-in-out;
}

.chat-msg__loading-dot:nth-child(2) { animation-delay: 0.2s; }
.chat-msg__loading-dot:nth-child(3) { animation-delay: 0.4s; }

.chat-msg__loading-hint {
  margin-left: var(--space-2);
  font-size: var(--text-sm);
  color: var(--color-muted);
}

@keyframes chat-msg-bounce {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
  30% { transform: translateY(-4px); opacity: 1; }
}

/* —— 错误状态 —— */
.chat-msg__error {
  color: #dc2626;
  font-size: var(--text-sm);
  background: #fef2f2;
  padding: 8px 12px;
  border-radius: var(--radius-md);
}

/* —— 意图标签 —— */
.chat-msg__intent {
  margin-top: var(--space-2);
  display: flex;
  gap: 4px;
}

.chat-msg__intent-tag {
  font-size: 11px;
  color: var(--color-muted);
  background: var(--color-surface);
  padding: 1px 6px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  text-transform: lowercase;
}
</style>
