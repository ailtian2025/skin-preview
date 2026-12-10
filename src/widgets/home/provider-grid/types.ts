/** 厂商列表各样式共用的 props / 事件：所有样式接收相同的 props、发出相同的事件，可以直接互换。 */

export interface ProviderGridItem {
  /** 厂商标识，点击时随 select 事件发出 */
  key: string
  /** 厂商名称（专有名词，原样显示） */
  name: string
  /** 厂商 logo 地址 */
  logo: string
}

export interface ProviderGridProps {
  items: readonly ProviderGridItem[]
}

export interface ProviderGridEmits {
  /** 点击了某个厂商，参数为厂商的 key */
  select: [key: string]
}
