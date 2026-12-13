<script setup>
import { useTeamStore } from '@/stores/TeamStore.js'
let team = useTeamStore()
team.fill()
</script>

<template>
  <main class="welcome">
    <h1>
      Hello to <span class="team-name">{{ team.name }}</span> team
    </h1>
  </main>
</template>

<style scoped>
.welcome {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 48px;
  padding: 48px 32px;
  background-color: #181818;
  border: 1px solid #2e2e2e;
  border-radius: 8px;
  font-family:
    system-ui,
    -apple-system,
    sans-serif;
}

.welcome h1 {
  color: #f4f4f5;
  font-size: 2rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-align: center;
}

.team-name {
  color: #34d399;
}
</style>
