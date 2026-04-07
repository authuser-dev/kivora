/**
 * React Native App with Nativewind (Tailwind CSS)
 * https://www.nativewind.dev/docs/getting-started/installation/frameworkless
 *
 * @format
 */

import {Pressable, ScrollView, StatusBar, Text, View} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';

function App() {
	return (
		<SafeAreaProvider>
			<StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
			<AppContent />
		</SafeAreaProvider>
	);
}

function AppContent() {
	return (
		<View className="flex-1 bg-white">
			<ScrollView className="flex-1">
				<View className="items-center justify-center px-4 py-8">
					<Text className="text-4xl font-bold text-gray-900 mb-4">
						React Native + Tailwind
					</Text>

					<Text className="text-lg text-gray-600 text-center mb-8">
						Welcome to your Nativewind app with Tailwind CSS styling
					</Text>

					<View className="w-full gap-3 mb-8">
						<Pressable className="bg-blue-500 px-6 py-3 rounded-lg active:bg-blue-600">
							<Text className="text-white font-bold text-center text-base">
								Primary Action
							</Text>
						</Pressable>

						<Pressable className="bg-gray-200 px-6 py-3 rounded-lg active:bg-gray-300">
							<Text className="text-gray-900 font-bold text-center text-base">
								Secondary Action
							</Text>
						</Pressable>
					</View>

					<View className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8 w-full">
						<Text className="text-sm text-blue-900 text-center">
							Edit App.tsx to customize this screen
						</Text>
					</View>

					<View className="gap-4">
						<Text className="text-gray-700 text-center">
							✓ Tailwind utilities applied via className
						</Text>
						<Text className="text-gray-700 text-center">
							✓ SafeAreaProvider enabled
						</Text>
						<Text className="text-gray-700 text-center">
							✓ Nativewind frameworkless setup
						</Text>
					</View>
				</View>
			</ScrollView>
		</View>
	);
}

export default App;
