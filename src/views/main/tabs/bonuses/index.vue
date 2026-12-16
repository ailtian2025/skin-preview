<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLocaleStore } from '@/stores/locale'
import { useLayoutPreviewStore } from '@/stores/layout-preview'
import { usePageLayoutStore } from '@/stores/page-layout'
import BonusesFeature from '@/features/main/tabs/bonuses/index.vue'
// 活动列表待接入活动接口；活动详情页完成后再处理 open-event；返水、兑换、历史、待领取分类的内容待设计
import { DEMO_BONUS_EVENTS } from '@/views/main/tabs/bonuses/demo'

const { t } = useI18n()
const localeStore = useLocaleStore()
const pageLayout = usePageLayoutStore()
const layoutPreview = useLayoutPreviewStore()

const previews = computed(() =>
  layoutPreview.previews.flatMap(({ section, id, variant, target }) => {
    if (section !== 'bonusesHeader' && section !== 'bonusesModules') return []
    const item = pageLayout.previewItem(section, id, variant)
    return item && 'widget' in item ? [{ target, item }] : []
  }),
)

/** 分类标签：第一个是活动列表 */
const TAB_KEYS = ['events', 'rebate', 'redeem', 'history', 'pending'] as const
const activeTab = ref<string>(TAB_KEYS[0])
const tabs = computed(() => TAB_KEYS.map((key) => ({ key, label: t(`bonuses.tabs.${key}`) })))

const dateFormat = computed(
  () =>
    new Intl.DateTimeFormat(localeStore.locale, {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }),
)
const formatAmount = (value: number, currency: string) =>
  new Intl.NumberFormat(localeStore.locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value)

const events = computed(() =>
  DEMO_BONUS_EVENTS.map((event) => ({
    key: event.key,
    image: event.image,
    headline: [
      ...event.headline.map((key) => t(key)),
      ...(event.amount ? [formatAmount(event.amount.value, event.amount.currency)] : []),
    ],
    title: t(event.title),
    deadline: t('bonuses.endsAt', { time: dateFormat.value.format(event.endsAt) }),
    action: t(event.ended ? 'bonuses.status.ended' : 'bonuses.status.active'),
    ended: event.ended,
    unread: event.unread,
  })),
)
</script>

<template>
  <BonusesFeature
    :header="pageLayout.visibleBonuses.header"
    :modules="pageLayout.visibleBonuses.modules"
    :previews="previews"
    :tabs="tabs"
    :active-tab="activeTab"
    :events="events"
    @select-tab="(key: string) => (activeTab = key)"
  />
</template>
