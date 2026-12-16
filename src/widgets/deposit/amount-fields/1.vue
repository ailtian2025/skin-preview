<script setup lang="ts">
import { computed, useId } from 'vue'
import type { AmountFieldsEmits, AmountFieldsProps } from '@/widgets/deposit/amount-fields/types'

const props = defineProps<AmountFieldsProps>()
const emit = defineEmits<AmountFieldsEmits>()
const paymentId = useId()
const amountId = useId()
const errorId = useId()
const activePayment = computed(() => props.paymentOptions.find(({ key }) => key === props.payment))
</script>

<template>
  <div>
    <div class="fields">
      <div class="field">
        <label :for="paymentId">{{ paymentLabel }}</label>
        <div class="payment control">
          <span v-if="activePayment?.icon" class="payment-icon" aria-hidden="true">
            <img :src="activePayment.icon" alt="" />
          </span>
          <span class="payment-name" aria-hidden="true">{{ activePayment?.label }}</span>
          <span v-if="gift" class="payment-gift" aria-hidden="true">{{ gift }}</span>
          <span class="payment-arrow" aria-hidden="true" />
          <select
            :id="paymentId"
            :value="payment"
            @change="emit('select-payment', ($event.target as HTMLSelectElement).value)"
          >
            <option v-for="option in paymentOptions" :key="option.key" :value="option.key">
              {{ option.label }}
            </option>
          </select>
        </div>
      </div>
      <div class="field">
        <label :for="amountId">{{ amountLabel }}</label>
        <div class="amount control" :class="{ 'is-invalid': Boolean(amountError) }">
          <span class="currency" aria-hidden="true">{{ currencySymbol }}</span>
          <input
            :id="amountId"
            name="deposit-amount"
            type="text"
            inputmode="decimal"
            autocomplete="off"
            :value="amount"
            :placeholder="amountRange"
            :aria-invalid="Boolean(amountError)"
            :aria-describedby="amountError ? errorId : undefined"
            @input="emit('change-amount', ($event.target as HTMLInputElement).value)"
          />
          <span class="extra"
            >{{ extraLabel }} <span>{{ extra }}</span></span
          >
        </div>
      </div>
    </div>
    <p v-if="amountError" :id="errorId" class="amount-error">
      {{ amountError }}
    </p>
  </div>
</template>

<style scoped lang="less">
.field label {
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-bold);
}

.fields {
  display: grid;
  grid-template-columns: 114px minmax(0, 1fr);
  gap: 12px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.control {
  display: flex;
  align-items: center;
  min-height: 52px;
  border: 1px solid var(--ep-color-border-default);
  border-radius: var(--ep-border-radius-m);
  background: var(--ep-color-background-fill-surface-lowered);

  &:focus-within {
    border-color: var(--ep-color-icon-brand-primary);
  }

  &.is-invalid {
    border-color: var(--ep-color-border-danger);
  }
}

.payment {
  position: relative;
  gap: 3px;
  padding: 0 8px;
  font-size: var(--ep-font-size-s);

  &:has(.payment-icon) {
    padding-left: 0;
  }

  select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
  }
}

.payment-icon {
  display: grid;
  flex: none;
  place-content: center;
  overflow: hidden;
  width: 30px;
  height: 30px;

  img {
    width: 60px;
    height: 30px;
  }
}

.payment-gift {
  position: absolute;
  bottom: 3px;
  left: 30px;
  color: var(--ep-color-text-warning);
  font-size: var(--ep-font-size-xs);
}

.payment-name {
  white-space: nowrap;
}

.payment-arrow {
  position: absolute;
  right: 8px;
  width: 14px;
  height: 14px;
  background: var(--ep-color-icon-weaker);
  mask: url('@/assets/deposit/chevron.svg') center / contain no-repeat;
  transform: rotate(-90deg);
}

.amount {
  gap: 6px;
  padding: 0 10px 0 11px;

  input {
    flex: 1;
    min-width: 0;
    padding: 0;
    border: 0;
    outline: 0;
    background: none;
    color: var(--ep-color-text-default);
    font: inherit;
    font-family: 'Saira', var(--ep-font-family);

    &::placeholder {
      color: var(--ep-color-text-weaker);
    }
  }
}

.currency {
  color: var(--ep-color-text-warning);
  font-size: var(--ep-font-size-xl);
  font-weight: var(--ep-font-weight-bold);
}

.extra,
.amount-error {
  font-size: var(--ep-font-size-s);
}

.extra {
  color: var(--ep-color-text-weaker);
  white-space: nowrap;

  span {
    color: var(--ep-color-text-success);
  }
}

.amount-error {
  margin-top: 6px;
  color: var(--ep-color-text-danger);
}
</style>
