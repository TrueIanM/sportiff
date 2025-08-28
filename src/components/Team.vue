<!-- Component displaying the full team lineup organized by positions -->
<template>
  <div>
    <PlayerSection :position="g" :Players="goalKeepers" />
    <PlayerSection :position="d" :Players="defenders" />
    <PlayerSection :position="m" :Players="midfield" />
    <PlayerSection :position="f" :Players="forwards" />
    <PlayerSection position="Manager" :Players="manager" />
  </div>
</template>

<script>
import PlayerSection from "./PlayerSections.vue";
import { PlayerStore } from "../store";

export default {
  components: { PlayerSection },
  setup() {
    // Access global player store
    const playerStore = PlayerStore();
    return { playerStore };
  },
  data() {
    return {
      g: "GoalKeepers",
      d: "Defenders",
      m: "Midfielders",
      f: "Forwards",
      // Manager data
      manager: [
        {
          first_name: "Alex",
          last_name: "Kimani",
          isAcademy: false,
          number: "",
          img: "manager.jpg",
        },
      ],
    };
  },
  computed: {
    // Get players by positions from the store
    forwards() {
      return this.playerStore.getPosition("FORWARD");
    },
    midfield() {
      return this.playerStore.getPosition("MIDFIELDER");
    },
    defenders() {
      return this.playerStore.getPosition("DEFENDER");
    },
    goalKeepers() {
      return this.playerStore.getPosition("GK");
    },
  },
};
</script>
