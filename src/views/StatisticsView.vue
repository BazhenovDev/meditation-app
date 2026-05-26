<script setup lang="ts">

import {onMounted} from "vue";
import {useStatStore} from "@/stores/Stat.store.ts";
import StatisticCard from "@/components/StatisticCard.vue";

const statStore = useStatStore();

onMounted(async () => {
  await statStore.getStatistics();
})
</script>

<template>
  <section class="statistics">
    <div class="container">
      <div class="card" v-if="statStore.statistics" v-for="card in statStore.statistics">
        <p class="card__count">{{ card.value }}</p>
        <StatisticCard :top-color="card.topColor" :bottom-color="card.bottomColor"/>
        <p class="card__name">{{ card.name }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>

.statistics {
  height: 100%;
}

.statistics .container {
  display: grid;
  grid-template-columns: repeat(auto-fit, 300px);
  gap: 50px 48px;
  justify-content: center;
  margin-top: 105px;
}

.card {
  position: relative;
}

.card__count {
  position: absolute;
  top: 0;
  right: 25px;
  font-size: 80px;
  font-weight: 700;
}

.card__name {
  position: absolute;
  bottom: 25px;
  left: 20px;
  font-size: 18px;
  font-weight: 500;
}

</style>
