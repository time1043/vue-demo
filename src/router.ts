import HomeView from '@/pages/index.vue'
import { h } from 'vue'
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
    // { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
    {
      path: '/:catchAll(.*)*',
      name: 'NotFound',
      component: h('p', { style: { color: 'red' } }, '404 Not Found'),
    },
    {
      path: '/projects-:catchAll(.*)',
      component: h('p', { style: { color: 'red' } }, '404 Project Not Found'),
    },
  ],
})

export default router
