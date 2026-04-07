// NOTE: React Native testing with Jest in monorepo context has compatibility issues.
// The preset 'react-native' includes setupFiles that contain ES modules not compatible
// with Jest's default transpilation. To enable this:
// 1. Ensure Babel config in babel.config.js has proper env.test configuration
// 2. Consider using detox for integration testing instead of Jest
// 3. Or: Replace 'preset: react-native' with minimal Jest config for unit tests only

module.exports = {
	preset: 'react-native',
	moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
	testPathIgnorePatterns: [
		'/node_modules/',
		'/android/',
		'/ios/',
		'/build/',
		'__tests__',
	],
	transformIgnorePatterns: [
		'node_modules/(?!(react-native|@react-native|@react-native-community|react-native-reanimated|react-native-worklets|nativewind|react-native-css-interop)/)',
	],
};
