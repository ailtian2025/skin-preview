<script setup lang="ts">
import type { SubmitProps } from '@/widgets/deposit/submit/types'

defineProps<SubmitProps>()
</script>

<template>
  <footer class="deposit-footer">
    <p class="total" aria-live="polite">
      {{ totalLabel }} <strong>{{ total }}</strong>
    </p>
    <button type="submit" class="submit" :disabled="disabled">
      {{ submitLabel }}
    </button>
  </footer>
</template>

<style scoped lang="less">
.deposit-footer {
  display: grid;
  gap: 13px;
}

.total {
  color: var(--ep-color-text-weaker);
  font-size: var(--ep-font-size-s);
  text-align: center;

  strong {
    color: var(--ep-color-text-warning);
    font-family: 'Saira', var(--ep-font-family);
    font-weight: var(--ep-font-weight-bold);
  }
}

.submit {
  min-height: 46px;
  border-radius: var(--ep-border-radius-s);
  background: var(--ep-color-background-fill-active-primary);
  color: var(--ep-color-text-inverse);
  font-weight: var(--ep-font-weight-bold);

  &:disabled {
    background: var(--ep-color-background-fill-active-disabled);
    color: var(--ep-color-text-inverse-disabled);
    cursor: default;
  }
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
