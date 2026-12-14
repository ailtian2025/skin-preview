<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageLayoutPreview, { previewKey } from '@/features/shell/PageLayoutPreview.vue'

/**
 * 页面布局面板中展开的一栏：标题和收起按钮，下面是样式选项，部件有多种布局时再列出布局选项。
 * 样式选项只显示缩略图（格子的选择器见 previewSelector(name, 样式编号)，由页面把部件渲染进来），
 * 样式名称（如「样式 1」）只给读屏用；页面没有渲染缩略图时才显示名称。
 * 默认插槽放在选项下面（如模块组的组内模块列表）。选择和收起都通过事件交给上层。
 */
defineProps<{
  title: string
  /** 单选框 name 的前缀，在页面内唯一 */
  name: string
  variant?: number
  variants?: ReadonlyArray<{ value: number; label: string }>
  layout?: string
  layouts?: ReadonlyArray<{ value: string; label: string }>
}>()

const emit = defineEmits<{
  variant: [variant: number]
  layout: [layout: string]
  close: []
}>()

const { t } = useI18n()
</script>

<template>
  <section class="panel" :aria-label="title">
    <header class="header">
      <h3 class="title">{{ title }}</h3>
      <button
        type="button"
        class="close"
        :title="t('shell.collapse')"
        :aria-label="t('shell.collapse')"
        @click="emit('close')"
      >
        ×
      </button>
    </header>
    <div
      v-if="variants?.length"
      class="tiles tiles-preview"
      role="radiogroup"
      :aria-label="`${title} · ${t('shell.variant')}`"
    >
      <span class="caption">{{ t('shell.variant') }}</span>
      <label
        v-for="option in variants"
        :key="option.value"
        class="tile"
        :class="{ 'is-selected': variant === option.value }"
      >
        <input
          class="tile-radio"
          type="radio"
          :name="`${name}-variant`"
          :value="option.value"
          :checked="variant === option.value"
          :aria-label="option.label"
          @change="emit('variant', option.value)"
        />
        <PageLayoutPreview :preview-id="previewKey(name, option.value)">
          <span class="tile-label">{{ option.label }}</span>
        </PageLayoutPreview>
      </label>
    </div>
    <div
      v-if="layouts?.length"
      class="tiles"
      role="radiogroup"
      :aria-label="`${title} · ${t('shell.widgetLayout')}`"
    >
      <span class="caption">{{ t('shell.widgetLayout') }}</span>
      <label
        v-for="option in layouts"
        :key="option.value"
        class="tile"
        :class="{ 'is-selected': layout === option.value }"
      >
        <input
          class="tile-radio"
          type="radio"
          :name="`${name}-layout`"
          :value="option.value"
          :checked="layout === option.value"
          @change="emit('layout', option.value)"
        />
        <span class="tile-label">{{ option.label }}</span>
      </label>
    </div>
    <slot />
  </section>
</template>

<style scoped lang="less">
/* 一栏：卡片，内容超出时在栏内滚动 */
.panel {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
  min-height: 0;
  overflow: hidden auto;
  padding: 8px;
  border: 1px solid var(--ep-color-border-default);
  border-radius: 12px;
  background: var(--ep-color-background-fill-surface-raised-l1);
  color: var(--ep-color-text-default);
}

.header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.title {
  flex: 1 1 auto;
  min-width: 0;
  margin: 0;
  overflow: hidden;
  font-size: 12px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.close {
  flex: none;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 1px solid var(--ep-color-border-default);
  border-radius: 5px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 12px;
  line-height: 1;
  cursor: pointer;
  transition: border-color 0.2s;

  &:hover {
    border-color: var(--ep-color-text-weak);
  }
}

.tiles {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
  gap: 6px;
}

/* 样式选项只有缩略图：每行一个，缩略图与描边之间留一点空隙 */
.tiles-preview {
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;

  /* 纵向排列让缩略图占满选项的宽度：缩略图的内容是绝对定位的，宽度不能由内容决定 */
  .tile {
    flex-direction: column;
    align-items: stretch;
    padding: 3px;
  }
}

/* 样式、布局两组选项各占一段，段首标注是哪一组 */
.caption {
  grid-column: 1 / -1;
  font-size: 10px;
  color: var(--ep-color-text-weak);
}

.tile {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  padding: 3px 6px;
  border: 1px solid var(--ep-color-border-default);
  border-radius: 5px;
  font-size: 11px;
  text-align: center;
  cursor: pointer;
  transition:
    border-color 0.2s,
    background-color 0.2s,
    color 0.2s;

  &:hover {
    border-color: var(--ep-color-text-weak);
  }

  /* 选中：选中色描边和文字，与右侧面板的选中项一致（外壳选中态约定见 AGENTS.md「主题作用范围」）；
     描边外再加一圈同色阴影，在缩略图旁边也看得清 */
  &.is-selected {
    border-color: var(--ep-color-border-selected);
    box-shadow: 0 0 0 1px var(--ep-color-border-selected);
    color: var(--ep-color-text-selected);
    font-weight: 600;
  }

  &:has(.tile-radio:focus-visible) {
    outline: 2px solid var(--ep-color-text-weak);
    outline-offset: 2px;
  }
}

/* 单选框只用于键盘和读屏，视觉上由整块表示选中 */
.tile-radio {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  opacity: 0;
  pointer-events: none;
}

.tile-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
