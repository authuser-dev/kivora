import {config} from '@repo/eslint/base';

export default [
	{
		ignores: [
			'dist/**',
			'build/**',
			'node_modules/**',
			'.eslintrc.js',
			'.prettierrc.js',
			'babel.config.js',
			'jest.config.js',
			'metro.config.js',
			'react-native.config.js',
			'tailwind.config.js',
			'android/**',
			'ios/**',
		],
	},
	...config,
];
