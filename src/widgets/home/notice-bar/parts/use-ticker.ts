import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { NoticeBarProps } from '../types'

/**
 * 公告与搜索各样式共用的播报轮换：多于一条时每隔 interval 毫秒切到下一条，页面不可见时不切换。
 * 返回当前显示的一条；切换动画由各样式自己用 <Transition> 实现。
 */
export function useTicker(
  props: Readonly<Required<Pick<NoticeBarProps, 'messages' | 'interval'>>>,
) {
  const index = ref(0)
  const current = computed(() => props.messages[index.value % Math.max(props.messages.length, 1)])
  let timer: number | undefined

  function start() {
    window.clearInterval(timer)
    index.value = 0
    if (props.messages.length < 2 || props.interval <= 0) return
    timer = window.setInterval(() => {
      if (!document.hidden) index.value = (index.value + 1) % props.messages.length
    }, props.interval)
  }

  onMounted(start)
  onBeforeUnmount(() => window.clearInterval(timer))
  watch(() => [props.messages, props.interval], start)

  return { current }
}
