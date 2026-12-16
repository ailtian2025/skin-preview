/** 内页顶栏各样式共用的 props 和事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface PageHeaderProps {
  /** 品牌图形（透明底图片地址） */
  brandMark: string
  /** 品牌名，logo 第一行 */
  brandName: string
  /** 品牌副标题，logo 第二行 */
  brandTagline?: string
  /** 菜单按钮的无障碍名称 */
  menuLabel: string
  /** 语言按钮的无障碍名称 */
  languageLabel: string
}

export type PageHeaderEmits = {
  menu: []
  language: []
}
