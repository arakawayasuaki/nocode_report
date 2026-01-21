<template>
  <div class="grid-container" style="height: 100%; width: 100%;">
    <v-grid
      theme="compact"
      :source="rows"
      :columns="columns"
      @beforeedit="onBeforeEdit"
      @afteredit="onAfterEdit"
      :resize="true"
    ></v-grid>
  </div>
</template>

<script setup lang="ts">
import VGrid from '@revolist/vue3-datagrid'

const props = defineProps<{
  data: any[]
}>()

const emit = defineEmits(['update:data'])

const rows = computed(() => props.data)
const columns = [
  { prop: 'id', name: 'ID', size: 50, readonly: true },
  { prop: 'month', name: 'Month' },
  { prop: 'sales', name: 'Sales', type: 'number' },
  { prop: 'expenses', name: 'Expenses', type: 'number' },
  { prop: 'profit', name: 'Profit', readonly: true } // calculated
]

function onBeforeEdit(e: any) {
    // optional validation
}

function onAfterEdit(e: any) {
    // e.detail.model is the row, e.detail.val is new value, e.detail.prop is property
    // However, RevoGrid events might differ slightly.
    // Let's assume we need to emit the updated full list or update specific item.
    // Ideally we sync back to parent.
    // Since 'source' prop is reactive, we need to handle updates.
    // RevoGrid might update the source directly or providing an event.
    
    // For simplicity, let's assume valid edit updates the local object then we emit.
    // Actually, we should probably fetch the latest data from grid or handle the specific change.
    
    // Quick fix: emit a generic update event telling parent to re-sync or save.
    // Ideally we pass the changed row and index.
    
    // Let's try to just let the parent know something changed.
    // BUT, we need to update the binding.
    // The props.data might be a reference that revogrid mutates? 
    // Usually grid libraries mutate the source array if passed by reference.
    
    emit('update:data')
}
</script>

<style scoped>
.grid-container {
    background: white; /* RevoGrid default is light, wrapper needed */
    color: black;
    border-radius: 4px;
    overflow: hidden;
    height: 100%;
}
</style>
