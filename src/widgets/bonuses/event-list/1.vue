<script setup lang="ts">
import IconClock from '@/components/icons/IconClock.vue'
import type { EventListEmits, EventListProps } from './types'

/**
 * 优惠页活动列表 · 样式 1（Figma：活动页的「活动图」卡片）。
 * 每个活动一张卡片：上面是 banner 图和宣传文字，下面是活动名称、截止时间和状态按钮；有未读内容时右上角显示红点。
 */
defineProps<EventListProps>()
const emit = defineEmits<EventListEmits>()
</script>

<template>
  <ul class="event-list">
    <li v-for="event in events" :key="event.key">
      <button type="button" class="event" @click="emit('select', event.key)">
        <span class="banner">
          <img class="banner-image" :src="event.image" alt="" />
          <span v-if="event.headline?.length" class="headline">
            <span v-for="(line, index) in event.headline" :key="index">{{ line }}</span>
          </span>
        </span>
        <span class="info">
          <span class="text">
            <span class="title">{{ event.title }}</span>
            <span class="deadline">
              <IconClock class="deadline-icon" />
              <span class="deadline-text">{{ event.deadline }}</span>
            </span>
          </span>
          <span class="action" :class="{ 'is-ended': event.ended }">{{ event.action }}</span>
        </span>
        <span v-if="event.unread" class="unread" aria-hidden="true" />
      </button>
    </li>
  </ul>
</template>

<style scoped lang="less">
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.event-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 0;
  padding: 25px 12px 16px;
  list-style: none;
}

.event {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ep-border-radius-m);
  background: var(--ep-color-background-fill-surface-lowered);
  color: var(--ep-color-text-default);
  font: inherit;
  text-align: left;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &:focus-visible {
    outline: 2px solid var(--ep-color-border-selected);
    outline-offset: 2px;
  }
}

/* banner：图片按宽度铺满、顶部对齐，超出 120 高的部分裁掉 */
.banner {
  position: relative;
  display: block;
  height: 120px;
  overflow: hidden;
  border-radius: var(--ep-border-radius-m) var(--ep-border-radius-m) 0 0;
}

.banner-image {
  display: block;
  width: 100%;
}

.headline {
  position: absolute;
  top: 20px;
  left: 19px;
  display: flex;
  flex-direction: column;
  max-width: 55%;
  color: var(--ep-color-text-highlight-white);
  font-size: var(--ep-font-size-xl);
  line-height: 1.35;

  /* 全局样式给每个元素都设了字重，字重写在每一行上 */
  > span {
    font-weight: var(--ep-font-weight-bold);
  }
}

.info {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 58px;
  padding: 0 12px 0 13.5px;
}

.text {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  align-self: flex-start;
  padding-top: 8px;
}

.title,
.deadline-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.title {
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
}

.deadline {
  display: flex;
  align-items: center;
  gap: 2.25px;
  min-width: 0;
  color: var(--ep-color-text-weaker);
  font-size: var(--ep-font-size-s);
  line-height: 1.5;
}

.deadline-icon {
  flex: none;
  font-size: 16px;
  color: var(--ep-color-icon-weaker);
}

.action {
  display: flex;
  flex: none;
  align-items: center;
  height: 32px;
  padding: 6px 10px;
  border-radius: var(--ep-border-radius-s);
  background: var(--ep-color-background-fill-surface-raised-l1);
  color: var(--ep-color-text-brand-primary);
  font-size: var(--ep-font-size-s);
  font-weight: var(--ep-font-weight-medium);
  line-height: 1.5;
  white-space: nowrap;

  &.is-ended {
    color: var(--ep-color-text-weakest);
  }
}

/* 提示红点：实心小圆 + 半透明的扩散圈 */
.unread {
  position: absolute;
  top: -6.5px;
  right: -6px;
  width: 18px;
  height: 18px;

  &::before,
  &::after {
    content: '';
    position: absolute;
    border-radius: var(--ep-border-radius-infinity);
    background: var(--ep-color-icon-tips);
  }

  &::before {
    inset: 1.8px;
    opacity: 0.3;
  }

  &::after {
    inset: 5.4px;
  }
}
</style>
