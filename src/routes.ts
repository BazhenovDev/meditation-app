import {createRouter, createWebHistory} from 'vue-router'
import {useAuthStore} from '@/stores/auth.store.ts'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/main',
      component: () => import('./views/MainView.vue'),
      children: [
        {path: '', name: 'main', component: () => import('./views/MeditationView.vue')},
        {path: 'statistics', component: () => import('./views/StatisticsView.vue')},
        {path: 'timer', name: 'timer', component: () => import('./views/TimerView.vue')},
      ],
    },
    {
      path: '/',
      component: () => import('./views/AuthView.vue'),
      children: [
        {path: '', name: 'welcome', component: () => import('./views/WelcomeView.vue')},
        {path: 'login', name: 'login', component: () => import('./views/LoginView.vue')},
        {path: 'register', name: 'register', component: () => import('./views/SignupView.vue')},
      ],
    },
  ],
})


router.beforeEach((to) => {
  const authStore = useAuthStore();
  if (
    (to.name === 'login' || to.name === 'register' || to.name === 'welcome') &&
    authStore.getToken()
  ) {
    return {name: 'main'}
  } else if (!(to.name === 'login' || to.name === 'register' || to.name === 'welcome') &&
    !authStore.getToken()) {
    authStore.removeToken();
    return {name: 'login'};
  } else if (to.path === '/logout') {
    authStore.removeToken();
    return {name: 'login'};
  }
})
