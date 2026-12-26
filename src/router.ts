import HomeView from '@/pages/index.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('@/pages/projects.vue'),
    },
    {
      path: '/projects/:id',
      name: 'single-project',
      component: () => import('@/pages/single-project.vue'),
    },
  ],
})

export default router
