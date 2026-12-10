/** 页脚品牌与版权各样式共用的 props：所有样式接收相同的 props，可以直接互换。 */

export interface FooterBrandProps {
  /** 品牌图形地址 */
  brandMark: string
  /** 品牌名，logo 第一行 */
  brandName: string
  /** 品牌副标题，logo 第二行；不传则不显示 */
  brandTagline?: string
  /** 版权声明，已翻译，如「© 2025 Penguin - All rights reserved.」 */
  copyright: string
  /** 版本号一行，已翻译，如「ver:1.3.1(1P)」；不传则不显示 */
  version?: string
}
