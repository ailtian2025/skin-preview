<script setup lang="ts">
import { useI18n } from 'vue-i18n'

/** 页面占位：在页面内容设计完成前显示页面标题。 */
defineProps<{
  title: string
}>()

const { t } = useI18n()
</script>

<template>
  <section class="placeholder">
    <h1 class="title">{{ title }}</h1>
    <p class="hint">{{ t('common.placeholderHint') }}</p>
  </section>
</template>

<style scoped>
.placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 60vh;
  padding: 24px 16px;
}

.title {
  font-size: var(--ep-font-size-xxl);
  font-weight: var(--ep-font-weight-bold);
  color: var(--ep-color-text-default);
}

.hint {
  font-size: var(--ep-font-size-m);
  color: var(--ep-color-text-weaker);
}
</style>
