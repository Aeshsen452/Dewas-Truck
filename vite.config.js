import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


export default defineConfig(({ mode }) => {

  const { VITE_API_URL } = loadEnv(mode, process.cwd(), '');

  console.log("Backend URL:", VITE_API_URL);

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        "/api": VITE_API_URL ? {
          target: VITE_API_URL,
          changeOrigin: true,
        } : ""
      }
    }
  }

});
