// @ts-check
import { defineConfig } from 'astro/config';

// SITE and BASE_PATH are set by the GitHub Pages workflow. Locally they fall back
// to the custom domain at the root.
export default defineConfig({
  site: process.env.SITE || 'https://www.samuelpowellweb.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
});
