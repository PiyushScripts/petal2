import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// @vitejs/plugin-react runs Babel (@babel/core) on our .jsx files: it adds React Fast Refresh
// (edits appear without a page reload) and debugging info to every component during development.
// Run `npm run babel:demo` to see Babel turn JSX into plain JavaScript.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // During development the Express API runs separately on port 5000
    proxy: {
      '/api': 'http://localhost:5000',
      '/uploads': 'http://localhost:5000'
    }
  }
});
