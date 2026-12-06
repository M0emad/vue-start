<script setup>
import { onUpdated } from 'vue'

defineProps({
  modelVue: String,
})

function onTabPress(e) {
  let textarea = e.target
  // get caret position/selection
  let val = textarea.value,
    start = textarea.selectionStart,
    end = textarea.selectionEnd

  // set t value to: text before caret + tab + text after caret
  textarea.value = val.substring(0, start) + '\t' + val.substring(end)

  // put caret at right position again
  textarea.selectionStart = textarea.selectionEnd = start + 1
}

function update(e) {}
</script>

<template>
  <main>
    <textarea @keydown.tab.prevent="onTabPress" @keyup="update" v-text="modelVue"> </textarea>
  </main>
</template>
