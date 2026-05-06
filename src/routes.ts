import { createRouter, createWebHistory } from 'vue-router'

export const routes = createRouter({
  routes: [
    {
      path: '/main',
      component: () => import('./views/MainView.vue'),
      children: [
        { path: 'meditation', component: () => import('./views/MeditationView.vue') },
        { path: 'statistics', component: () => import('./views/StatisticsView.vue') },
      ],
    },
  ],
  history: createWebHistory(),
})
