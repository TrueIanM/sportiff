<!-- Component displaying a menu of matches with individual match details -->
<template>
  <div class="menu-block">
    <!-- Display menu title -->
    <h1 class="menu-title">{{ MatchDispl.title }}</h1>
    <!-- Display first match -->
    <MatchDisplayView class="score_box" :Game="MatchDispl.Games[0]" />
    <hr class="between-teams" />
    <!-- Display second match -->
    <MatchDisplayView class="score_box" :Game="MatchDispl.Games[1]" />
  </div>
</template>

<script>
import MatchDisplayView from "./MatchDisplay.vue";

export default {
  components: { MatchDisplayView },
  props: {
    // Object containing match display data
    MatchDispl: Object,
  },
};
</script>

<style scoped>
.menu-block {
  border-left: #808080 solid 1px;
  padding-left: 10px;
  margin: 0px 30px 0px 0px;
}
.score_box {
  margin: 15px 5px;
}
</style>
