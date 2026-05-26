<script setup lang="ts">
import { RouterLink } from 'vue-router'
import MeditationIcon from './Icons/MeditationIcon.vue'
import MiniIcons from './Icons/MiniIcons.vue'
import { navigation } from '@/constants/navigation.constants'
import { useAuthStore } from '@/stores/auth.store.ts'

</script>
<template>
  <header class="header">
    <div class="container">
      <div class="header__logo">
        <MeditationIcon :width="76" :height="86" :color="'white'" />
      </div>
      <nav class="nav">
        <ul class="nav__list">
          <li class="nav__item" v-for="item in navigation" :key="item.id">
            <RouterLink
              exact-active-class="active"
              :to="item.path"
              class="nav__link"
            >
              <MiniIcons :type="item.icon.type" :size="item.icon.size" />
              <span class="nav__text">{{ item.title }}</span>
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
<style scoped>
.header {
  padding: 40px 0 48px;
}
.header .container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav__list {
  display: flex;
  align-items: center;
  justify-content: center;
  list-style-type: none;
}

.nav__item {
  border-right: 3px solid #3a5051;
}

.nav__item:last-child {
  border-right: none;
}

.nav__link {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  padding: 22px 55px 19px;
  opacity: 0.5;
  text-decoration: none;
  transition: all 0.3s ease;
  min-height: 98px;
}

.nav__link:hover {
  opacity: 1;
}

.nav__link.active {
  opacity: 1;
}

.nav__text {
  font-size: 22px;
  font-weight: 400;
  color: var(--text-primary-color);
  line-height: 26px;
}
</style>
