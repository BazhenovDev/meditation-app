<script setup lang="ts">
import MeditationIcon from '@/components/Icons/MeditationIcon.vue'
import InputComponent from '@/components/InputComponent.vue'
import ButtonLogin from '@/components/ButtonLogin.vue'
import { useAuthStore } from '@/stores/auth.store.ts'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()
const loginForm = ref({
  username: '',
  password: '',
})
async function login() {
  try {
    if (loginForm.value && loginForm.value.password.length && loginForm.value.username.length) {
      const response = await authStore.login(loginForm.value);

      if (response) {
        await router.replace({ name: 'main' });
      }
    }
  } catch (e) {
    console.log('Ошибка авторизации', e)
    return
  }
}
</script>

<template>
  <section class="login">
    <MeditationIcon class="login-logo" :width="202" :height="213" />
    <form class="login-form" @submit.prevent="login">
      <InputComponent type="text" v-model="loginForm.username" placeholder="Имя пользователя" />
      <InputComponent type="password" v-model="loginForm.password" placeholder="Пароль" />
      <ButtonLogin type="submit" class="login-button">Войти в приложение</ButtonLogin>
    </form>
    <p class="login-signup">
      Ещё нет аккаунта?
      <RouterLink class="login-signup-link" to="register">Зарегистрироваться!</RouterLink>
    </p>
  </section>
</template>

<style scoped>
.login {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.login-logo {
  margin-bottom: 59px;
}

.login-form {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
  margin-bottom: 20px;
}

.login-button {
  margin-top: 25px;
}

.login-signup {
  font-size: 14px;
  color: var(--text-primary-color);
}

.login-signup-link {
  color: var(--secondary-color);
}
</style>
