<script setup>
import QuizFooterLinks from './QuizFooterLinks.vue'

import { state } from '@/stores/quizStore.js'
</script>

<template>
  <footer>
    <h4>Quiz Footer</h4>
    {{ state.name }}
    <QuizFooterLinks></QuizFooterLinks>
  </footer>
</template>
