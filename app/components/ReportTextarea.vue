<template>
  <div class="report-textarea-container w-full h-full">
    <label v-if="label">{{ label }}</label>
    <UTextarea 
      :placeholder="placeholder || 'Text Area'" 
      class="w-full h-full"
      :rows="5"
      :ui="{ base: 'h-full' }"
    />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label?: string,
  placeholder?: string
}>()
</script>

<style scoped>
.report-textarea-container {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}
</style>
