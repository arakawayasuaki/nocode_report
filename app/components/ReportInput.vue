<template>
  <div class="report-input-container w-full h-full">
    <label v-if="label">{{ label }}</label>
    <UInput 
      type="text" 
      :placeholder="placeholder || 'Text Input'" 
      class="w-full"
      :ui="{ base: 'w-full' }"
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
.report-input-container {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}
</style>
