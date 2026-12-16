<script setup lang="ts">
import plaque from '@/assets/agent-activity/heading-plaque.png'

defineProps<{ title: string; trim: string; trimVariant: 'chest' | 'envelope' | 'button' }>()
</script>

<template>
  <div class="section-heading" :class="trimVariant">
    <img class="trim" :src="trim" alt="" />
    <img class="plaque" :src="plaque" alt="" />
    <h2>{{ title }}</h2>
  </div>
</template>

<style scoped lang="less">
.section-heading {
  position: relative;
  display: grid;
  height: 55px;
  padding: 10px 45px 0;
  isolation: isolate;
  text-align: center;

  h2 {
    z-index: 1;
    align-self: start;
    color: var(--ep-color-text-highlight-white);
    font-size: var(--ep-font-size-m);
    font-weight: var(--ep-font-weight-bold);
    line-height: 23px;
    text-shadow:
      0 1px var(--ep-color-icon-tips),
      1px 0 var(--ep-color-icon-tips),
      -1px 0 var(--ep-color-icon-tips),
      0 -1px var(--ep-color-icon-tips);
  }
}

.trim,
.plaque {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  pointer-events: none;
}

.trim {
  top: 0;
  width: 390.306px;
  height: 68.8413px;
}

.envelope .trim {
  width: 391.401px;
}

.button .trim {
  width: 391.609px;
}

.plaque {
  top: 10px;
  width: 234px;
  height: 23px;
}
</style>
