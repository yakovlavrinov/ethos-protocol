<script setup lang="ts">
import styles from './TaskList.module.scss'
import Task from '../../../5_entities/task/ui/Task.vue'
import { useCreateTaskStore } from '../../../4_features/task/create/store/createTaskStore'
import { useTaskStore } from '../../../5_entities/task/model/taskStore'



const createTaskStore = useCreateTaskStore()
const taskStore = useTaskStore()

</script>

<template>
  <div :class="styles.wrapper">
    <button @click="createTaskStore.onOpenCreateTaskWindow">
      <img width="50" src="../../../6_shared/icons/add.svg" alt="setting" />
    </button>
    <Task v-for="task in taskStore.tasks" :key="task.id" :data="task" />
  </div>
</template>
