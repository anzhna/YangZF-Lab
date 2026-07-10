/**
 * 博客内容源配置
 * ==============================
 * 用于切换 Markdown 文章的来源,方便未来接入外部 Obsidian 仓库。
 *
 * 可选值:
 *   - 'internal'  从 src/content/posts/ 读取(默认,兼容当前方案)
 *   - 'external'  从 项目根目录/content/posts/ 读取(用于接入 Obsidian 仓库的 Blog 文件夹)
 *   - 'both'      同时读取两个目录的文章合并展示
 *
 * 接入 Obsidian 工作流:
 *   1. 把 Obsidian Vault 中的 Blog 文件夹,软链或复制到 项目根目录/content/posts/
 *   2. 把 source 改为 'external'(或 'both' 做过渡)
 *   3. 重新构建即可,无需修改任何代码
 *
 * 注意:Vite 的 import.meta.glob 需要静态路径,两个目录都在构建时被扫描,
 *       运行时根据此配置决定使用哪一份,因此切换 source 不会引入未使用代码副作用。
 */
export const contentConfig = {
  source: 'internal' // 'internal' | 'external' | 'both'
}
