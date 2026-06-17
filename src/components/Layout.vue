<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()

const navItems = [
  { to: '/', label: 'Inicio' },
  { to: '/favoritos', label: 'Favoritos' },
  { to: '/historial', label: 'Historial' },
]

function isActive(path) {
  return route.path === path
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-dark-navy text-white font-sans">
    <header class="bg-dark-card shadow-md sticky top-0 z-50">
      <nav class="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <RouterLink to="/" class="text-xl font-bold text-white hover:text-blue-primary transition">
          Weather App
        </RouterLink>
        <ul class="flex flex-wrap gap-2">
          <li v-for="item in navItems" :key="item.to">
            <RouterLink
              :to="item.to"
              :class="[
                'px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200',
                isActive(item.to)
                  ? 'bg-blue-primary text-white'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white',
              ]"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>
    </header>

    <main class="flex-1 px-4 py-8">
      <div class="max-w-5xl mx-auto">
        <RouterView />
      </div>
    </main>

    <footer class="bg-dark-card py-4 text-center text-gray-400 text-sm">
      Weather App — Vue 3 + Vite + Tailwind CSS
    </footer>
  </div>
</template>
