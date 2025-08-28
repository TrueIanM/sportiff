<template>
  <!-- Donation card component with animated transitions for child components -->
  <div class="card-default don">
    <!-- Coins icon for donation section -->
    <font-awesome-icon class="icon" icon="fa-solid fa-coins" />

    <!-- Animated transition between components -->
    <Transition
      mode="out-in"
      enter-active-class="animate__animated animate__slideInRight"
      leave-active-class="animate__animated animate__slideOutLeft"
    >
      <KeepAlive>
        <component :is="activeComponent"> </component>
      </KeepAlive>
    </Transition>
  </div>
</template>

<script setup>
import DonateSelect from "./DonateSelect.vue";

// Current active component in donation card
const activeComponent = DonateSelect;
</script>

<style scoped>
.don {
  padding: 30px 10px 100px 10px;
  position: relative;
  overflow: hidden;
}
.icon {
  position: absolute;
  font-size: 300px;
  opacity: 0.1;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  margin: auto;
  z-index: 1;
  color: gray;
}
h1 {
  text-align: center;
}
</style>
