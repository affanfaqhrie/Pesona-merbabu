// Konfigurasi Vite: mengaktifkan plugin React agar JSX bisa dipakai
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
