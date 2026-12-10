/** PWA 下载条各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface PwaBannerProps {
  /** App 图标图片地址（透明底，部件负责绘制图标底板） */
  appIcon: string
  /** App 名称，用作图标的替代文字 */
  appName: string
  /** 引导文案，最多显示两行 */
  message: string
  /** 下载按钮文字 */
  actionLabel: string
  /** 关闭按钮的无障碍名称 */
  closeLabel: string
}

export type PwaBannerEmits = {
  /** 点击下载按钮 */
  install: []
  /** 点击关闭 */
  close: []
}
