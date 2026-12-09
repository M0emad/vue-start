<script setup>
import TeamMember from './TeamMember.vue'

defineProps({
  team: Object,
})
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
        :name="member.name"
        :email="member.email"
        :status="member.status"
      ></TeamMember>
    </tbody>
  </table>

  <p v-if="team.spots === team.members.length">There are no remaining team spots</p>
</template>
