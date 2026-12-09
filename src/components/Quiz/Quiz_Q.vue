<script setup>
import QuizFooter from './QuizFooter.vue'
import QuizHeader from './QuizHeader.vue'
import QuizQuestion from './QuizQuestion.vue'
import { state } from '@/stores/quizStore.js'
</script>

<template>
  <h1>{{ state.name }}</h1>
  <QuizHeader> </QuizHeader>

  <QuizQuestion> </QuizQuestion>

  <QuizFooter> </QuizFooter>
</template>
