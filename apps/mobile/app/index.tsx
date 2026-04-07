import React from 'react';
import {SafeAreaView, ScrollView, StatusBar, Text, View} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';

export default function App(): React.JSX.Element {
	return (
		<SafeAreaProvider>
			<StatusBar barStyle="dark-content" />
			<AppContent />
		</SafeAreaProvider>
	);
}

function AppContent(): React.JSX.Element {
	return (
		<SafeAreaView className="flex-1">
			<ScrollView className="flex-1 bg-white">
				<View className="flex-1 items-center justify-center px-4 py-8">
					<Text className="text-4xl font-bold text-gray-900 mb-4">
						React Native with Tailwind
					</Text>
					<Text className="text-lg text-gray-600 text-center mb-8">
						Welcome to your React Native app with Nativewind
						(Tailwind CSS)
					</Text>

					<View className="bg-blue-500 px-6 py-3 rounded-lg mb-4">
						<Text className="text-white font-bold text-center">
							Get Started
						</Text>
					</View>

					<Text className="text-sm text-gray-500 text-center">
						Edit app/index.tsx to get started
					</Text>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
