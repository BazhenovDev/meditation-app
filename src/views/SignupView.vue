<script setup lang="ts">
import MeditationIcon from '@/components/Icons/MeditationIcon.vue'
import InputComponent from '@/components/InputComponent.vue'
import ButtonLogin from '@/components/ButtonLogin.vue'
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth.store.ts'
import { useRouter } from 'vue-router'

const authStore = useAuthStore();
const router = useRouter();

const form = ref({
  email: '',
  username: '',
  password: '',
})

async function register() {
  if (form.value.email.length > 5 && form.value.password.length > 5 && form.value.username.length > 2) {
  const response = await authStore.register(form.value)
    if (response) {
      await router.push({name: 'login'})
    }
  }
}
</script>

<template>
  <section class="signup">
    <MeditationIcon class="signup-icon" :width="202" :height="213" />
    <form class="signup-form" @submit.prevent="register">
      <InputComponent type="email" v-model="form.email" placeholder="Электронная почта" />
      <InputComponent type="text" v-model="form.username" placeholder="Имя" />
      <InputComponent type="password" v-model="form.password" placeholder="Пароль" />
      <ButtonLogin type="submit" class="signup-button">Создать аккаунт</ButtonLogin>
    </form>
    <p class="signup-login">
      Уже есть аккаунта?
      <RouterLink class="signup-login-link" to="login">Войти!</RouterLink>
    </p>
  </section>
</template>

<style scoped>
.signup {
  display: flex;
  align-items: center;
  flex-direction: column;
}

.signup-icon {
  margin-bottom: 59px;
}

.signup-form {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
  margin-bottom: 20px;
}

.signup-button {
  margin-top: 25px;
}

.signup-login {
  font-size: 14px;
  color: var(--text-primary-color);
}

.signup-login-link {
  color: var(--secondary-color);
}
</style>
