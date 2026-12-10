/** 视频各样式共用的 props / 事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface VideoProps {
  /** 封面图地址 */
  poster: string
  /** 视频地址；有地址时点击播放按钮在原位播放，没有时只发出 play 事件 */
  src?: string
  /** 播放按钮的无障碍名称，已翻译，如「播放视频」 */
  playLabel: string
}

export interface VideoEmits {
  /** 点击了播放按钮 */
  play: []
}
