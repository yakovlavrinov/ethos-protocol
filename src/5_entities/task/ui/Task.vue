<script setup lang="ts">
import styles from './Task.module.scss'
import InputValueTask from '../../../6_shared/ui/Input/InputValueTask.vue'
import ProgressBar from '../../../6_shared/ui/ProgressBar/ProgressBar.vue'
import type { Task } from '../model/taskType'

interface Props {
  data: Task
}

const props = defineProps<Props>()
</script>

<template>
  <div :class="styles.wrapper">
    <h3 :class="styles.title">{{ data.title }}</h3>
    <InputValueTask v-model="data.progress" />
    <span>ИЗ</span>
    <InputValueTask v-model="data.target" :readonly="true" />
    <ProgressBar :value="data.progress" :max="data.target" :color="'#fff'" />
    <button><img width="50" src="../../../6_shared/icons/edit.svg" alt="edit" /></button>
  </div>
</template>
