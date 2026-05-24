import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCreateTaskStore = defineStore('createTask', () => {
  const isOpenCreateTaskWindow = ref<boolean>(false)

  const onOpenCreateTaskWindow = () => {
    isOpenCreateTaskWindow.value = true
  }

  const onCloseOpenCreateTaskWindow = () => {
    isOpenCreateTaskWindow.value = false
  }

  

  return { isOpenCreateTaskWindow, onOpenCreateTaskWindow, onCloseOpenCreateTaskWindow }
})
