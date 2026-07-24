/**
 * 聊天类型定义(JSDoc typedef)
 * ==============================
 * 项目是纯 JS,用 JSDoc 提供完整类型提示
 */

/**
 * @typedef {'user' | 'assistant' | 'system'} ChatRole
 *   消息角色:user=用户,assistant=AI,system=系统提示
 */

/**
 * @typedef {'idle' | 'loading' | 'streaming' | 'error'} ChatStatus
 *   聊天状态:idle=空闲,loading=等待首个 token,streaming=流式接收中,error=出错
 */

/**
 * @typedef {'project' | 'tech' | 'interview' | 'general' | 'global' | 'specific' | ''} ChatIntent
 *   Agent 意图分类(由后端 query_intent / intent 节点推送)
 */

/**
 * @typedef {Object} ChatMessage
 * @property {string} id - 消息唯一 ID(前端生成,用于 :key 和滚动定位)
 * @property {ChatRole} role - 消息角色
 * @property {string} content - 消息内容(assistant 流式时为逐步累积的文本)
 * @property {number} [createdAt] - 创建时间戳
 * @property {ChatIntent} [intent] - 意图(仅 assistant 消息)
 * @property {boolean} [error] - 是否为错误消息
 */

/**
 * @typedef {Object} ChatSseEvent
 * @property {'intent' | 'token' | 'done'} event - SSE 事件类型
 * @property {string} data - 事件数据(intent=类别名,token=文本片段,done=完整答案)
 */

export default {}
