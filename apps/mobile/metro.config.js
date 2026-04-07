const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');
const {withNativeWind} = require('nativewind/metro');
const path = require('path');

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, '../..');

/**
 * Metro configuration for a pnpm monorepo with Nativewind.
 * https://facebook.github.io/metro/docs/configuration
 * https://www.nativewind.dev/docs/getting-started/installation/frameworkless
 */
const config = mergeConfig(getDefaultConfig(projectRoot), {
	watchFolders: [monorepoRoot],
	resolver: {
		nodeModulesPaths: [
			path.resolve(projectRoot, 'node_modules'),
			path.resolve(monorepoRoot, 'node_modules'),
		],
	},
});

module.exports = withNativeWind(config, {input: './global.css'});
