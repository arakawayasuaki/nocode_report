<template>
  <div class="chart-container" style="height: 100%; width: 100%; position: relative;">
    <Bar :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup lang="ts">
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
} from 'chart.js'
import { Bar } from 'vue-chartjs'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const props = defineProps<{
  data: any[]
}>()

const chartData = computed(() => {
  return {
    labels: props.data.map(d => d.month),
    datasets: [
      {
        label: 'Sales',
        backgroundColor: '#4f46e5',
        data: props.data.map(d => d.sales)
      },
      {
        label: 'Expenses',
        backgroundColor: '#ec4899',
        data: props.data.map(d => d.expenses)
      }
    ]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
      legend: {
          labels: {
              color: '#94a3b8'
          }
      }
  },
  scales: {
      y: {
          grid: {
              color: '#3f3f46'
          },
          ticks: {
              color: '#94a3b8'
          }
      },
      x: {
          grid: {
              color: '#3f3f46'
          },
          ticks: {
              color: '#94a3b8'
          }
      }
  }
}
</script>
