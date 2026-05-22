<script setup lang="ts">
import styles from './TaskList.module.scss'
import Task from '../../../5_entities/task/ui/Task.vue'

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

const tasks: Task[] = [
  {
    id: 'task-1',
    title: 'Профка',
    progress: 52,
    target: 100,
    unit: 'lessons',
    deadline: '2026-06-15T23:59:59.000Z',
    createdAt: '2026-05-01T10:00:00.000Z',
    updatedAt: '2026-05-20T12:00:00.000Z',
    status: 'in_progress',
    category: 'career',
  },
  {
    id: 'task-2',
    title: 'Английский',
    progress: 527,
    target: 1880,
    unit: 'minutes', // ~31.3 часа
    deadline: '2026-07-01T23:59:59.000Z',
    createdAt: '2026-05-01T10:00:00.000Z',
    updatedAt: '2026-05-20T12:00:00.000Z',
    status: 'in_progress',
    category: 'language',
  },
]
</script>

<template>
  <div :class="styles.wrapper">
     <button><img width="50" src="../../../6_shared/icons/add.svg" alt="setting"></button>
    <Task v-for="task in tasks" :data="task" />
  </div>
</template>
