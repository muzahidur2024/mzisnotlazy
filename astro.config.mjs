import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://mzisnotlazy.com',
  integrations: [react()],
  devToolbar: { enabled: false },
});
