<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import PageLayoutPreview, { previewKey } from '@/features/shell/PageLayoutPreview.vue'

/**
 * 页面布局面板中展开的一栏：标题和收起按钮，下面是样式选项，部件有多种布局时再列出布局选项，
 * 能调宽度时再显示宽度滑条（进度条样式，每一档一个刻度）。
 * 样式选项只显示缩略图（格子的选择器见 previewSelector(name, 样式编号)，由页面把部件渲染进来），
 * 样式名称（如「样式 1」）只给读屏用；页面没有渲染缩略图时才显示名称。
 * 默认插槽放在选项下面（如模块组的组内模块列表）。选择和收起都通过事件交给上层。
 * embedded 时直接嵌在列表里（如第一栏中的抽屉配置）：没有卡片外框和标题栏，title 只用作无障碍名称。
 */
const props = defineProps<{
  title: string
  /** 单选框 name 的前缀，在页面内唯一 */
  name: string
  variant?: number
  variants?: ReadonlyArray<{ value: number; label: string }>
  layout?: string
  layouts?: ReadonlyArray<{ value: string; label: string }>
  state?: string
  states?: ReadonlyArray<{ value: string; label: string }>
  /** 当前宽度（百分比）；不传则不显示宽度滑条 */
  width?: number
  /** 宽度的范围和档位 */
  widthRange?: { min: number; max: number; step: number }
  /** 宽度的显示文字（如 60%），不传时显示数字加 % */
  formatWidth?: (width: number) => string
  /** 嵌在列表里显示：不画卡片外框，不显示标题和收起按钮 */
  embedded?: boolean
}>()

const emit = defineEmits<{
  variant: [variant: number]
  layout: [layout: string]
  state: [state: string]
  width: [width: number]
  close: []
}>()

const { t } = useI18n()

/** 宽度滑条：当前值的显示文字、已填充的比例（0 ~ 1）和每一档的刻度 */
const slider = computed(() => {
  const { width, widthRange: range } = props
  if (width === undefined || !range || range.max <= range.min) return undefined
  const ratio = (value: number) => (value - range.min) / (range.max - range.min)
  const count = Math.floor((range.max - range.min) / range.step)
  return {
    label: props.formatWidth?.(width) ?? `${width}%`,
    fill: ratio(width),
    ticks: Array.from({ length: count + 1 }, (_, index) => {
      const value = range.min + index * range.step
      return { value, position: ratio(value), filled: value <= width }
    }),
  }
})

function onWidthInput(event: Event) {
  emit('width', Number((event.target as HTMLInputElement).value))
}
</script>

<template>
  <section class="panel" :class="{ 'is-embedded': embedded }" :aria-label="title">
    <header v-if="!embedded" class="header">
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
    <div v-if="states?.length" class="tiles tiles-preview" role="radiogroup" :aria-label="title">
      <label
        v-for="option in states"
        :key="option.value"
        class="tile"
        :class="{ 'is-selected': state === option.value }"
      >
        <input
          class="tile-radio"
          type="radio"
          :name="`${name}-state`"
          :value="option.value"
          :checked="state === option.value"
          @change="emit('state', option.value)"
        />
        <span class="tile-label">{{ option.label }}</span>
        <PageLayoutPreview :preview-id="previewKey(name, option.value)" />
      </label>
    </div>
    <div v-if="slider && widthRange" class="width">
      <div class="width-header">
        <span class="caption">{{ t('shell.width') }}</span>
        <span class="width-value">{{ slider.label }}</span>
      </div>
      <!-- 刻度的位置按滑块圆心的移动范围计算（两端各让出半个滑块），与档位对齐；行内样式是比例，不需要换算 -->
      <div class="slider" :style="{ '--fill': slider.fill }">
        <input
          class="slider-input"
          type="range"
          :min="widthRange.min"
          :max="widthRange.max"
          :step="widthRange.step"
          :value="width"
          :aria-label="`${title} · ${t('shell.width')}`"
          :aria-valuetext="slider.label"
          @input="onWidthInput"
        />
        <span class="ticks" aria-hidden="true">
          <span
            v-for="tick in slider.ticks"
            :key="tick.value"
            class="tick"
            :class="{ 'is-filled': tick.filled }"
            :style="{ '--position': tick.position }"
          />
        </span>
      </div>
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

  /* 嵌在列表里：外框、内边距和滚动都交给所在的栏 */
  &.is-embedded {
    overflow: visible;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: none;
  }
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

/* ---- 宽度滑条：进度条样式，已选部分用选中色（与开关打开时的轨道一致），滑块是白色圆点 ---- */

@thumb: 12px;
@track: 4px;

.width {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.width-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.width-value {
  font-size: 11px;
  font-weight: 600;
  color: var(--ep-color-text-selected);
}

.slider {
  position: relative;
  height: 22px;
}

/* 轨道：按 --fill 分成已选（选中色）和未选（默认描边色）两段 */
.track() {
  height: @track;
  border-radius: (@track / 2);
  background: linear-gradient(
    to right,
    var(--ep-color-border-selected) calc(var(--fill) * 100%),
    var(--ep-color-border-default) calc(var(--fill) * 100%)
  );
}

.thumb() {
  width: @thumb;
  height: @thumb;
  border: 0;
  border-radius: 50%;
  background: var(--ep-neutral-white-white-100);
  box-shadow:
    0 0 0 2px var(--ep-color-border-selected),
    0 1px 3px var(--ep-neutral-black-black-30);
}

.slider-input {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: 14px;
  margin: 0;
  background: transparent;
  cursor: pointer;
  appearance: none;

  &::-webkit-slider-runnable-track {
    .track();
  }

  &::-moz-range-track {
    .track();
  }

  &::-webkit-slider-thumb {
    .thumb();
    margin-top: ((@track - @thumb) / 2);
    appearance: none;
  }

  &::-moz-range-thumb {
    .thumb();
  }

  &:focus-visible {
    outline: none;

    &::-webkit-slider-thumb {
      outline: 2px solid var(--ep-color-text-weak);
      outline-offset: 2px;
    }

    &::-moz-range-thumb {
      outline: 2px solid var(--ep-color-text-weak);
      outline-offset: 2px;
    }
  }
}

/* 刻度：轨道下方每一档一条短线，已选的档用选中色 */
.ticks {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 5px;
}

.tick {
  position: absolute;
  top: 0;
  left: calc((@thumb / 2) + (100% - @thumb) * var(--position));
  width: 1px;
  height: 100%;
  background: var(--ep-color-text-weaker);
  transform: translateX(-50%);

  &.is-filled {
    background: var(--ep-color-border-selected);
  }
}
</style>
