<script setup lang="ts">
import styles from './Header.module.scss'
import MainNav from './MainNav.vue'
</script>

<template>
  <header :class="styles.header">
    <MainNav />
  </header>
</template>
