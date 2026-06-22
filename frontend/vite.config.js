import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Dev proxy so you can run frontend without Docker:
    // set VITE_API_URL=http://localhost:8000 in .env.local instead
  },
});
