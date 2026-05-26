<script setup lang="ts">
const {topColor, bottomColor} = defineProps<{topColor: string, bottomColor: string}>();
</script>

<template>
  <svg width="301" height="200" viewBox="0 0 301 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8.74228e-06" y="1.31246e-05" width="300" height="200" rx="20" :fill="topColor"/>
    <path d="M65.2089 114C32.3155 98.5 15.0988 105 0.254892 109.5L0.254891 181.918C3.71846 196.384 11.5939 200 15.0987 200L284 200C296.123 195.867 300 185.837 300 181.532L300 114C279.961 103.667 218.63 104.5 190.733 125C163.5 99.5 83 95 65.2089 114Z" :fill="bottomColor"/>
  </svg>
</template>

<style scoped>

</style>
