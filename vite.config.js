import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  // Relative asset URLs work for both project pages and username.github.io sites.
  base: './',
})
