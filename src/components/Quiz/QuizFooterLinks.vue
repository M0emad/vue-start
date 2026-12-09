<script setup>
import { state } from '@/stores/quizStore'
</script>

<template>
  <div>
    <h5>{{ state.name }}</h5>
    <button @click="state.name = 'New state'">click here</button>

    <ul>
      <li><a href="#">Get a Job</a></li>
      <li><a href="#">Contact Us</a></li>
    </ul>
  </div>
</template>
