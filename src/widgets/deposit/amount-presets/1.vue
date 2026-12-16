<script setup lang="ts">
import type { AmountPresetsEmits, AmountPresetsProps } from '@/widgets/deposit/amount-presets/types'

defineProps<AmountPresetsProps>()
const emit = defineEmits<AmountPresetsEmits>()
</script>

<template>
  <div
    class="presets"
    :class="{ 'two-columns': layout === 'two-columns' }"
    role="group"
    :aria-label="title"
  >
    <button
      v-for="(preset, index) in presets"
      :key="index"
      type="button"
      :aria-pressed="index === selected"
      @click="emit('select', index)"
    >
      {{ preset.label }}
      <span v-if="preset.hot" class="hot">{{ badgeLabel }}</span>
    </button>
  </div>
</template>

<style scoped lang="less">
.presets {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  &.two-columns {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  button {
    position: relative;
    min-height: 48px;
    border: 1px solid transparent;
    border-radius: var(--ep-border-radius-m);
    background: var(--ep-color-background-fill-surface-raised-l2);
    font-size: var(--ep-font-size-l);
    font-weight: var(--ep-font-weight-medium);

    &[aria-pressed='true'] {
      border-color: var(--ep-color-border-selected);
      color: var(--ep-color-text-brand-primary);
    }
  }
}

.hot {
  position: absolute;
  top: 0;
  left: 0;
  min-width: 26px;
  border-radius: var(--ep-border-radius-s) 0 var(--ep-border-radius-s) 0;
  background: var(--ep-color-background-fill-tips);
  color: var(--ep-color-text-inverse);
  font-family: 'Saira', var(--ep-font-family);
  font-size: var(--ep-font-size-xs);
  font-style: italic;
  font-weight: var(--ep-font-weight-bold);
  line-height: 13px;
}

button {
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}

button:focus-visible {
  outline: 2px solid var(--ep-color-icon-brand-primary);
  outline-offset: 2px;
}
</style>
