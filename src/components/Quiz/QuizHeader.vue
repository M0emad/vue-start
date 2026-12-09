<script setup>
import { state } from '@/stores/quizStore.js'
</script>

<template>
  <header>
    <h1>{{ state.value }}</h1>
    <p>Welcom to first quiz</p>
  </header>
</template>
