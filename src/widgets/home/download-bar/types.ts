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
  /** 标题上方的标签文字，已翻译，如「每天都有奖励！」；不传时不显示标签（样式 2 使用） */
  tag?: string
  /** 按钮上方的小字，已翻译，如「Application」；与 androidName / iosName 组成两行按钮文字（样式 2 使用） */
  actionCaption?: string
  /** 两行按钮文字中 Android 按钮的第二行，已翻译，如「for Android」；不传时用 androidLabel（样式 2 使用） */
  androidName?: string
  /** 两行按钮文字中 iOS 按钮的第二行，已翻译，如「for iOS」；不传时用 iosLabel（样式 2 使用） */
  iosName?: string
}

export interface DownloadBarEmits {
  /** 点击了下载按钮，参数为平台 */
  download: [platform: DownloadPlatform]
}
