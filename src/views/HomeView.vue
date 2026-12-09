<script setup lang="ts">
import TheWelcome from '@/features/home/TheWelcome.vue'

const openReadmeInEditor = () => fetch('/__open-in-editor?file=README.md')
</script>

<template>
  <main>
    <TheWelcome @open-readme="openReadmeInEditor" />
  </main>
</template>
