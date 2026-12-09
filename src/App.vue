<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="layout">
    <aside class="side side-left"></aside>
    <div class="page">
      <RouterView />
    </div>
    <aside class="side side-right"></aside>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  width: 100%;
  min-height: 100vh;
}

.side {
  flex: 1 1 0;
  min-width: 0;
}

.page {
  flex: 0 0 390px;
  width: 390px;
}
</style>
