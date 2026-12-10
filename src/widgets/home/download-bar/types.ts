/** 下载栏各样式共用的 props / 事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

/** 下载按钮对应的平台 */
export type DownloadPlatform = 'android' | 'ios'

export interface DownloadBarProps {
  /** 标题，已翻译，如「下载 App」 */
  title: string
  /** 说明文字，已翻译；最多显示两行 */
  description: string
  /** Android 下载按钮的文字，已翻译 */
  androidLabel: string
  /** iOS 下载按钮的文字，已翻译 */
  iosLabel: string
}

export interface DownloadBarEmits {
  /** 点击了下载按钮，参数为平台 */
  download: [platform: DownloadPlatform]
}
