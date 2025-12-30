import * as p from 'node:path';
import { defineConfig, mergeConfig } from 'vitest/config';
import config from './vite.config';

export default mergeConfig(
	config,
	defineConfig({
		test: {
			resolveSnapshotPath(path, extension) {
				return p.join(
					p.dirname(path),
					'[snapshots]',
					`${p.basename(path)}.${extension}`,
				);
			},
		},
	}),
);
