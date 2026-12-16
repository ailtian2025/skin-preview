<script setup lang="ts">
import { useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import pix from '@/assets/deposit/pix.svg'
import { layoutOf, resolveWidget, type WidgetInstance } from '@/widgets/registry'
import type { DepositMode } from '@/widgets/deposit/header/types'

const props = defineProps<{
  header: readonly WidgetInstance[]
  modules: readonly WidgetInstance[]
  previews: readonly { target: string; item: WidgetInstance }[]
  mode: DepositMode
  channels: readonly string[]
  channel: string
  amount: string
  amountRange: string
  currencySymbol: string
  amountInvalid: boolean
  presets: readonly { label: string; hot: boolean }[]
  selectedPreset: number | null
  gift: string
  includeBonus: boolean
  extra: string
  total: string
  canSubmit: boolean
  panel: 'history' | 'support' | 'submit' | null
}>()

const emit = defineEmits<{
  'select-mode': [mode: DepositMode]
  'select-channel': [channel: string]
  'change-amount': [value: string]
  'select-preset': [index: number]
  'toggle-bonus': [checked: boolean]
  history: []
  support: []
  dismiss: []
  close: []
  submit: []
}>()

const { t } = useI18n()
const dialog = useTemplateRef<HTMLDialogElement>('panel')
watch(
  () => props.panel,
  (panel) => {
    if (panel && !dialog.value?.open) dialog.value?.showModal()
    if (!panel && dialog.value?.open) dialog.value.close()
  },
  { flush: 'post' },
)

function bindings(item: WidgetInstance) {
  switch (item.widget) {
    case 'deposit/header':
      return {
        mode: props.mode,
        title: t('deposit.title'),
        historyLabel: t('deposit.history'),
        closeLabel: t('deposit.close'),
        supportIntro: t('deposit.supportIntro'),
        supportLead: t('deposit.supportLead'),
        supportLabel: t('deposit.support'),
        supportThanks: t('deposit.supportThanks'),
        onlineLabel: t('deposit.online'),
        offlineLabel: t('deposit.offline'),
        latestLabel: t('deposit.latest'),
        onSelectMode: (mode: DepositMode) => emit('select-mode', mode),
        onHistory: () => emit('history'),
        onSupport: () => emit('support'),
        onClose: () => emit('close'),
      }
    case 'deposit/channel-tabs':
      return {
        title: t('deposit.channels'),
        tabs: props.channels.map((key) => ({ key, label: key })),
        active: props.channel,
        onSelect: (key: string) => emit('select-channel', key),
      }
    case 'deposit/amount-fields':
      return {
        paymentLabel: t('deposit.payment'),
        paymentOptions: props.channels.map((key) =>
          key === 'PIX' ? { key, label: t('deposit.pixName'), icon: pix } : { key, label: key },
        ),
        payment: props.channel,
        gift: props.gift,
        amountLabel: t('deposit.amount'),
        currencySymbol: props.currencySymbol,
        amount: props.amount,
        amountRange: props.amountRange,
        amountError: props.amountInvalid
          ? t('deposit.invalidAmount', { range: props.amountRange })
          : '',
        extraLabel: t('deposit.extra'),
        extra: props.extra,
        onSelectPayment: (key: string) => emit('select-channel', key),
        onChangeAmount: (value: string) => emit('change-amount', value),
      }
    case 'deposit/amount-presets':
      return {
        title: t('deposit.presetAmounts'),
        badgeLabel: t('deposit.hot'),
        presets: props.presets,
        selected: props.selectedPreset,
        layout: layoutOf(item),
        onSelect: (index: number) => emit('select-preset', index),
      }
    case 'deposit/bonus-toggle':
      return {
        label: t('deposit.bonus'),
        checked: props.includeBonus,
        onToggle: (checked: boolean) => emit('toggle-bonus', checked),
      }
    case 'deposit/submit':
      return {
        totalLabel: t('deposit.total'),
        total: props.total,
        submitLabel: t('deposit.submit'),
        disabled: !props.canSubmit,
      }
  }
}
</script>

<template>
  <div class="deposit">
    <component
      :is="resolveWidget(item)"
      v-for="item in header"
      :key="item.id"
      v-bind="bindings(item)"
    />
    <form v-if="mode === 'online'" class="deposit-form" @submit.prevent="emit('submit')">
      <div v-for="item in modules" :key="item.id" class="deposit-module" :data-widget="item.widget">
        <component :is="resolveWidget(item)" v-bind="bindings(item)" />
      </div>
    </form>
    <p v-else class="offline">{{ t('deposit.offlineEmpty') }}</p>

    <dialog
      ref="panel"
      class="deposit-dialog"
      aria-labelledby="deposit-dialog-title"
      @cancel.prevent="emit('dismiss')"
    >
      <template v-if="panel">
        <h2 id="deposit-dialog-title">{{ t(`deposit.${panel}`) }}</h2>
        <p>{{ t(`deposit.panel.${panel}`) }}</p>
        <button type="button" class="submit" autofocus @click="emit('dismiss')">
          {{ t('deposit.done') }}
        </button>
      </template>
    </dialog>
    <Teleport v-for="preview in previews" :key="preview.target" :to="preview.target" defer>
      <div
        class="deposit-preview"
        :class="{ 'is-header': preview.item.widget === 'deposit/header' }"
      >
        <component :is="resolveWidget(preview.item)" v-bind="bindings(preview.item)" />
      </div>
    </Teleport>
  </div>
</template>

<style scoped lang="less">
@font-face {
  font-family: 'Deposit Prompt';
  src: url('@/assets/deposit/fonts/prompt-regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}

@font-face {
  font-family: 'Deposit Prompt';
  src: url('@/assets/deposit/fonts/prompt-semibold.woff2') format('woff2');
  font-weight: 600;
  font-display: swap;
}

@font-face {
  font-family: 'Deposit Prompt';
  src: url('@/assets/deposit/fonts/prompt-bold.woff2') format('woff2');
  font-weight: 700;
  font-display: swap;
}

@font-face {
  font-family: 'Saira';
  src: url('@/assets/deposit/fonts/saira.woff2') format('woff2');
  font-weight: 400 700;
  font-display: swap;
}

@font-face {
  font-family: 'Saira';
  src: url('@/assets/deposit/fonts/saira-bold-italic.woff2') format('woff2');
  font-style: italic;
  font-weight: 700;
  font-display: swap;
}

.deposit,
.deposit-preview {
  background: var(--ep-color-background-fill-body-default);
  font-family: 'Deposit Prompt', var(--ep-font-family);
  line-height: 1.5;
}

.deposit {
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - var(--tab-bar-height, 0px));
  min-height: calc(100dvh - var(--tab-bar-height, 0px));
}

.deposit-preview {
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-m);
  text-align: start;

  &:not(.is-header) {
    padding: 12px;
  }
}

.deposit-form {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 19.5px 12px max(15px, calc(env(safe-area-inset-bottom) - var(--tab-bar-height, 0px)));
}

.deposit-module {
  & + & {
    margin-top: 15px;
  }

  & + &[data-widget='deposit/amount-fields'] {
    margin-top: 25.5px;
  }

  & + &[data-widget='deposit/amount-presets'] {
    margin-top: 25px;
  }

  &[data-widget='deposit/submit']:last-child {
    margin-top: auto;
    padding-top: 24px;
  }
}

.submit {
  min-height: 46px;
  padding: 0;
  border: 0;
  border-radius: var(--ep-border-radius-s);
  background: var(--ep-color-background-fill-active-primary);
  color: var(--ep-color-text-inverse);
  font-weight: var(--ep-font-weight-bold);
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ep-color-icon-brand-primary);
    outline-offset: 2px;
  }
}

.offline {
  padding: 24px 12px;
  color: var(--ep-color-text-weak);
  text-align: center;
}

.deposit-dialog {
  width: min(342px, calc(100% - 24px));
  margin: auto;
  padding: 20px;
  border: 1px solid var(--ep-color-border-default);
  border-radius: var(--ep-border-radius-l);
  background: var(--ep-color-background-fill-surface-raised-l1);
  color: var(--ep-color-text-default);

  &::backdrop {
    background: var(--ep-neutral-black-black-60);
  }

  h2 {
    font-size: var(--ep-font-size-xl);
    font-weight: var(--ep-font-weight-medium);
  }

  p {
    margin: 8px 0 16px;
    color: var(--ep-color-text-weak);
  }

  button {
    width: 100%;
  }
}
</style>
