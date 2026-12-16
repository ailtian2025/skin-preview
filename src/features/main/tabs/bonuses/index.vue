<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { isI18nText, layoutOf, resolveWidget, type WidgetInstance } from '@/widgets/registry'
import type { CategoryTab } from '@/widgets/bonuses/category-tabs/types'
import type { BonusEvent } from '@/widgets/bonuses/event-list/types'
import PagePlaceholder from '@/features/common/PagePlaceholder.vue'

/**
 * 底部导航「bonuses」页（优惠页）的内容视图，对应页面 src/views/main/tabs/bonuses/index.vue。
 * 分类标签吸附在顶部，下方显示所选分类的内容，目前「活动」分类显示活动列表，其余分类显示占位。
 */
const props = defineProps<{
  header: readonly WidgetInstance[]
  modules: readonly WidgetInstance[]
  previews: readonly { target: string; item: WidgetInstance }[]
  tabs: ReadonlyArray<CategoryTab>
  /** 当前选中的分类 key */
  activeTab: string
  /** 「活动」分类的活动列表 */
  events: ReadonlyArray<BonusEvent>
}>()

const emit = defineEmits<{
  'select-tab': [key: string]
  'open-event': [key: string]
}>()

const { t } = useI18n()

function translate(value: unknown): unknown {
  if (isI18nText(value)) return t(value.i18n)
  if (Array.isArray(value)) return value.map(translate)
  if (value === null || typeof value !== 'object') return value
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translate(item)]))
}

function runtimeBindings(widget: string) {
  switch (widget) {
    case 'bonuses/category-tabs':
      return {
        tabs: props.tabs,
        active: props.activeTab,
        onSelect: (key: string) => emit('select-tab', key),
      }
    case 'bonuses/event-list':
      return { events: props.events, onSelect: (key: string) => emit('open-event', key) }
    default:
      return {}
  }
}

function bindings(item: WidgetInstance) {
  const layout = layoutOf(item)
  return {
    ...(translate(item.props ?? {}) as Record<string, unknown>),
    ...(layout ? { layout } : {}),
    ...runtimeBindings(item.widget),
  }
}
</script>

<template>
  <div class="bonuses">
    <!-- 吸顶写在外层容器上：样式组件按需异步加载，直接给组件根元素设定位会被覆盖 -->
    <header v-if="header.length" class="bonuses-header">
      <component
        :is="resolveWidget(item)"
        v-for="item in header"
        :key="item.id"
        v-bind="bindings(item)"
      />
    </header>
    <template v-if="activeTab === 'events'">
      <component
        :is="resolveWidget(item)"
        v-for="item in modules"
        :key="item.id"
        v-bind="bindings(item)"
      />
    </template>
    <PagePlaceholder
      v-else
      :title="tabs.find((tab) => tab.key === activeTab)?.label ?? t('nav.bonuses')"
    />
  </div>

  <Teleport v-for="preview in previews" :key="preview.target" :to="preview.target" defer>
    <div class="bonuses-preview">
      <component :is="resolveWidget(preview.item)" v-bind="bindings(preview.item)" />
    </div>
  </Teleport>
</template>

<style scoped lang="less">
.bonuses {
  display: flex;
  flex-direction: column;
}

/* 顶部区吸附在内容区顶部 */
.bonuses-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
}

.bonuses-preview {
  display: flex;
  flex-direction: column;
  color: var(--ep-color-text-default);
  background: var(--ep-color-background-fill-body-default);
}
</style>
