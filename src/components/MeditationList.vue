<script setup lang="ts">
import { useMeditations } from '@/stores/meditations.store.ts'
import { computed, onMounted } from 'vue'
import Button from '@/components/Button.vue'
import type { Meditation } from '@/interfaces/meditations.interface.ts'
import MiniIcons from '@/components/Icons/MiniIcons.vue'

const meditationsStore = useMeditations()

onMounted(() => {
  meditationsStore.getMeditations()
})

const meditations = computed<Meditation[] | []>(() => {
  return meditationsStore.meditations?.data.meditations ?? []
})
</script>

<template>
  <section class="meditation-list" v-if="meditations.length">
    <article class="meditation-card" v-for="meditation in meditations" :key="meditation.id">
      <h3 class="meditation-card__title">{{ meditation.title }}</h3>
      <p class="meditation-card__description">
        {{ meditation.description }}
      </p>
      <div class="meditation-card__actions">
        <Button type="small">
          <span class="meditation-card__button-content">
            <span class="meditation-card__button-text">Начать</span>
            <MiniIcons :size="13" color="white" :type="'play'" />
          </span>
        </Button>
        <p class="meditation-card__duration">{{ meditation.duration_min }} мин</p>
      </div>
    </article>
  </section>
</template>

<style scoped>
.meditation-list {
  width: 100%;
  height: 100%;
  display: grid;
  gap: 24px 22px;
  grid-template-columns: repeat(auto-fill, minmax(200px, 339px));
  grid-template-rows: repeat(auto-fill, 170px);
  justify-content: end;
}

.meditation-card {
  background-color: #fff;
  border-radius: var(--secondary-border-radius);
  padding: 22px 37px 23px 30px;
}

.meditation-card__title {
  font-weight: 500;
  font-size: 25px;
  color: var(--text-secondary-color);
}

.meditation-card__description {
  font-weight: 500;
  font-size: 15px;
  color: var(--text-secondary-color);
  margin-bottom: 16px;
}

.meditation-card__actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.meditation-card__button-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
}

.meditation-card__button-text {
  font-family: 'Alegreya Sans', sans-serif;
  color: var(--text-primary-color);
  font-weight: 500;
  font-size: 15px;
}

.meditation-card__duration {
  color: var(--primary-color);
  font-size: 15px;
  font-weight: 500;
}
</style>
