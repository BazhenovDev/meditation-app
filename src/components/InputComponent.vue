<script setup lang="ts">

const value = defineModel<string>()

</script>

<template>
  <input v-model="value" class="input" />
</template>

<style scoped>
.input {
  background: transparent;
  border: none;
  border-bottom: 1px solid #fff;
  padding: 10px;
  outline: none;
  color: #fff;
  width: 305px;
  font-weight: 400;
  font-size: 18px;
  line-height: 22px;
}

.input::placeholder {
  font-weight: 400;
  font-size: 18px;
  line-height: 22px;
  color: #bec2c2;
}
</style>
