<script setup lang="ts">
const { type } = defineProps<{ type?: 'small' | 'default' }>()
</script>

<template>
  <button class="button" :class="{ 'button--small': type === 'small' }">
    <slot />
  </button>
</template>

<style scoped>
.button {
  padding: 10px;
  cursor: pointer;
  border-radius: var(--primary-border-radius);
  border: none;
  transition: all 0.3s ease;
}
.button--small {
  background-color: var(--primary-color);
  width: 111px;
}

.button--small:hover {
  background-color: #202728;
}
</style>
