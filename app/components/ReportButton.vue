<template>
  <div class="report-button-container w-full h-full">
    <UButton block color="primary" variant="solid" class="w-full h-full flex justify-center items-center">{{ label || 'Button' }}</UButton>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label?: string
}>()
</script>

<style scoped>
.report-button-container {
    /* padding removed to allow full Fill */
}
</style>
