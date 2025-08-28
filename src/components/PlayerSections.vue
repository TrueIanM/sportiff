<!-- Component displaying a list of players for a given position -->
<template>
  <section class="wrapper flex-col card-default create-space">
    <!-- Position title -->
    <h1>{{ position }}</h1>
    <div class="player-flex">
      <!-- Render PlayerAvatar for each player -->
      <PlayerAvatar
        v-for="(Player, index) in Players"
        :Player="Player"
        :key="Player.Id"
        :index="index"
      />
    </div>
  </section>
</template>

<script>
import PlayerAvatar from "./PlayerAvatar.vue";

export default {
  props: {
    // Position title (e.g., "Defenders")
    position: String,
    // Array of players for this position
    Players: Array,
  },
  components: { PlayerAvatar },
};
</script>

<style scoped>
.create-space {
  padding: 30px 20px;
}
.player-flex {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: start;
  align-items: center;
  gap: 20px;
}
h1 {
  font-size: 30px;
  text-align: left;
  margin-bottom: 30px;
}
</style>
