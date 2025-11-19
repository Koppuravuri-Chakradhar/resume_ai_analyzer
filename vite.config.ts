import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // The third parameter '' means load ALL env vars, not just those starting with VITE_
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [react()],
    server: {
      port: 3000
    },
    // This defines the process.env.API_KEY global so it works in the browser
    define: {
      'process.env.API_KEY': JSON.stringify(env.API_KEY)
    }
  };
});