import { defineStore } from 'pinia'

export let useTeamStore = defineStore('team', {
  state() {
    return {
      name: '',
      spots: 0,
      members: [],
    }
  },
  actions: {
    async fill() {
      let r = await import('@/team.json')
      console.log(r.default)
      this.$state = r.default
    },

    grow(newSpots) {
      this.spots = newSpots
    },
  },

  getters: {
    spotsRemaining() {
      return this.spots - this.members.length
    },
  },
})
