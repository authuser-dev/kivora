module.exports = {
	presets: ['module:@react-native/babel-preset', 'nativewind/babel'],
	env: {
		test: {
			presets: [
				'module:metro-react-native-babel-preset',
				'nativewind/babel',
			],
		},
	},
};
