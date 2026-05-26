<script setup lang="ts">
import MeditationIcon from '@/components/Icons/MeditationIcon.vue'
import ButtonLogin from '@/components/ButtonLogin.vue'
import { useRouter } from 'vue-router'

const router = useRouter()

function goToLogin() {
  router.push({ name: 'login' })
}
</script>

<template>
  <section class="welcome">
    <MeditationIcon class="welcome-logo" :width="202" :height="213" />
    <h1 class="welcome-title">Добро пожаловать!</h1>
    <p class="welcome-text">Медитируй и оставайся в фокусе, чтобы быть счастливым.</p>
    <ButtonLogin @click="goToLogin">Войти в приложение</ButtonLogin>
  </section>
</template>

<style scoped>
.welcome {
  display: flex;
  align-items: center;
  flex-direction: column;
}
.welcome-logo {
  margin-bottom: 39px;
}
.welcome-title {
  font-size: 34px;
  font-weight: 700;
  line-height: 46px;
}

.welcome-text {
  max-width: 317px;
  text-align: center;
  font-size: 20px;
  font-weight: 500;
  line-height: 24px;
  margin-bottom: 64px;
}
</style>
