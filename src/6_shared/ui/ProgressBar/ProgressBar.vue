<script setup lang="ts">
import styles from './ProgressBar.module.scss'
import { computed } from 'vue'

interface Props {
  value: number
  max: number
  color: string
}

const props = defineProps<Props>()

const progressValue = computed(() => {
  return Math.min(Math.max(0, props.value), props.max)
})

const percent = computed(() => {
  const result = Math.round((progressValue.value / props.max) * 100)
  return isNaN(result) ? 0 : result
})

</script>

<template>
  <div :class="styles.wrapper">
    <progress :class="styles.progress" :value="progressValue" :max="props.max"></progress>
    <span>{{ percent }}%</span>
  </div>
</template>
