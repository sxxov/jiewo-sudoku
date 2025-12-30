import * as p from 'node:path';
import { vitePluginTypescriptTransform } from 'vite-plugin-typescript-transform';
import { defineConfig, type Plugin } from 'vite';
import vitePluginDts from 'unplugin-dts/vite';
import viteTsconfigPaths from 'vite-tsconfig-paths';

const filename = new URL(import.meta.url).pathname;
const dirname = p.dirname(filename);

export default defineConfig({
	plugins: [
		vitePluginDts({
			include: ['packages/**/*'],
			exclude: ['**/*.test.ts'],
			bundleTypes: true,
			copyDtsFiles: true,
		}),
		viteTsconfigPaths(),
		vitePluginTypescriptTransform({
			enforce: 'pre',
			tsconfig: {
				location: p.join(dirname, 'tsconfig.json'),
			},
		}) as unknown as Plugin,
	],
	build: {
		minify: false,
		lib: {
			entry: {
				managed: 'packages/managed/index.ts',
				unmanaged: 'packages/unmanaged/index.ts',
				idiomatic: 'packages/idiomatic/index.ts',
			},
			formats: ['es'],
			fileName: (format, entryName) => `${entryName}.js`,
		},
		rollupOptions: {
			external: [
				'node:path',
				'node:fs',
				'node:fs/promises',
				'node:url',
				'typescript',
			],
		},
	},
});
