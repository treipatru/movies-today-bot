import { config } from 'dotenv';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	resolve: {
		tsconfigPaths: true,
	},
	test: {
		alias: {
			'@/': new URL('./src/', import.meta.url).pathname,
		},
		env: {
			...config({ path: './.env.test', quiet: true }).parsed,
		},
		coverage: {
			provider: 'istanbul',
			include: ['src/**/*.ts'],
			exclude: [
				'dist/**/*.*',
				'src/**/*.spec.ts',
				'src/test/**/*.*',
				'src/types/*.*',
			],
		},
		globals: true,
	},
});
