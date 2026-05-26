<script setup lang="ts">

</script>

<template>
<button class="button_transparent">
  <slot/>
</button>
</template>

<style scoped>

.button_transparent {
  background-color: transparent;
  border: none;
  cursor: pointer;
  transition: all .25s ease;
}

.button_transparent:hover {
  opacity: 0.7;
}

</style>
