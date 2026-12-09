/** 占位模块各样式共用的 props。 */
export interface ModulePlaceholderProps {
  /** 显示在占位块中间的文字，由上层翻译好传入 */
  title?: string
  /** 设计稿高度（px），会随屏幕宽度等比缩放 */
  height?: number
}
