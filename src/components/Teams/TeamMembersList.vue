<script setup>
import TeamMember from './TeamMember.vue'
import { useTeamStore } from '@/stores/TeamStore.js'
let team = useTeamStore()

setTimeout(() => {
  team.grow(8)
}, 5000)
</script>

<template>
  <table>
    <thead>
      <th>Name</th>
      <th>Email</th>
      <th>Status</th>
    </thead>
    <tbody>
      <TeamMember
        v-for="member in team.members"
        :key="member.email"
        :name="member.name"
        :email="member.email"
        :status="member.status"
      ></TeamMember>
    </tbody>
  </table>

  <p v-if="!team.spotsRemaining">There are no remaining team spots</p>
</template>
