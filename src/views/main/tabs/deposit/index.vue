<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import DepositFeature from '@/features/main/tabs/deposit/index.vue'
import { useLayoutPreviewStore } from '@/stores/layout-preview'
import { usePageLayoutStore } from '@/stores/page-layout'

const router = useRouter()
const { locale, t } = useI18n()
const pageLayout = usePageLayoutStore()
const layoutPreview = useLayoutPreviewStore()

const previews = computed(() =>
  layoutPreview.previews.flatMap(({ section, id, variant, target }) => {
    if (section !== 'depositHeader' && section !== 'depositModules') return []
    const item = pageLayout.previewItem(section, id, variant)
    return item && 'widget' in item ? [{ target, item }] : []
  }),
)

const channels = ['PIX', 'USDT', 'CNY', 'BTC'] as const
type Channel = (typeof channels)[number]
type Panel = 'history' | 'support' | 'submit'

// 设计稿中的三个 HOT 卡片金额相同，按位置区分选中态。
const presets = [10, 30, 888, 888, 888, 1000, 3000, 5000, 10000]
const minAmount = 10
const maxAmount = 99999
const pixGiftRate = 0.0011

const mode = ref<'online' | 'offline'>('online')
const channel = ref<Channel>('PIX')
const amount = ref('')
const selectedPreset = ref<number | null>(null)
const includeBonus = ref(false)
const panel = ref<Panel | null>(null)

const numberFormat = computed(() => new Intl.NumberFormat(locale.value))
const moneyFormat = computed(
  () =>
    new Intl.NumberFormat(locale.value, {
      style: 'currency',
      currency: 'BRL',
      currencyDisplay: 'narrowSymbol',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }),
)
const currencySymbol = computed(
  () => moneyFormat.value.formatToParts(0).find(({ type }) => type === 'currency')?.value ?? 'BRL',
)

const amountRange = computed(() =>
  t('deposit.amountRange', {
    min: numberFormat.value.format(minAmount),
    max: numberFormat.value.format(maxAmount),
  }),
)
const amounts = computed(() =>
  presets.map((value, index) => ({
    label: numberFormat.value.format(value),
    hot: index >= 2 && index <= 4,
  })),
)
const giftRate = computed(() => (channel.value === 'PIX' ? pixGiftRate : 0))
const gift = computed(() =>
  giftRate.value
    ? t('deposit.gift', {
        rate: new Intl.NumberFormat(locale.value, {
          style: 'percent',
          maximumFractionDigits: 2,
        }).format(giftRate.value),
      })
    : '',
)
const value = computed(() => {
  const input = amount.value.trim()
  return /^\d+(?:[.,]\d{0,2})?$/.test(input) ? Number(input.replace(',', '.')) : NaN
})
const canSubmit = computed(
  () => mode.value === 'online' && value.value >= minAmount && value.value <= maxAmount,
)
const bonusEnabled = computed(
  () =>
    includeBonus.value &&
    pageLayout.visibleDeposit.modules.some(({ widget }) => widget === 'deposit/bonus-toggle'),
)
const extra = computed(() =>
  canSubmit.value && bonusEnabled.value ? Math.round(value.value * giftRate.value * 100) / 100 : 0,
)
const total = computed(() => (canSubmit.value ? value.value + extra.value : 0))

function changeAmount(input: string) {
  amount.value = input
  selectedPreset.value = null
}

function selectPreset(index: number) {
  const preset = presets[index]
  if (preset === undefined) return
  selectedPreset.value = index
  amount.value = String(preset)
}

function selectChannel(key: string) {
  const next = channels.find((item) => item === key)
  if (next) channel.value = next
}

function closeDeposit() {
  if (router.options.history.state.back) router.back()
  else void router.replace({ name: 'home' })
}

function submit() {
  if (
    canSubmit.value &&
    pageLayout.visibleDeposit.modules.some(({ widget }) => widget === 'deposit/submit')
  ) {
    panel.value = 'submit'
  }
}

onMounted(() => window.scrollTo(0, 0))
</script>

<template>
  <DepositFeature
    :header="pageLayout.visibleDeposit.header"
    :modules="pageLayout.visibleDeposit.modules"
    :previews="previews"
    :mode="mode"
    :channels="channels"
    :channel="channel"
    :amount="amount"
    :amount-range="amountRange"
    :currency-symbol="currencySymbol"
    :amount-invalid="amount.trim() !== '' && !canSubmit"
    :presets="amounts"
    :selected-preset="selectedPreset"
    :gift="gift"
    :include-bonus="includeBonus"
    :extra="moneyFormat.format(extra)"
    :total="moneyFormat.format(total)"
    :can-submit="canSubmit"
    :panel="panel"
    @select-mode="mode = $event"
    @select-channel="selectChannel"
    @change-amount="changeAmount"
    @select-preset="selectPreset"
    @toggle-bonus="includeBonus = $event"
    @history="panel = 'history'"
    @support="panel = 'support'"
    @dismiss="panel = null"
    @close="closeDeposit"
    @submit="submit"
  />
</template>
