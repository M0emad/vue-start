<script setup>
// import team from '@/team.json'
import TeamHeader from '@/components/Teams/TeamHeader.vue'
import TeamMembersList from '@/components/Teams/TeamMembersList.vue'
import TeamFooter from '@/components/Teams/TeamFooter.vue'
import { useTeamStore } from '@/stores/TeamStore.js'
let team = useTeamStore()
</script>

<template>
  <TeamHeader :team="team"> </TeamHeader>
  <div>
    <TeamMembersList :team="team"></TeamMembersList>
  </div>
  <TeamFooter :team="team"></TeamFooter>
</template>
