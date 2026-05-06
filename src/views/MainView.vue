<script setup lang="ts">
import HeaderComponent from '@/components/HeaderComponent.vue'
</script>
<template>
  <main class="main">
    <HeaderComponent />
    <RouterView />
  </main>
</template>
<style>
.main {
  display: flex;
  flex-direction: column;
}
</style>
