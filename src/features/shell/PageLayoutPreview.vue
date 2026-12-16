<script lang="ts">
/** 缩略图格子的 data-layout-preview 属性值：name 为所在一栏的单选框前缀（在页面内唯一），variant 为样式编号 */
export const previewKey = (name: string, value: number | string) => `${name}:${value}`

/** 缩略图格子的选择器：页面的 features 用 <Teleport :to> 把部件渲染进这个格子 */
export const previewSelector = (name: string, value: number | string) =>
  `[data-layout-preview="${previewKey(name, value)}"]`
</script>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'

/**
 * 页面布局面板中样式选项的缩略图：一个空的格子，部件由页面自己渲染进来（Teleport），用的是页面的真实数据。
 * 格子内按内容区的宽度（设计稿 390）排版，再等比缩小到格子的宽度；超出最大高度的部分裁掉。
 * 缩略图只用来看，不能点击或聚焦（inert），点击落在外层的选项上。
 * 页面没有渲染进来时（如当前不在首页）显示默认插槽（样式名称），代替空白的格子。
 */
defineProps<{
  /** 格子的标识，见 previewKey() */
  previewId: string
}>()

const box = useTemplateRef<HTMLElement>('box')
const stage = useTemplateRef<HTMLElement>('stage')
const scale = ref(0)
const height = ref(0)

let observer: ResizeObserver | undefined

/** transform 不影响布局尺寸：stage 的 offsetWidth / offsetHeight 是缩小前的尺寸 */
function measure() {
  if (!box.value || !stage.value) return
  const width = stage.value.offsetWidth
  scale.value = width ? box.value.clientWidth / width : 0
  height.value = stage.value.offsetHeight * scale.value
}

onMounted(() => {
  observer = new ResizeObserver(measure)
  if (box.value) observer.observe(box.value)
  if (stage.value) observer.observe(stage.value)
  measure()
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <!-- 行内样式是测量出的实际像素，不需要换算 -->
  <span
    ref="box"
    class="preview"
    :style="height ? { height: `${height}px` } : undefined"
    inert
    aria-hidden="true"
  >
    <slot v-if="!height" />
    <span
      ref="stage"
      class="stage"
      :data-layout-preview="previewId"
      :style="{ transform: `scale(${scale})` }"
    />
  </span>
</template>

<style scoped lang="less">
.preview {
  position: relative;
  display: block;
  max-height: 150px;
  overflow: hidden;
  border-radius: 3px;
  text-align: center;
  pointer-events: none;
}

/* 与内容区 .page 同宽，部件按页面上的尺寸排版 */
.stage {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 390px;
  transform-origin: 0 0;
}
</style>
