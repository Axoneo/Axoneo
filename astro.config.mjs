// @ts-check
import { defineConfig } from 'astro/config';

// Static site for Axoneo, deployed on Cloudflare (axoneo.dev).
export default defineConfig({
  site: 'https://axoneo.dev',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
