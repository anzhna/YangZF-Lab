<template>
  <div class="chat-window" :class="{ 'chat-window--idle': isEmpty }">
    <!-- ============ 顶部 Header ============ -->
    <header class="chat-window__header">
      <div class="chat-window__id">
        <div class="chat-window__avatar">杨</div>
        <div>
          <h3 class="chat-window__name">杨之斐<span class="chat-window__badge">蒸馏版</span></h3>
          <p class="chat-window__desc">可以询问我的项目经历、技术栈、实习经历等内容。</p>
        </div>
      </div>
      <div class="chat-window__status" title="AI 在线">
        <span class="chat-window__status-dot"></span>
        <span class="chat-window__status-text">Online</span>
      </div>
    </header>

    <!-- ============ 主体 Chat Body ============ -->
    <div ref="bodyRef" class="chat-window__body">
      <!-- 空状态:欢迎面板 -->
      <WelcomePanel v-if="isEmpty" />

      <!-- 消息列表 -->
      <template v-else>
        <ChatMessage
          v-for="msg in messages"
          :key="msg.id"
          :message="msg"
          :status="status"
        />
      </template>
    </div>

    <!-- ============ 常驻推荐问题(胶囊按钮) ============ -->
    <SuggestionChips
      :disabled="isStreaming"
      @pick="handlePick"
    />

    <!-- ============ 底部输入框 ============ -->
    <ChatInput
      :is-streaming="isStreaming"
      :disabled="false"
      @send="handleSend"
      @stop="handleStop"
    />
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'
import { useChat } from '@/composables/useChat'
import ChatMessage from './ChatMessage.vue'
import ChatInput from './ChatInput.vue'
import WelcomePanel from './WelcomePanel.vue'
import SuggestionChips from './SuggestionChips.vue'

const {
  messages,
  status,
  isEmpty,
  isStreaming,
  send,
  stop
} = useChat()

const bodyRef = ref(null)

// 发送消息
const handleSend = (text) => {
  send(text)
}

// 点击快捷问题
const handlePick = (q) => {
  send(q)
}

// 停止生成
const handleStop = () => {
  stop()
}

// 消息列表变化时自动滚动到底部
watch(
  () => messages.value.length,
  () => {
    nextTick(() => scrollToBottom())
  }
)

// AI 内容流式更新时也滚动(防止长回复超出视口)
watch(
  () => messages.value[messages.value.length - 1]?.content,
  () => {
    nextTick(() => scrollToBottom())
  }
)

const scrollToBottom = () => {
  const el = bodyRef.value
  if (!el) return
  el.scrollTop = el.scrollHeight
}
</script>

<style scoped>
.chat-window {
  display: flex;
  flex-direction: column;
  /* chat 状态:左边框对齐向下箭头(hero 50% 位置) */
  /* hero__right 从 hero 38% 处开始,占 62%宽;chat 状态需从 hero 50% 处开始 */
  /* 即 margin-left = (50%-38%)/62% ≈ 19.35%,width = 50%/62% ≈ 80.65% */
  width: 80.65%;
  margin-left: 19.35%;
  height: 100%;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  transition:
    width var(--transition-base),
    height var(--transition-base),
    margin-left var(--transition-base);
}

/* —— 初始状态(未开始聊天):宽度不变,高度对齐 chat 状态 —— */
.chat-window--idle {
  width: 360px;
  margin-left: 0;       /* 让父容器 justify-content:center 居中 */
  height: 100%;         /* 与 chat 状态同高 */
}

/* —— Header —— */
.chat-window__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface);
  flex-shrink: 0;
}

.chat-window__id {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.chat-window__avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-accent);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-md);
  font-weight: var(--weight-semibold);
  flex-shrink: 0;
}

.chat-window__name {
  margin: 0;
  font-size: var(--text-md);
  font-weight: var(--weight-semibold);
  color: var(--color-heading);
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.chat-window__badge {
  font-size: 11px;
  font-weight: var(--weight-regular);
  color: var(--color-accent);
  background: var(--color-accent-soft);
  padding: 1px 6px;
  border-radius: var(--radius-sm);
}

.chat-window__desc {
  margin: 2px 0 0;
  font-size: var(--text-xs);
  color: var(--color-secondary);
}

.chat-window__status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-xs);
  color: var(--color-secondary);
  flex-shrink: 0;
}

.chat-window__status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.15);
  animation: chat-status-pulse 2s infinite;
}

@keyframes chat-status-pulse {
  0%, 100% { box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.15); }
  50% { box-shadow: 0 0 0 5px rgba(34, 197, 94, 0.05); }
}

/* —— Body —— */
.chat-window__body {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-4);
  min-height: 280px;
  scroll-behavior: smooth;
}

.chat-window__body::-webkit-scrollbar {
  width: 6px;
}

.chat-window__body::-webkit-scrollbar-thumb {
  background: var(--color-border);
  border-radius: 3px;
}

.chat-window__body::-webkit-scrollbar-thumb:hover {
  background: var(--color-border-strong);
}
</style>
