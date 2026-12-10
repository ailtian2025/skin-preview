<script setup lang="ts">
import type { FooterContactEmits, FooterContactProps } from './types'

/**
 * 页脚联系方式 · 样式 1（Figma：首页「底部信息」顶部，两栏）。
 * 左栏社交账号（可点击），右栏认证标志（只做展示）。
 */
defineProps<FooterContactProps>()
const emit = defineEmits<FooterContactEmits>()
</script>

<template>
  <section class="footer-contact">
    <div class="column">
      <h2 class="title">{{ contactTitle }}</h2>
      <ul class="icons">
        <li v-for="item in socials" :key="item.key">
          <button
            type="button"
            class="social"
            :aria-label="item.name"
            @click="emit('select-social', item.key)"
          >
            <img class="social-icon" :src="item.icon" alt="" />
          </button>
        </li>
      </ul>
    </div>
    <div class="column">
      <h2 class="title">{{ certificationTitle }}</h2>
      <ul class="icons">
        <li v-for="item in certifications" :key="item.key">
          <img class="certification" :src="item.icon" :alt="item.name" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
/* 两栏左对齐到 26 和 255，与下方牌照说明的左边对齐 */
/* 页脚各部件自带页脚底色，上下排在一起时连成一整块 */
.footer-contact {
  display: flex;
  gap: 95.2px;
  padding: 13px 0 0 26px;
  background: var(--ep-color-background-fill-surface-raised-l1);
}

.column {
  flex: 0 0 133.8px;
  min-width: 0;
}

.title {
  margin: 0;
  overflow: hidden;
  color: var(--ep-color-text-brand-primary);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-regular);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.icons {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 7.042px;
  min-height: 50px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.icons li {
  display: flex;
}

.social {
  display: flex;
  padding: 0;
  border: 0;
  border-radius: var(--ep-border-radius-infinity);
  background: none;
  cursor: pointer;
}

.social:focus-visible {
  outline: 2px solid var(--ep-color-border-highlight-white);
  outline-offset: 1px;
}

.social-icon {
  width: 28px;
  height: 28px;
}

/* 认证标志统一按 24 高显示，宽度随图片比例 */
.certification {
  width: auto;
  height: 24px;
}
</style>
