<script setup>
// import team from '@/team.json'
import TeamHeader from '@/components/Teams/TeamHeader.vue'
import TeamMembersList from '@/components/Teams/TeamMembersList.vue'
import TeamFooter from '@/components/Teams/TeamFooter.vue'
import { useTeamStore } from '@/stores/TeamStore.js'
let team = useTeamStore()
team.fill()
</script>

<template>
  <TeamHeader> </TeamHeader>
  <div>
    <TeamMembersList></TeamMembersList>
  </div>
  <TeamFooter></TeamFooter>
</template>
