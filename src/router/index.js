import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FavoritesView from '../views/FavoritesView.vue'
import HistoryView from '../views/HistoryView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/favoritos', name: 'favoritos', component: FavoritesView },
  { path: '/historial', name: 'historial', component: HistoryView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
