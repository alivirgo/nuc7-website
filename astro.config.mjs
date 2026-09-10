// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
	site: 'https://nuc7.com',
	trailingSlash: 'always',
	integrations: [sitemap({ filter: (page) => !/\/(site-stats|404|admin)(\/|$)/.test(new URL(page).pathname) })],
});
