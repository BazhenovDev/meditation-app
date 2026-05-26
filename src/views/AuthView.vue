<script setup lang="ts"></script>

<template>
  <main class="main">
    <RouterView />
  </main>
</template>

<style scoped>
.main {
  background: url('../assets/images/background.jpg') no-repeat center / cover;
  height: 100vh;
  display: grid;
  place-items: center;
}
</style>
