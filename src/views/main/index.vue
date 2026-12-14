<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import { usePageLayoutStore } from '@/stores/page-layout'
import { useLayoutPreviewStore } from '@/stores/layout-preview'
import MainFeature from '@/features/main/index.vue'

const route = useRoute()
const router = useRouter()
const pageLayout = usePageLayoutStore()

const active = computed(() => String(route.name ?? ''))

/** 左侧面板中底部导航各样式的缩略图 */
const layoutPreview = useLayoutPreviewStore()
const tabBarPreviews = computed(() =>
  layoutPreview.previews.flatMap((preview) =>
    preview.section === 'layout' && preview.id === 'tabBar'
      ? [
          {
            target: preview.target,
            tabBar: { ...pageLayout.layout.tabBar, variant: preview.variant },
          },
        ]
      : [],
  ),
)

function onSelect(name: string) {
  if (name !== route.name) router.push({ name })
}
</script>

<template>
  <MainFeature
    :active="active"
    :tab-bar="pageLayout.layout.tabBar"
    :tab-bar-previews="tabBarPreviews"
    @select="onSelect"
  >
    <RouterView />
  </MainFeature>
</template>
