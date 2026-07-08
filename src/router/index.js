import { createRouter, createWebHistory } from 'vue-router'
import CatalogPage from '../pages/CatalogPage.vue'
import ClubPage from '../pages/ClubPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'catalog', component: CatalogPage },
    { path: '/club/:id', name: 'club', component: ClubPage },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
