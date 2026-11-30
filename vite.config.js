import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { adapter } from 'sveltekit-adapter-aws';

export default defineConfig({
	plugins: [
		sveltekit({
			inlineStyleThreshold: 8096,
			prerender: { crawl: false },
			adapter: adapter({
				stackName: 'sveltekit-adapter-aws-advanced-app',
				cdkProjectPath: 'infrastructure/deploy.js'
			})
		})
	]
});
