<script setup>
import { useTeamStore } from '@/stores/TeamStore.js'
let team = useTeamStore()
</script>

<template>
  <footer>
    <h5>{{ team.name }} - {{ team.spots }} Member Team</h5>
  </footer>
</template>
