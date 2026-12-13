<script setup>
import { useTeamStore } from '@/stores/TeamStore.js'
let team = useTeamStore()
</script>

<template>
  <header>
    <div>
      <button :disabled="team.members.length === team.spots">
        Add Member ( {{ team.spots - team.members.length }} Spots Left )
      </button>
    </div>
    <div>
      <h3 class="team-name">{{ team.name }} Team</h3>
    </div>
  </header>
</template>
