<script setup lang="ts">
import { useI18n } from 'vue-i18n'

/**
 * 主题切换面板：单选列表，显示主题名称和主色调色块；右侧面板按明暗分组，每组一个面板，
 * 各面板的单选框同属一组（name 相同），整页只会选中一个主题。
 * 位于应用外壳（.page 之外），跟随当前主题，直接使用 --ep- 语义变量；
 * 色块通过 data-theme 取对应主题的主色，颜色只在主题 CSS 中维护一份。
 */
defineProps<{
  /** 面板标题，已翻译（如「暗色主题」） */
  title: string
  /** 本组的主题；为空时显示「暂无」 */
  themes: ReadonlyArray<{ name: string; label: string }>
}>()

const selected = defineModel<string>({ required: true })

const { t } = useI18n()
</script>

<template>
  <fieldset class="theme-switcher">
    <legend class="title">{{ title }}</legend>

    <p v-if="!themes.length" class="empty">{{ t('shell.themeEmpty') }}</p>

    <label
      v-for="theme in themes"
      :key="theme.name"
      class="option"
      :class="{ 'is-selected': selected === theme.name }"
    >
      <input v-model="selected" class="radio" type="radio" name="theme" :value="theme.name" />
      <span class="swatch" :data-theme="theme.name" aria-hidden="true"></span>
      <span class="label">{{ theme.label }}</span>
    </label>
  </fieldset>
</template>

<style scoped>
.theme-switcher {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 8px;
  border: 1px solid var(--ep-color-border-default);
  border-radius: 12px;
  background: var(--ep-color-background-fill-surface-raised-l1);
  color: var(--ep-color-text-default);
}

.title {
  float: left;
  width: 100%;
  margin-bottom: 4px;
  padding: 0;
  font-size: 11px;
  color: var(--ep-color-text-weak);
}

.empty {
  margin: 0;
  font-size: 12px;
  color: var(--ep-color-text-weak);
}

.option {
  display: flex;
  align-items: center;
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

/* 选中：选中色描边和文字，和左侧面板的选中项一致（见 AGENTS.md「主题作用范围」） */
.option.is-selected {
  border-color: var(--ep-color-border-selected);
  color: var(--ep-color-text-selected);
  font-weight: 600;
}

.option:has(.radio:focus-visible) {
  outline: 2px solid var(--ep-color-text-weak);
  outline-offset: 2px;
}

.radio {
  flex: none;
  margin: 0;
  accent-color: var(--ep-color-border-selected);
}

/* 主色调：在色块上应用对应主题，读取该主题的主色 */
.swatch {
  flex: none;
  width: 20px;
  height: 20px;
  border: 1px solid var(--ep-color-border-default);
  border-radius: 50%;
  background: var(--ep-color-background-fill-active-primary);
}

.label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
