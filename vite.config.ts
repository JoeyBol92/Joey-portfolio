import adapter from '@sveltejs/adapter-netlify';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ mode }) => ({
	plugins: [
		enhancedImages(),
		sveltekit({
			preprocess: vitePreprocess(),
			// adapter-auto only supports some environments, see https://kit.svelte.dev/docs/adapter-auto for a list.
			// If your environment is not supported or you settled on a specific environment, switch out the adapter.
			// See https://kit.svelte.dev/docs/adapters for more information about adapters.
			adapter: adapter({
				// if true, will create a Netlify Edge Function rather
				// than using standard Node-based functions
				edge: false,

				// if true, will split your app into multiple functions
				// instead of creating a single one for the entire app.
				// if `edge` is true, this option cannot be used
				split: false
			})
		})
	],
	test: { include: ['src/**/*.{test,spec}.{js,ts}'] },
	resolve: {
		alias: {
			$img: mode === 'production' ? './static/img' : '../img'
		}
	}
}));
