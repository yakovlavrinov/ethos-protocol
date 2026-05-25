<script setup lang="ts">
import styles from './Input.module.scss'

interface Props {
  modelValue: number
  readonly?: boolean
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: 0,
  readonly: false,
  placeholder: '0',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <input
    :class="[styles.input, readonly && styles.readonly]"
    type="text"
    :value="modelValue"
    @input="handleInput"
    :placeholder="placeholder"
    :readonly="readonly"
  />
</template>
