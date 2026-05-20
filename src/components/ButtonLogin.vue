<script setup lang="ts"></script>

<template>
  <button class="login-button">
    <slot />
  </button>
</template>

<style scoped>
.login-button {
  //max-width: 321px;
  padding: 16px 35px;
  color: var(--text-primary-color);
  font-size: 25px;
  font-weight: 500;
  border-radius: var(--primary-border-radius);
  background-color: var(--secondary-color);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.login-button:hover {
  background-color: var(--icon-active-color);
}
</style>
