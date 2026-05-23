<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import styles from './Window.module.scss'

interface Props {
  isOpen?: boolean
  initialX?: number
  initialY?: number
}

const props = defineProps<Props>()

const isOpen = ref<boolean>(props.isOpen)

const windowRef = ref<HTMLDivElement | null>(null)

const headerOffset = window.innerHeight * 0.05

const position = ref({
  x: 0,
  y: 0,
})

const isDragging = ref(false)
let dragStart = { x: 0, y: 0 }
let initialPosition = { x: 0, y: 0 }

const startDrag = (e: MouseEvent) => {
  if (e.button !== 0) return

  isDragging.value = true

  dragStart = { x: e.clientX, y: e.clientY }

  initialPosition = { x: position.value.x, y: position.value.y }
}

const onDrag = (e: MouseEvent) => {
  if (!isDragging.value) return

  const deltaX = e.clientX - dragStart.x
  const deltaY = e.clientY - dragStart.y

  let newX = initialPosition.x + deltaX
  let newY = initialPosition.y + deltaY

  if (windowRef.value) {
    const windowWidth = windowRef.value.offsetWidth
    const windowHeight = windowRef.value.offsetHeight

    newX = Math.max(0, newX)

    newX = Math.min(newX, window.innerWidth - windowWidth)

    newY = Math.max(2, newY)

    newY = Math.min(newY, window.innerHeight - windowHeight - headerOffset)

    position.value = {
      x: newX,
      y: newY,
    }
  }
}

const stopDrag = () => {
  if (!isDragging.value) return

  isDragging.value = false
}

const onClose = () => {
  isOpen.value = false
}

onMounted(() => {
  if (windowRef.value) {
    const windowHeight = windowRef.value.offsetHeight
    const windowWidth = windowRef.value.offsetWidth
    position.value = {
      y: window.innerHeight / 2 - windowHeight,
      x: (window.innerWidth - windowWidth) / 2,
    }
  }

  window.addEventListener('mousemove', onDrag)
  window.addEventListener('mouseup', stopDrag)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onDrag)
  window.removeEventListener('mouseup', stopDrag)
  document.body.style.cursor = ''
})
</script>

<template>
  <div
    :class="styles.window"
    :style="{
      position: 'relative',
      left: position.x + 'px',
      top: position.y + 'px',
      display: isOpen ? 'block' : 'none',
      cursor: isDragging ? 'grabbing' : 'auto',
    }"
    ref="windowRef"
  >
    <div :class="styles.header" @mousedown="startDrag">
      <button @click="onClose" :class="styles.close">
        <img width="20" src="../../../6_shared/icons/close.svg" alt="close" />
      </button>
    </div>
    <div :class="styles.content"><slot>123123332111123321</slot></div>
  </div>
</template>
