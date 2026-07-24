/**
 * 聊天 API 服务层
 * ==============================
 * 职责:
 *   - 封装 /chat/stream 的 SSE 流式调用
 *   - 提供 token / intent / done 三类事件回调
 *   - 提供 AbortSignal 支持(用户点停止)
 *   - 统一错误处理,组件层不直接 fetch
 *
 * 后端 SSE 事件格式(来自 ai-service/app/api/chat.py):
 *   event: intent  data: "project"
 *   event: token   data: "我"
 *   event: done    data: "完整答案"
 */

import { aiConfig } from '@/config/ai'

/**
 * 调用流式聊天接口
 *
 * @param {Object} params
 * @param {string} params.message - 用户消息
 * @param {string} params.sessionId - 会话 ID
 * @param {AbortSignal} [params.signal] - 取消信号
 * @param {(intent: string) => void} [params.onIntent] - 意图回调
 * @param {(token: string) => void} [params.onToken] - token 回调
 * @param {(full: string) => void} [params.onDone] - 完成回调
 * @returns {Promise<void>}
 */
export async function chatStream({
  message,
  sessionId,
  signal,
  onIntent,
  onToken,
  onDone
}) {
  const url = `${aiConfig.baseURL}${aiConfig.streamEndpoint}`

  let response
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream'
      },
      body: JSON.stringify({
        message,
        session_id: sessionId
      }),
      signal
    })
  } catch (err) {
    // 网络层错误(后端未启动 / CORS / DNS 失败)
    if (err && err.name === 'AbortError') throw err
    throw new Error('连接 AI 服务失败,请稍后再试。')
  }

  if (!response.ok) {
    throw new Error(`AI 服务返回 ${response.status},请稍后再试。`)
  }

  if (!response.body) {
    throw new Error('AI 服务未返回流式响应。')
  }

  // —— 手动解析 SSE 流 ——
  // 不用 EventSource:它 不支持 POST + 自定义 header
  const reader = response.body.getReader()
  const decoder = new TextDecoder('utf-8')
  let buffer = ''

  let fullAnswer = ''

  while (true) {
    const { value, done } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })

    // SSE 事件以 \n\n 分隔
    const events = buffer.split('\n\n')
    // 最后一段可能不完整,留在 buffer
    buffer = events.pop() || ''

    for (const rawEvent of events) {
      const parsed = parseSseEvent(rawEvent)
      if (!parsed) continue

      if (parsed.event === 'intent') {
        onIntent && onIntent(parsed.data)
      } else if (parsed.event === 'token') {
        fullAnswer += parsed.data
        onToken && onToken(parsed.data)
      } else if (parsed.event === 'done') {
        // done 的 data 是完整答案,以它为准(防止 token 累积偏差)
        const finalAnswer = parsed.data || fullAnswer
        onDone && onDone(finalAnswer)
        return
      }
    }
  }

  // 流自然结束(后端没显式 done 事件)也触发 done
  onDone && onDone(fullAnswer)
}

/**
 * 解析单条 SSE 事件
 *
 * 输入示例:
 *   event: token\n
 *   data: "我"
 *
 * 输出:
 *   { event: 'token', data: '我' }
 *
 * @param {string} raw
 * @returns {{ event: string, data: string } | null}
 */
function parseSseEvent(raw) {
  if (!raw) return null

  let event = 'message'
  let dataStr = ''

  const lines = raw.split('\n')
  for (const line of lines) {
    if (line.startsWith('event:')) {
      event = line.slice(6).trim()
    } else if (line.startsWith('data:')) {
      dataStr += line.slice(5).trim()
    }
  }

  if (!dataStr) return null

  // data 是 JSON 字符串(后端 _sse 函数用 json.dumps 序列化)
  let data
  try {
    data = JSON.parse(dataStr)
  } catch {
    data = dataStr
  }

  return { event, data }
}

/**
 * 健康检查(可选,用于探测后端是否在线)
 *
 * @returns {Promise<boolean>}
 */
export async function checkAiHealth() {
  try {
    const url = `${aiConfig.baseURL}${aiConfig.healthEndpoint}`
    const resp = await fetch(url, { method: 'GET' })
    return resp.ok
  } catch {
    return false
  }
}
