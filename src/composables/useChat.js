/**
 * 聊天状态管理 composable
 * ==============================
 * 职责:
 *   - 维护消息列表、会话状态
 *   - 管理 session_id(localStorage 持久化)
 *   - 调用 services/chat.js 发起 SSE 流
 *   - 暴露 send / stop / reset 给组件
 *
 * 不负责:历史记录持久化(刷新后历史不恢复,仅 session_id 保持)
 *
 * 响应式要点:
 *   - 不要持有消息对象的原始引用然后直接修改属性
 *   - Vue 3 把对象 push 到 ref 数组后,内部用 reactive 代理包装
 *     但原始引用的修改不会触发响应式更新
 *   - 必须通过 messages.value[idx] 访问代理对象再修改
 */

import { ref, computed } from 'vue'
import { chatStream } from '@/services/chat'

const SESSION_KEY = 'yangzf_chat_session_id'

/**
 * 生成简单的唯一 ID(不依赖 uuid 库)
 */
const genId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8)

/**
 * 获取或创建 session_id
 * 首次进入页面生成,以后一直复用
 */
const getSessionId = () => {
  let id = localStorage.getItem(SESSION_KEY)
  if (!id) {
    id = 'sess_' + genId()
    localStorage.setItem(SESSION_KEY, id)
  }
  return id
}

/**
 * @returns {{
 *   messages: import('vue').Ref<import('@/types/chat').ChatMessage[]>},
 *   status: import('vue').Ref<import('@/types/chat').ChatStatus>,
 *   sessionId: string,
 *   isEmpty: import('vue').ComputedRef<boolean>,
 *   isStreaming: import('vue').ComputedRef<boolean>,
 *   send: (text: string) => Promise<void>,
 *   stop: () => void,
 *   reset: () => void
 * }}
 */
export function useChat() {
  /** @type {import('vue').Ref<import('@/types/chat').ChatMessage[]>} */
  const messages = ref([])

  /** @type {import('vue').Ref<import('@/types/chat').ChatStatus>} */
  const status = ref('idle')

  const sessionId = getSessionId()

  // 当前请求的 AbortController(用于停止生成)
  let abortController = null

  const isEmpty = computed(() => messages.value.length === 0)
  const isStreaming = computed(
    () => status.value === 'loading' || status.value === 'streaming'
  )

  /**
   * 发送一条用户消息并接收 AI 流式回复
   * @param {string} text
   */
  async function send(text) {
    const trimmed = text.trim()
    if (!trimmed) return
    if (isStreaming.value) return // 防止并发

    // 1. 推入用户消息
    const userMsg = {
      id: genId(),
      role: 'user',
      content: trimmed,
      createdAt: Date.now()
    }
    messages.value.push(userMsg)

    // 2. 推入 AI 占位消息(loading 状态)
    //    保存索引,后续通过 messages.value[aiMsgIdx] 访问 reactive 代理
    const aiMsg = {
      id: genId(),
      role: 'assistant',
      content: '',
      createdAt: Date.now(),
      intent: ''
    }
    messages.value.push(aiMsg)
    const aiMsgIdx = messages.value.length - 1

    // 3. 进入 loading 状态
    status.value = 'loading'
    abortController = new AbortController()

    try {
      await chatStream({
        message: trimmed,
        sessionId,
        signal: abortController.signal,

        onIntent: (intent) => {
          // 通过索引访问 reactive 代理,确保触发响应式更新
          const msg = messages.value[aiMsgIdx]
          if (msg) msg.intent = intent
        },

        onToken: (token) => {
          // 收到第一个 token 后切换到 streaming 状态
          if (status.value === 'loading') {
            status.value = 'streaming'
          }
          // 关键:通过 reactive 代理修改,触发视图更新
          const msg = messages.value[aiMsgIdx]
          if (msg) msg.content += token
        },

        onDone: (full) => {
          // 以 done 的完整答案为准(防止 token 累积偏差)
          const msg = messages.value[aiMsgIdx]
          if (msg && full) msg.content = full
        }
      })
      status.value = 'idle'
    } catch (err) {
      // 用户主动取消
      if (err && err.name === 'AbortError') {
        status.value = 'idle'
        // 如果 AI 消息还没收到任何 token,移除占位
        const msg = messages.value[aiMsgIdx]
        if (msg && !msg.content) {
          messages.value.splice(aiMsgIdx, 1)
        }
        return
      }

      // 网络错误 / 服务异常
      status.value = 'error'
      const msg = messages.value[aiMsgIdx]
      if (msg) {
        msg.error = true
        msg.content =
          err?.message || '连接 AI 服务失败,请稍后再试。'
      }
    } finally {
      abortController = null
    }
  }

  /**
   * 停止当前生成
   */
  function stop() {
    if (abortController) {
      abortController.abort()
    }
  }

  /**
   * 重置聊天(清空消息,保留 session_id)
   */
  function reset() {
    stop()
    messages.value = []
    status.value = 'idle'
  }

  return {
    messages,
    status,
    sessionId,
    isEmpty,
    isStreaming,
    send,
    stop,
    reset
  }
}
