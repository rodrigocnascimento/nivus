import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  server: {
    port: 8082,
    host: '0.0.0.0',
    allowedHosts: ['admin.testes.lat', 'localhost', '127.0.0.1'],
  },
  preview: {
    port: 8082,
    host: true,
  },
})

