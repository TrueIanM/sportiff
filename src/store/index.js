// Pinia store for managing football players and filtering by position
import { defineStore } from "pinia";
import axios from "axios";

export const PlayerStore = defineStore("PlayerStore", {
  state: () => ({
    players: [], // holds all player objects
  }),
  getters: {
    // Returns players filtered by their position
    getPosition(state) {
      return (position) => state.players.filter((p) => p.position == position);
    },
  },
  actions: {
    // Fetch all players from API and mark them as part of the academy
    async loadPlayers() {
      const res = await axios.get(
        "https://ruirusportiffacademy.com/api/players/all"
      );
      res.data.data.forEach((element) => {
        element["isAcademy"] = true;
      });
      this.players = res.data.data;
    },
  },
});
