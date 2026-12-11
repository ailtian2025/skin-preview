import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { BannerCarouselProps } from '../types'

/**
 * 主轮播各样式共用的交互：左右滑动切换、自动播放、当前页。
 * 多于一张时自动播放；手指按住或鼠标悬停时暂停（由使用方把 paused 绑定到事件上），页面不可见时不切换；
 * 系统开启「减少动态效果」时不自动播放。只包含组件内部的界面状态。
 */
export function useCarousel(
  props: Readonly<Required<Pick<BannerCarouselProps, 'slides' | 'interval'>>>,
) {
  const track = ref<HTMLElement>()
  const active = ref(0)
  const paused = ref(false)
  let timer: number | undefined

  function goTo(index: number) {
    const el = track.value
    if (el) el.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' })
  }

  function onScroll() {
    const el = track.value
    if (el && el.clientWidth) active.value = Math.round(el.scrollLeft / el.clientWidth)
  }

  function stop() {
    window.clearInterval(timer)
    timer = undefined
  }

  function start() {
    stop()
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (props.slides.length < 2 || props.interval <= 0 || reduceMotion) return
    timer = window.setInterval(() => {
      if (!paused.value && !document.hidden) goTo((active.value + 1) % props.slides.length)
    }, props.interval)
  }

  onMounted(start)
  onBeforeUnmount(stop)
  watch(() => [props.slides.length, props.interval], start)

  return { track, active, paused, onScroll }
}
