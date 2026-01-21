<template>
  <div class="layout-container">
    <div class="sidebar">
      <div class="sidebar-title">Components</div>
      <!-- Source draggable: cloning is still useful for initial drag -->
      <div class="drag-source-list">
        <div 
            v-for="comp in availableComponents" 
            :key="comp.type"
            class="draggable-item"
            draggable="true"
            @dragstart="onDragStartNew($event, comp)"
        >
            {{ comp.label }}
        </div>
      </div>

      <div class="sidebar-title" style="margin-top: auto;">Actions</div>
      <UButton block color="neutral" variant="solid" @click="resetData">
        Regenerate Data
      </UButton>
    </div>

    <!-- Free-form Canvas -->
    <div class="main-content">
      <div 
        class="drop-zone"
        @dragover.prevent
        @drop="onDrop"
      >
        <div 
            v-for="(element, index) in reportComponents" 
            :key="element.id"
            class="report-component"
            :style="{ 
                position: 'absolute', 
                left: element.x + 'px', 
                top: element.y + 'px',
                width: element.width || '300px',
                height: element.height || 'auto'
            }"
            draggable="true"
            @dragstart="onDragStartExisting($event, index)"
        >
            <div class="component-controls" style="display: flex; gap: 4px; align-items: center;">
                <div class="width-controls" style="display: flex; background: #1e1e2e; border: 1px solid #3f3f46; border-radius: 4px; overflow: hidden;">
                    <button title="300px" @click="updateWidth(index, '300px')" style="width: auto; padding: 0 4px; border: none; border-right: 1px solid #3f3f46; background: transparent; color: white; cursor: pointer; font-size: 10px;">S</button>
                    <button title="500px" @click="updateWidth(index, '500px')" style="width: auto; padding: 0 4px; border: none; border-right: 1px solid #3f3f46; background: transparent; color: white; cursor: pointer; font-size: 10px;">M</button>
                    <button title="800px" @click="updateWidth(index, '800px')" style="width: auto; padding: 0 4px; border: none; background: transparent; color: white; cursor: pointer; font-size: 10px;">L</button>
                </div>
                <UButton
                    icon="i-heroicons-x-mark"
                    size="xs"
                    color="error"
                    variant="solid"
                    :ui="{ base: 'rounded-full' }"
                    @click="removeComponent(index)"
                />
            </div>
            
            <ReportGrid v-if="element.type === 'grid'" :data="reportData" @update:data="refreshData" class="w-full h-full" />
            <ReportChart v-if="element.type === 'chart'" :data="reportData" class="w-full h-full" />
            
            <ReportButton v-if="element.type === 'button'" class="w-full h-full" />
            <ReportInput v-if="element.type === 'input'" class="w-full h-full" />
            <ReportTextarea v-if="element.type === 'textarea'" class="w-full h-full" />
            
            <div v-if="element.type === 'text'">
                <p>Editable text area could go here (Not implemented)</p>
            </div>
        </div>
        
        <div v-if="reportComponents.length === 0" class="empty-state" style="pointer-events: none;">
            <p style="text-align: center; color: #94a3b8; margin-top: 4rem;">
            Drag components anywhere on the canvas
            </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const availableComponents = [
  { type: 'grid', label: 'Data Grid' },
  { type: 'chart', label: 'Sales Chart' },
  { type: 'button', label: 'Button' },
  { type: 'input', label: 'Text Input' },
  { type: 'textarea', label: 'Text Area' },
]

const reportComponents = ref<any[]>([])
const reportData = ref<any[]>([])

// Drag state
let dragItem: any = null;
let dragType: 'new' | 'existing' | null = null;
let dragIndex: number = -1;
let dragOffset = { x: 0, y: 0 };

async function fetchData() {
  const { data } = await useFetch('/api/data')
  if (data.value) {
    reportData.value = data.value
  }
}

async function resetData() {
  await $fetch('/api/init-dummy-data', { method: 'POST' })
  await fetchData()
}

function refreshData() {
    console.log('Data updated')
}

// --- Drag & Drop Logic ---

function onDragStartNew(event: DragEvent, comp: any) {
    dragType = 'new';
    dragItem = { ...comp };
    // Assuming cursor is somewhat centered on the item for now, 
    // or we can just drop at mouse pointer.
    dragOffset = { x: 0, y: 0 }; 
    if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = 'copy';
    }
}

function onDragStartExisting(event: DragEvent, index: number) {
    dragType = 'existing';
    dragIndex = index;
    const comp = reportComponents.value[index];
    // Calculate offset so we drop relative to where we grabbed
    dragOffset = {
        x: event.clientX - comp.x,
        y: event.clientY - comp.y
    };
    if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = 'move';
    }
}

function onDrop(event: DragEvent) {
    // Calculate drop position relative to container
    const container = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const dropX = event.clientX - container.left;
    const dropY = event.clientY - container.top;

    if (dragType === 'new' && dragItem) {
        // Add new component
        const newId = Date.now();
        reportComponents.value.push({
            id: newId,
            type: dragItem.type,
            label: dragItem.label,
            x: dropX,
            y: dropY,
            width: '300px'
        });
    } else if (dragType === 'existing' && dragIndex !== -1) {
        // Move existing component
        const comp = reportComponents.value[dragIndex];
        comp.x = dropX - dragOffset.x;
        comp.y = dropY - dragOffset.y;
    }

    // Reset
    dragItem = null;
    dragType = null;
    dragIndex = -1;
}

function removeComponent(index: number) {
  reportComponents.value.splice(index, 1)
}

function updateWidth(index: number, width: string) {
    reportComponents.value[index].width = width
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.drag-source-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.layout-container {
    display: flex;
    height: 100vh;
    background-color: var(--bg-canvas);
}

.sidebar {
    width: 250px;
    background-color: var(--bg-panel);
    border-right: 1px solid var(--border);
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    z-index: 100; /* Ensure sidebar is above canvas */
}

.main-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden; /* Canvas usually shouldn't scroll unless we add a huge inner container, but let's keep it fixed for now */
}

.drop-zone {
    flex-grow: 1;
    position: relative; /* Use relative so absolute children are relative to this */
    background-image: radial-gradient(var(--border) 1px, transparent 1px);
    background-size: 20px 20px;
    width: 100%;
    height: 100%;
}

.report-component {
    /* Absolute positioning is set inline */
    box-sizing: border-box; 
    cursor: move; /* Indicate draggable */
    background-color: var(--bg-canvas); /* Prevent transparency issues */
    z-index: 10;
}

.report-component:active {
    z-index: 20; /* Bring to front while dragging */
    box-shadow: 0 0 10px var(--primary);
}

.empty-state {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
    width: 100%;
    position: absolute;
    top: 0;
    left: 0;
}
</style>
