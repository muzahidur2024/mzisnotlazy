import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://mzisnotlazy.com',
  integrations: [react()],
  // Starts fetching the next page as the finger goes down, while the paper unfolds.
  prefetch: { prefetchAll: true, defaultStrategy: 'tap' },
  devToolbar: { enabled: false },
});
