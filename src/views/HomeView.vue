<!-- <script setup>
import TabableTextarea from '@/components/TabableTextarea.vue'
import { ref } from 'vue'

let comment = ref('test valu')

setTimeout(() => {
  comment.value = 'starter'
}, 5000)
</script>

<template>
  <main>
    <form>
      <TabableTextarea v-model="comment" style="width: 100%; height: 200px"> </TabableTextarea>
    </form>
  </main>
</template> -->

<script setup>
import Quiz_Q from '@/components/Quiz/Quiz_Q.vue'
import { state } from '@/stores/quizStore.js'
</script>

<template>
  <main>
    <Quiz_Q :quiz="state"></Quiz_Q>
  </main>
</template>
