import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Task, TaskForm } from './taskType'

export const useTaskStore = defineStore('task', () => {
  const tasks = ref<Task[]>([
    {
      id: 'task-1',
      title: 'Профка',
      description: '',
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
      description: '',
      progress: 527,
      target: 1880,
      unit: 'minutes', // ~31.3 часа
      deadline: '2026-07-01T23:59:59.000Z',
      createdAt: '2026-05-01T10:00:00.000Z',
      updatedAt: '2026-05-20T12:00:00.000Z',
      status: 'in_progress',
      category: 'language',
    },
  ])

  const createTask = (taskData: TaskForm) => {
    const newTask = {
      ...taskData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    tasks.value.unshift(newTask)
  }

  return { tasks, createTask }
})
// TODO наверное правильнее будет использовать тип CreateTaskDTO
