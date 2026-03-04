import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // এটি নিশ্চিত করুন
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(), 
    tailwindcss(),
  ],
})