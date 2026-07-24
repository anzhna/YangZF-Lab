/**
 * AI 服务配置
 * ==============================
 * 职责:管理 AI 后端服务的接入地址与默认参数
 * 修改接口地址只需改本文件,不需要进组件
 */

export const aiConfig = {
  // 后端服务 BaseURL(本地开发用 8000,生产部署后改成实际域名)
  baseURL: 'http://localhost:8000',

  // 流式聊天接口(POST,返回 SSE)
  streamEndpoint: '/chat/stream',

  // 非流式聊天接口(备用)
  chatEndpoint: '/chat',

  // 健康检查接口
  healthEndpoint: '/health',

  // 请求超时(毫秒)—— SSE 流不在此限,仅用于建连阶段
  timeout: 15000
}
