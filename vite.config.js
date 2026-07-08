import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base = имя репозитория, чтобы сборка работала на GitHub Pages
export default defineConfig({
  base: '/Integrator/',
  plugins: [vue()],
})
