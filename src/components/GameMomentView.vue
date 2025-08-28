<template>
  <!-- Display a single game moment with time and player info -->
  <div class="moment home">
    <p>{{ GameMoment.Time }}'</p>
    <font-awesome-icon icon="fa-solid fa-futbol" />
    <p>{{ GameMoment.Player }}</p>
  </div>
</template>

<script>
export default {
  // Prop containing the game moment details: time and player
  props: { GameMoment: Object },
};
</script>
