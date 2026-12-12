<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

/**
 * 页面布局面板中的一行：部件 / 模块名、当前样式摘要，行尾的箭头表示可以在右侧一栏展开。
 * 首页模块（传了 index）另有勾选框、编号和上移下移按钮。
 * 点击行（勾选框和按钮除外）发出 open，由上层决定展开还是收起；其余修改也都通过事件交给上层。
 */
const props = defineProps<{
  title: string
  /** 行右侧的摘要（当前样式 / 布局），不传则不显示 */
  summary?: string
  /** 首页模块是否显示；公共部件不传 */
  enabled?: boolean
  /** 首页模块在所在列表中的位置，用于编号和判断能否上移下移；公共部件不传 */
  index?: number
  count?: number
  /** 是否有可以展开的内容，决定是否显示箭头 */
  expandable: boolean
  /** 当前能否展开（未勾选的模块不能展开） */
  canOpen: boolean
  /** 是否已在右侧展开 */
  open: boolean
  /** 模块组：名称加粗 */
  group?: boolean
}>()

const emit = defineEmits<{
  /** keyboard：是否通过键盘（箭头按钮上的 Enter / 空格）触发 */
  open: [keyboard: boolean]
  toggle: [enabled: boolean]
  move: [offset: number]
}>()

const { t } = useI18n()

const isModule = computed(() => props.index !== undefined)

function onClick(event: MouseEvent) {
  if (props.canOpen || props.open) emit('open', event.detail === 0)
}
</script>

<template>
  <li class="row" :class="{ 'is-off': enabled === false, 'is-group': group, 'is-open': open }">
    <div class="row-header" :class="{ 'is-clickable': canOpen }" @click="onClick">
      <template v-if="isModule">
        <input
          class="checkbox"
          type="checkbox"
          :checked="enabled"
          :aria-label="title"
          @click.stop
          @change="emit('toggle', ($event.target as HTMLInputElement).checked)"
        />
        <span class="index">{{ (index ?? 0) + 1 }}</span>
      </template>
      <span class="row-title">{{ title }}</span>
      <span v-if="summary" class="row-value">{{ summary }}</span>
      <div v-if="isModule" class="actions">
        <button
          type="button"
          class="icon-button"
          :title="t('shell.moveUp')"
          :aria-label="t('shell.moveUp')"
          :disabled="index === 0"
          @click.stop="emit('move', -1)"
        >
          ↑
        </button>
        <button
          type="button"
          class="icon-button"
          :title="t('shell.moveDown')"
          :aria-label="t('shell.moveDown')"
          :disabled="index === (count ?? 0) - 1"
          @click.stop="emit('move', 1)"
        >
          ↓
        </button>
      </div>
      <!-- 箭头没有自己的点击处理，点击冒泡到整行；没有可展开内容的模块留出同样的位置，让各行按钮对齐 -->
      <button
        v-if="expandable"
        type="button"
        class="chevron-button"
        :disabled="!canOpen"
        :aria-expanded="open"
        :aria-label="title"
      >
        <span class="chevron" aria-hidden="true" />
      </button>
      <span v-else-if="isModule" class="chevron-button is-placeholder" aria-hidden="true" />
    </div>
  </li>
</template>

<style scoped lang="less">
.row {
  border: 1px solid var(--ep-color-border-default);
  border-radius: 8px;
  transition: border-color 0.2s;

  /* 已在右侧展开：副色系描边（外壳选中态约定见 AGENTS.md「主题作用范围」） */
  &.is-open {
    border-color: var(--ep-secondary-secondary-500);
  }

  /* 模块组：组名加粗 */
  &.is-group .row-title {
    font-weight: 600;
  }

  /* 未勾选：整项变暗；悬停或聚焦时稍微提亮，提示仍可操作 */
  &.is-off {
    background: var(--ep-color-background-fill-surface-lowered);
    opacity: 0.5;
    transition: opacity 0.2s;

    &:hover,
    &:focus-within {
      opacity: 0.8;
    }
  }
}

.row-header {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  padding: 6px 8px;
  user-select: none;

  &.is-clickable {
    cursor: pointer;
  }
}

.checkbox {
  flex: none;
  margin: 0;
  accent-color: var(--ep-color-text-default);
  cursor: pointer;
}

.index {
  flex: none;
  width: 14px;
  font-size: 10px;
  text-align: center;
  color: var(--ep-color-text-weak);
}

.row-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  font-size: 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.row-value {
  flex: none;
  max-width: 50%;
  overflow: hidden;
  font-size: 10px;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ep-color-text-weak);
}

.actions {
  display: flex;
  flex: none;
  gap: 2px;
}

.icon-button {
  width: 20px;
  height: 20px;
  padding: 0;
  border: 1px solid var(--ep-color-border-default);
  border-radius: 5px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 10px;
  line-height: 1;
  cursor: pointer;
  transition: border-color 0.2s;

  &:hover:not(:disabled) {
    border-color: var(--ep-color-text-weak);
  }

  &:disabled {
    opacity: 0.35;
    cursor: default;
  }
}

/* 行尾的箭头：指向右侧一栏，展开时变为副色系 */
.chevron-button {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ep-color-text-weak);
  cursor: pointer;

  &:disabled {
    opacity: 0.35;
    cursor: default;
  }

  &:focus-visible {
    outline: 2px solid var(--ep-color-text-weak);
    outline-offset: 1px;
  }

  &[aria-expanded='true'] {
    color: var(--ep-secondary-secondary-500);
  }

  &.is-placeholder {
    cursor: default;
  }
}

.chevron {
  width: 7px;
  height: 7px;
  margin-right: 3px;
  border-right: 1.5px solid currentcolor;
  border-bottom: 1.5px solid currentcolor;
  transform: rotate(-45deg);
}
</style>
