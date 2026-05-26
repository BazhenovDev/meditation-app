<script setup lang="ts">

</script>

<template>
<button class="button_circle">
  <slot/>
</button>
</template>

<style scoped>
  .button_circle {
    background-color: var(--text-primary-color);
    width: 75px;
    height: 75px;
    border-radius: 50%;
    transition: background-color 0.25s ease;
    display: grid;
    place-items: center;
    cursor: pointer;
    border: none;
  }

  .button_circle:hover {
    background-color: rgb(255 255 255 / 0.55);
  }
</style>
