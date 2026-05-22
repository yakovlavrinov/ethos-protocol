<script setup lang="ts">
import styles from './Task.module.scss'
import InputValueTask from '../../../6_shared/ui/Input/InputValueTask.vue'
import ProgressBar from '../../../6_shared/ui/ProgressBar/ProgressBar.vue'

export interface Task {
  id: string // обязательно для React/Vue ключей и редактирования
  title: string // лучше чем name
  description?: string

  // Основные метрики прогресса
  progress: number // текущее значение
  target: number // цель
  unit: TaskUnit // что именно измеряем

  // Время
  deadline: string // ISO string (лучше держать как string в сторе)
  createdAt: string
  updatedAt: string

  // Дополнительно (очень рекомендуется)
  status: TaskStatus
  category?: string
  tags?: string[]

  // Для расчётов (можно вычислять на лету, но иногда удобно кэшировать)
  dailyTarget?: number // сколько нужно делать в день
  estimatedDaysLeft?: number
}

export type TaskUnit =
  | 'lessons'
  | 'minutes'
  | 'hours'
  | 'pages'
  | 'words'
  | 'exercises'
  | 'percent'
  | 'custom' // если нужно совсем произвольное

export type TaskStatus = 'planned' | 'in_progress' | 'completed' | 'paused' | 'cancelled'

interface Props {
  data: Task
}
const props = defineProps<Props>()
</script>

<template>
  <div :class="styles.wrapper">
    <h3 :class="styles.title">{{ data.title }}</h3>
    <InputValueTask />
    <span>ИЗ</span>
    <InputValueTask />
    <ProgressBar :value="data.progress" :max="data.target" :color="'#fff'" />
    <button><img width="50" src="../../../6_shared/icons/edit.svg" alt="setting"></button>
  </div>
</template>
