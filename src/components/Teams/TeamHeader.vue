<script setup>
import { useTeamStore } from '@/stores/TeamStore.js'
let team = useTeamStore()
</script>

<template>
  <header>
    <div>
      <button :disabled="team.spotsRemaining === 0">
        Add Member ( {{ team.spotsRemaining }} Spots Left )
      </button>
    </div>
    <div>
      <h3 class="team-name">{{ team.name }} Team</h3>
    </div>
  </header>
</template>
