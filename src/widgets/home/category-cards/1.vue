<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch, nextTick } from 'vue'
import IconGamepad from '@/components/icons/IconGamepad.vue'
import IconJoystick from '@/components/icons/IconJoystick.vue'
import IconChevronLeft from '@/components/icons/IconChevronLeft.vue'
import tab1 from './assets/slant-tab-1.webp'
import tab2 from './assets/slant-tab-2.webp'
import tab3 from './assets/slant-tab-3.webp'
import tab4 from './assets/slant-tab-4.webp'
import type { CategoryCardsEmits, CategoryCardsProps } from './types'

/**
 * 分类卡片 · 样式 1 标题式（金辉绿设计稿「游戏盒子」：游戏分类「Categorias」390 × 122，厂商分类「Provedores」390 × 132）。
 * 上方标题栏：图标 + 标题，右侧左右翻页箭头（到头时变暗不可点）；下方一行卡片，超出宽度时可以左右滑动或用箭头翻页。
 * - layout 为 tab：斜切标签 96 × 42，名称在左、插图（分类的 icon）在右，
 *   底色按位置依次为红、橙、绿、蓝（底图为固定配色，各主题相同）；
 * - layout 为 tile：直角卡片 120 × 52，间距 12，背景图（image）铺满，左侧居中放标志（logo），
 *   没有标志时显示名称；没有背景图时用表面色底，插图放在右侧。
 * 只负责显示：点击发出 select。
 */
const props = withDefaults(defineProps<CategoryCardsProps>(), {
  layout: 'tab',
  icon: 'gamepad',
})

const emit = defineEmits<CategoryCardsEmits>()

const TABS = [tab1, tab2, tab3, tab4]

const track = ref<HTMLElement>()
const canPrev = ref(false)
const canNext = ref(false)

function update() {
  const el = track.value
  if (!el) return
  canPrev.value = el.scrollLeft > 1
  canNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 1
}

function page(direction: 1 | -1) {
  const el = track.value
  if (el) el.scrollBy({ left: direction * el.clientWidth, behavior: 'smooth' })
}

let observer: ResizeObserver | undefined

onMounted(() => {
  update()
  observer = new ResizeObserver(update)
  if (track.value) observer.observe(track.value)
})
onBeforeUnmount(() => observer?.disconnect())
watch(
  () => props.items,
  () => nextTick(update),
)
// 切换卡片形状时卡片行是新的元素，改为监听新元素
watch(track, (el, old) => {
  if (old) observer?.unobserve(old)
  if (el) observer?.observe(el)
  update()
})
</script>

<template>
  <section class="category-cards">
    <div class="header">
      <span class="glow-line" aria-hidden="true"></span>
      <span class="heading">
        <IconJoystick v-if="icon === 'joystick'" class="heading-icon" />
        <IconGamepad v-else class="heading-icon" />
        <span v-if="title" class="title">{{ title }}</span>
      </span>
      <span class="pager">
        <button
          type="button"
          class="pager-button"
          :aria-label="prevLabel"
          :disabled="!canPrev"
          @click="page(-1)"
        >
          <IconChevronLeft class="pager-icon" />
        </button>
        <button
          type="button"
          class="pager-button"
          :aria-label="nextLabel"
          :disabled="!canNext"
          @click="page(1)"
        >
          <IconChevronLeft class="pager-icon is-next" />
        </button>
      </span>
    </div>

    <div v-if="layout === 'tile'" ref="track" class="track tiles" @scroll.passive="update">
      <button
        v-for="item in items"
        :key="item.key"
        type="button"
        class="tile"
        :aria-label="item.logo ? item.label : undefined"
        @click="emit('select', item.key)"
      >
        <img v-if="item.image" class="tile-image" :src="item.image" alt="" />
        <img v-else class="tile-art" :src="item.icon" alt="" />
        <img v-if="item.logo" class="tile-logo" :src="item.logo" alt="" />
        <span v-else class="tile-label">{{ item.label }}</span>
      </button>
    </div>

    <div v-else ref="track" class="track tabs" @scroll.passive="update">
      <button
        v-for="(item, index) in items"
        :key="item.key"
        type="button"
        class="tab"
        :class="{ 'is-first': index === 0 }"
        @click="emit('select', item.key)"
      >
        <img class="tab-bg" :src="TABS[index % TABS.length]" alt="" />
        <span class="label">{{ item.label }}</span>
        <img class="art" :src="item.icon" alt="" />
      </button>
    </div>
  </section>
</template>

<style scoped>
/* 尺寸按 Figma 设计稿书写，构建时换算为 rem 随屏幕缩放 */
.category-cards {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 24px;
  padding-bottom: 18px;
  background: var(--ep-color-background-fill-surface-raised-l1);
}

button {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

/* ===== 标题栏 ===== */
.header {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 50px;
  padding: 1px 12px 0 11px;
  border-bottom: 1px solid var(--ep-color-border-default);
}

/* 左上角一条两端渐隐的主色细线 */
.glow-line {
  position: absolute;
  top: 0;
  left: 19px;
  width: 104px;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--ep-color-background-fill-glow-primary-opacity-100),
    transparent
  );
}

.heading {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}

.heading-icon {
  flex: none;
  font-size: 32px;
  color: var(--ep-color-icon-brand-primary);
}

.title {
  overflow: hidden;
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-xl);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pager {
  display: flex;
  flex: none;
  gap: 15px;
}

.pager-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 20px;
  border-radius: var(--ep-border-radius-infinity);
  background: var(--ep-color-icon-brand-secondary);
  color: var(--ep-color-icon-inverse);
}

.pager-button:disabled {
  opacity: 0.4;
  cursor: default;
}

/* 设计稿箭头 14 × 14 切图中折线高 9.5，IconChevronLeft 在 1em 中高 0.5em，放大到 19 后一致 */
.pager-icon {
  font-size: 19px;
}

.pager-icon.is-next {
  transform: rotate(180deg);
}

/* ===== 卡片行 ===== */
.track {
  display: flex;
  padding: 0 12px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
}

.track::-webkit-scrollbar {
  display: none;
}

/* ===== 斜切标签（layout: tab） ===== */

/* 相邻标签的斜边互相叠 3 */
.tab {
  position: relative;
  flex: none;
  width: 96px;
  height: 42px;
  scroll-snap-align: start;
  scroll-margin-left: 12px;
}

.tab + .tab {
  margin-left: -3px;
}

.tab-bg {
  position: absolute;
  inset: 0;
  width: 96px;
  height: 42px;
  pointer-events: none;
}

/* 名称在左侧；放不下时均衡地折成两行，单个长词可以被右侧插图压住一部分（与设计稿一致） */
.label {
  position: absolute;
  top: 50%;
  left: 14px;
  display: -webkit-box;
  max-width: 52px;
  text-wrap: balance;
  overflow: hidden;
  color: var(--ep-color-text-default);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.2;
  text-align: left;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  transform: translateY(-50%);
}

.is-first .label {
  left: 8px;
}

.art {
  position: absolute;
  top: 0;
  right: 0;
  width: 42px;
  height: 42px;
  pointer-events: none;
}

/* ===== 直角卡片（layout: tile） ===== */
.tiles {
  gap: 12px;
}

.tile {
  position: relative;
  flex: none;
  width: 120px;
  height: 52px;
  overflow: hidden;
  background: var(--ep-color-background-fill-surface-raised-l2);
  scroll-snap-align: start;
  scroll-margin-left: 12px;
}

.tile-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  user-select: none;
}

/* 没有背景图时，分类的插图放在右侧 */
.tile-art {
  position: absolute;
  top: 50%;
  right: 6px;
  width: 42px;
  height: 42px;
  transform: translateY(-50%);
  pointer-events: none;
}

.tile-logo {
  position: absolute;
  top: 50%;
  left: 8px;
  width: 32px;
  height: 32px;
  transform: translateY(-50%);
  pointer-events: none;
}

.tile-label {
  position: absolute;
  top: 50%;
  left: 8px;
  display: -webkit-box;
  max-width: 64px;
  overflow: hidden;
  color: var(--ep-color-text-highlight-white);
  font-size: var(--ep-font-size-m);
  font-weight: var(--ep-font-weight-bold);
  line-height: 1.2;
  text-align: left;
  overflow-wrap: anywhere;
  transform: translateY(-50%);
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  pointer-events: none;
}

button:focus-visible {
  outline: 2px solid var(--ep-color-border-selected);
  outline-offset: 2px;
}
</style>
