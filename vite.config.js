import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import plugin from 'eslint-plugin-react-hooks'

// https://vite.dev/config/
export default defineConfig({
  base:"/Counter-App/",
  plugins: [
    react({
      babel:{
        plugins: [['babel-plugin-react-compiler']],
      },
      }),
   ],
})
