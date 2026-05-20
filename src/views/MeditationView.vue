<script setup lang="ts">
import MeditationList from '@/components/MeditationList.vue'
import ProfileComponent from '@/components/ProfileComponent.vue'
</script>
<template>
  <section class="meditation">
    <div class="container">
      <ProfileComponent />
      <MeditationList />
    </div>
  </section>
</template>
<style scoped>
.meditation .container {
  display: grid;
  grid-template-columns: 370px 1fr;
  gap: 50px;
  justify-content: space-between;
}
</style>
