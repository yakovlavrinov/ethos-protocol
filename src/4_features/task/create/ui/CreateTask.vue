<script setup lang="ts">
import styles from './CreateTask.module.scss'
import Window from '../../../../6_shared/ui/Window/Window.vue'
import { useCreateTaskStore } from '../store/createTaskStore'
import { useTaskStore } from '../../../../5_entities/task/model/taskStore'
import { ref } from 'vue'
import type { TaskForm } from '../../../../5_entities/task/model/taskType'

const taskStore = useTaskStore()

const createTaskStore = useCreateTaskStore()

const getInitialForm = (): TaskForm => ({
  title: '',
  description: '',
  progress: 0,
  target: 0,
  unit: 'minutes',
  deadline: '',
  status: 'in_progress',
  category: 'language',
})

const form = ref<TaskForm>(getInitialForm())

const createTask = () => {
  taskStore.createTask(form.value)
  form.value = getInitialForm()
  createTaskStore.onCloseOpenCreateTaskWindow()
}

// TODO добавить семантические теги, валидацию, обработку ошибок, и слушатели для кнопок
</script>

<template>
  <Window
    :is-open="createTaskStore.isOpenCreateTaskWindow"
    :on-close="createTaskStore.onCloseOpenCreateTaskWindow"
  >
    <div :class="styles.wrapper">
      <div>
        <label>Название</label>
        <input v-model="form.title" type="text" />
      </div>
      <div>
        <label>Описание</label>
        <input v-model="form.description" type="text" />
      </div>
      <div>
        <label>Выполнено</label>
        <input v-model="form.progress" type="text" />
      </div>
      <div>
        <label>Всего</label>
        <input v-model="form.target" type="text" />
      </div>
      <button @click="createTask">Создать</button>
    </div>
  </Window>
</template>
