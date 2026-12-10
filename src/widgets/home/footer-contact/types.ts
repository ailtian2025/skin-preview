/** 页脚联系方式各样式共用的 props / 事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface FooterContactIcon {
  /** 唯一标识；社交账号点击时随 select-social 事件发出 */
  key: string
  /** 名称（专有名词），作为按钮的无障碍名称或图片的替代文字 */
  name: string
  /** 图标地址 */
  icon: string
}

export interface FooterContactProps {
  /** 社交账号一栏的标题，已翻译，如「联系我们」 */
  contactTitle: string
  /** 社交账号 */
  socials: readonly FooterContactIcon[]
  /** 认证标志一栏的标题，已翻译，如「官方认证」 */
  certificationTitle: string
  /** 认证标志（年龄限制、负责任博彩机构等），只做展示 */
  certifications: readonly FooterContactIcon[]
}

export interface FooterContactEmits {
  /** 点击了某个社交账号，参数为它的 key */
  'select-social': [key: string]
}
