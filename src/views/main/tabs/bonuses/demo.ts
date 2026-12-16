/**
 * 优惠页的演示数据：活动接口接入前先用设计稿上的内容。
 * 文案写语言文件的 key，由页面翻译；金额、时间由页面按当前语言格式化。
 */
import event1 from '@/assets/demo/bonuses/event-1.webp'
import event2 from '@/assets/demo/bonuses/event-2.webp'
import event3 from '@/assets/demo/bonuses/event-3.webp'

export interface DemoBonusEvent {
  key: string
  image: string
  /** banner 上的宣传文字（语言文件 key），每项一行 */
  headline: readonly string[]
  /** banner 最后一行显示的奖励金额；不传不显示 */
  amount?: { value: number; currency: string }
  /** 活动名称（语言文件 key） */
  title: string
  endsAt: Date
  ended?: boolean
  unread?: boolean
}

export const DEMO_BONUS_EVENTS: readonly DemoBonusEvent[] = [
  {
    key: 'first-deposit',
    image: event1,
    headline: ['bonuses.demo.firstDeposit', 'bonuses.demo.bonusUpTo'],
    amount: { value: 10, currency: 'BRL' },
    title: 'bonuses.demo.firstDepositTitle',
    endsAt: new Date(2027, 4, 4, 4, 0, 0),
  },
  {
    key: 'daily-deposit',
    image: event1,
    headline: ['bonuses.demo.firstDeposit', 'bonuses.demo.bonusUpTo'],
    title: 'bonuses.demo.firstDepositTitle',
    endsAt: new Date(2027, 4, 4, 4, 0, 0),
    unread: true,
  },
  {
    key: 'invite',
    image: event2,
    headline: ['bonuses.demo.invite'],
    title: 'bonuses.demo.inviteTitle',
    endsAt: new Date(2024, 4, 4, 4, 0, 0),
    ended: true,
  },
  {
    key: 'weekly-deposit',
    image: event3,
    headline: ['bonuses.demo.firstDeposit', 'bonuses.demo.bonusUpTo'],
    amount: { value: 10, currency: 'BRL' },
    title: 'bonuses.demo.firstDepositTitle',
    endsAt: new Date(2027, 4, 4, 4, 0, 0),
  },
]
