<script setup lang="ts">
import { useId } from 'vue'

/**
 * 开关面板：标题 + 一个开关，右侧开关打开 / 关闭时显示对应的说明文字。
 * 用于预览部件在两种状态下的视图，如登录状态（已登录 / 未登录）、分类导航（厂商分类 / 游戏分类）。
 * 位于应用外壳（.page 之外），跟随当前主题，直接使用 --ep- 语义变量。
 */
defineProps<{
  /** 面板标题 */
  title: string
  /** 开关打开时显示的说明 */
  onLabel: string
  /** 开关关闭时显示的说明 */
  offLabel: string
}>()

const checked = defineModel<boolean>({ required: true })

const titleId = useId()
</script>

<template>
  <div class="toggle-switcher">
    <span :id="titleId" class="title">{{ title }}</span>
    <label class="option">
      <span class="label">{{ checked ? onLabel : offLabel }}</span>
      <input
        v-model="checked"
        class="switch"
        type="checkbox"
        role="switch"
        :aria-labelledby="titleId"
      />
    </label>
  </div>
</template>

<style scoped>
.toggle-switcher {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  padding: 16px;
  border: 1px solid var(--ep-color-border-default);
  border-radius: 12px;
  background: var(--ep-color-background-fill-surface-raised-l1);
  color: var(--ep-color-text-default);
}

.title {
  margin-bottom: 4px;
  font-size: 11px;
  color: var(--ep-color-text-weak);
}

.option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 10px;
  border: 1px solid var(--ep-color-border-default);
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
  transition: border-color 0.2s;
}

.option:hover {
  border-color: var(--ep-color-text-weak);
}

.label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 开关：副色系（见 AGENTS.md「主题作用范围」）。轨道关闭时为副色 40% 透明，打开时为副色（与左侧面板选中项一致），白色圆点移到右侧 */
.switch {
  position: relative;
  flex: none;
  width: 36px;
  height: 20px;
  margin: 0;
  border-radius: 10px;
  background: var(--ep-secondary-secondary-opacity);
  cursor: pointer;
  appearance: none;
  transition: background-color 0.2s;
}

.switch::before {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--ep-neutral-white-white-100);
  box-shadow: 0 1px 2px var(--ep-neutral-black-black-20);
  content: '';
  transition: transform 0.2s;
}

.switch:checked {
  background: var(--ep-secondary-secondary-500);
}

.switch:checked::before {
  transform: translateX(16px);
}

.switch:focus-visible {
  outline: 2px solid var(--ep-color-text-weak);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .switch,
  .switch::before {
    transition: none;
  }
}
</style>
