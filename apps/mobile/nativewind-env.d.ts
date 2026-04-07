/// <reference types="nativewind/types" />

declare global {
	namespace React {
		namespace JSX {
			interface IntrinsicElements {
				View: import('react-native').ViewProps & {className?: string};
				Text: import('react-native').TextProps & {className?: string};
				ScrollView: import('react-native').ScrollViewProps & {
					className?: string;
				};
				SafeAreaView: import('react-native-safe-area-context').SafeAreaViewProps & {
					className?: string;
				};
				Pressable: import('react-native').PressableProps & {
					className?: string;
				};
				Image: import('react-native').ImageProps & {className?: string};
				TouchableOpacity: import('react-native').TouchableOpacityProps & {
					className?: string;
				};
				Modal: import('react-native').ModalProps & {className?: string};
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				FlatList: import('react-native').FlatListProps<any> & {
					className?: string;
				};
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				SectionList: import('react-native').SectionListProps<any> & {
					className?: string;
				};
			}
		}
	}
}

export {};
