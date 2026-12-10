/** 页脚合作徽章各样式共用的 props：所有样式接收相同的 props，可以直接互换。 */

export interface FooterPartner {
  /** 唯一标识，用作渲染的 key */
  key: string
  /** 名称（专有名词），作为图片的替代文字 */
  name: string
  /** 徽章图片地址 */
  logo: string
}

export interface FooterPartnersProps {
  items: readonly FooterPartner[]
}
