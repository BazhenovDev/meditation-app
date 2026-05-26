<script setup lang="ts">
import { STATE_TYPE, states } from '@/constants/states.constants'
import StatesIcons from './Icons/StatesIcons.vue'
import { useAuthStore } from '@/stores/auth.store.ts'
import { useMeditations } from '@/stores/meditations.store.ts'
const authStore = useAuthStore()
const meditationStore = useMeditations()

async function setState(type: STATE_TYPE, value: number): Promise<void> {
  await meditationStore.setState(type, value);
}
</script>
<template>
  <section class="profile">
    <div class="profile__photo">
      <img src="@/assets/images/photo.jpg" alt="Фотография пользователя" />
    </div>
    <h3 class="profile__title">Добро пожаловать, {{ authStore.getUserInfo()?.username }}!</h3>
    <p class="profile__question">Как вы сегодня себя чувствуете?</p>
    <div class="profile__actions">
      <div class="profile__action" v-for="state in states" :key="state.id">
        <button class="profile__button" :class="{'active': state.state === meditationStore.getState()}" @click.prevent="setState(state.state, 1)">
          <StatesIcons :type="state.icon" />
        </button>
        <span class="profile__state">{{ state.title }}</span>
      </div>
    </div>
  </section>
</template>
<style scoped>
.profile__photo {
  width: 129px;
  height: 129px;
  border-radius: 50%;
  overflow: hidden;
  margin-bottom: 30px;
}

.profile__photo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.profile__title {
  font-size: 30px;
  font-weight: 500;
  line-height: 41px;
  color: var(--text-primary-color);
  margin-bottom: 2px;
}

.profile__question {
  font-weight: 400;
  font-size: 22px;
  line-height: 26px;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 39px;
}

.profile__actions {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(62px, 70px));
  gap: 22px;
  align-items: center;
}

.profile__action {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.profile__button {
  height: 65px;
  width: 62px;
  display: grid;
  place-items: center;
  border-radius: 20px;
  border: none;
  margin-bottom: 5px;
  transition: all 0.3s ease;
  cursor: pointer;
  background-color: rgba(255, 255, 255, 0.9);
}

.profile__button:hover,
.profile__button.active {
  background-color: var(--icon-active-color);
}

.profile__state {
  font-size: 12px;
  font-weight: 400;
  color: var(--text-primary-color);
}
</style>
