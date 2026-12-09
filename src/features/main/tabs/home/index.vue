<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { isI18nText, resolveWidget, type WidgetInstance } from '@/widgets/registry'
import PagePlaceholder from '@/features/common/PagePlaceholder.vue'

/**
 * 底部导航「home」页的内容视图，对应页面 src/views/main/tabs/home/index.vue。
 * 按 modules 的顺序从上到下渲染组合部件，modules 来自页面布局配置（src/config/page-layout.ts）。
 */
defineProps<{
  modules: readonly WidgetInstance[]
}>()

const { t } = useI18n()

/** 把配置里的 { i18n: key } 翻译成文字，部件只接收翻译好的文案 */
function translateProps(props: WidgetInstance['props']) {
  return Object.fromEntries(
    Object.entries(props ?? {}).map(([key, value]) => [
      key,
      isI18nText(value) ? t(value.i18n) : value,
    ]),
  )
}
</script>

<template>
  <div v-if="modules.length" class="home">
    <component
      :is="resolveWidget(module)"
      v-for="module in modules"
      :key="module.id"
      v-bind="translateProps(module.props)"
    />
  </div>
  <PagePlaceholder v-else :title="t('nav.home')" />
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  padding: 4px 0;
}
</style>
