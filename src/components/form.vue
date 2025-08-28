<template>
  <!-- Display match result icon based on result prop -->
  <font-awesome-icon
    v-if="result == 1"
    icon="fa-solid fa-circle-check"
    class="win"
  />
  <font-awesome-icon
    v-else-if="result == 2"
    icon="fa-solid fa-circle-xmark"
    class="loss"
  />
  <font-awesome-icon v-else icon="fa-solid fa-circle-minus" class="draw" />
</template>

<script>
export default {
  // Prop to determine the result type: 1 = win, 2 = loss, else draw
  props: {
    result: Number,
  },
};
</script>

<style scoped>
.win {
  color: green;
}
.draw {
  color: grey;
}
.loss {
  color: red;
}
</style>
