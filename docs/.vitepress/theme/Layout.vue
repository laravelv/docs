<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
</script>

<template>
  <DefaultTheme.Layout>
    <template #doc-footer-before>
      <PageFeedback />
    </template>
  </DefaultTheme.Layout>
</template>
