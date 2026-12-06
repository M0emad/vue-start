<script setup>
import TabableTextarea from '@/components/TabableTextarea.vue'
import { ref } from 'vue'

let comment = ref('test valu')
</script>

<template>
  <main>
    <form>
      <TabableTextarea v-model="comment" style="width: 100%; height: 200px">
        Hello boys</TabableTextarea
      >
    </form>
  </main>
</template>
