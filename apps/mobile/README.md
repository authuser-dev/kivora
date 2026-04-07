# Mobile App

App de React Native **0.84.1** con Tailwind CSS via [Nativewind](https://www.nativewind.dev/), sin Expo, integrada en el monorepo Turbo.

## Requisitos

| Herramienta     | Versión mínima |
| --------------- | -------------- |
| Node.js         | >= 22          |
| pnpm            | >= 9           |
| Xcode (iOS)     | >= 15          |
| CocoaPods (iOS) | >= 1.14        |
| JDK (Android)   | >= 17          |
| Android Studio  | >= Hedgehog    |

> Consulta [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment) para instrucciones detalladas.

## Setup inicial

```bash
# Desde la raíz del monorepo
pnpm install

# Instalar CocoaPods (solo iOS)
pnpm mobile:setup
```

## Scripts

### Desde la raíz del monorepo

```bash
pnpm dev:metro      # Inicia Metro bundler con reset de caché
pnpm dev:android    # Compila e instala en device/emulador Android
pnpm dev:ios        # Compila e instala en simulador iOS
pnpm mobile:setup   # Instala CocoaPods (solo iOS)
```

### Desde apps/mobile

```bash
pnpm dev            # Inicia Metro bundler
pnpm run-android    # Compila e instala en Android
pnpm run-ios        # Compila e instala en iOS
pnpm build:android  # Build release APK
pnpm build:ios      # Build release iOS
pnpm lint           # ESLint
pnpm check-types    # TypeScript check
pnpm test           # Jest tests
pnpm pod:install    # Instalar CocoaPods
pnpm reset          # Metro doctor + reset caché
```

## Desarrollo

### Android

1. Conecta tu device Android o abre un emulador.
2. Activa **USB Debugging** en el device.
3. Verifica la conexión:
    ```bash
    adb devices
    ```
4. Arranca la app:
    ```bash
    # Desde la raíz
    pnpm dev:android
    ```

### iOS

1. Instala CocoaPods (primera vez):
    ```bash
    pnpm mobile:setup
    ```
2. Arranca la app:

    ```bash
    # Desde la raíz
    pnpm dev:ios

    # O abre en Xcode
    open apps/mobile/ios/mobile.xcworkspace
    ```

## Estructura

```
apps/mobile/
├── app/
│   └── index.tsx          # Componente raíz
├── android/               # Proyecto nativo Android
├── ios/                   # Proyecto nativo iOS
├── __tests__/
│   └── app.test.tsx       # Tests del componente raíz
├── app.json               # Nombre y config de la app
├── babel.config.js        # Babel (preset React Native)
├── index.js               # Entry point
├── jest.config.js         # Configuración Jest
├── metro.config.js        # Metro bundler
├── tailwind.config.js     # Tailwind CSS
└── tsconfig.json          # TypeScript
```

## Tailwind con Nativewind

Tailwind CSS funciona en React Native via Nativewind. Usa `styled()` para aplicar clases:

```tsx
import {View, Text} from 'react-native';
import {styled} from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);

export default function MyComponent() {
	return (
		<StyledView className="flex-1 items-center justify-center bg-white">
			<StyledText className="text-lg font-bold text-blue-500">
				Hello Tailwind!
			</StyledText>
		</StyledView>
	);
}
```

## Notas pnpm + Gradle

Gradle requiere que `@react-native/gradle-plugin` esté en `apps/mobile/node_modules/@react-native/`.
Esta dependencia está declarada explícitamente en `package.json` para forzar que pnpm la exponga localmente (no solo en el store virtual).

## Documentación

- [React Native Docs](https://reactnative.dev)
- [Nativewind Docs](https://www.nativewind.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [React Native CLI](https://github.com/react-native-community/cli)

- [React Native Docs](https://reactnative.dev)
- [Nativewind Docs](https://www.nativewind.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com)
