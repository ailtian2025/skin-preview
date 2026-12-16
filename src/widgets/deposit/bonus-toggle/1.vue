<script setup lang="ts">
import type { BonusToggleEmits, BonusToggleProps } from '@/widgets/deposit/bonus-toggle/types'

defineProps<BonusToggleProps>()
const emit = defineEmits<BonusToggleEmits>()
</script>

<template>
  <label class="bonus">
    <input
      type="checkbox"
      :checked="checked"
      @change="emit('toggle', ($event.target as HTMLInputElement).checked)"
    />
    {{ label }}
  </label>
</template>

<style scoped lang="less">
.bonus {
  display: flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  margin-left: 1px;
  color: var(--ep-color-text-weaker);
  font-size: var(--ep-font-size-s);
  cursor: pointer;

  input {
    appearance: none;
    flex: none;
    width: 14px;
    height: 14px;
    border: 1px solid var(--ep-color-icon-brand-primary);
    border-radius: var(--ep-border-radius-xs);
    cursor: pointer;

    &:checked {
      background: var(--ep-color-icon-brand-primary);
    }

    &:checked::after {
      display: block;
      width: 7px;
      height: 4px;
      margin: 2.5px auto 0;
      border: solid var(--ep-color-icon-inverse);
      border-width: 0 0 2px 2px;
      content: '';
      transform: rotate(-45deg);
    }
  }
}

input:focus-visible {
  outline: 2px solid var(--ep-color-icon-brand-primary);
  outline-offset: 2px;
}
</style>
