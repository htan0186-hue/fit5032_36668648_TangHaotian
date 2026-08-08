import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: process.env.NODE_ENV === 'production'
    ? '/fit5032_36668648_TangHaotian/'
    : '/',
  plugins: [vue()],
})
