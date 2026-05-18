# DeliveryTracker

DeliveryTracker is a React Native Expo portfolio app for live parcel delivery tracking, order management, support chat, analytics, and account preferences.

## Features
- Tab 1 Home: Live GPS map tracking with animated driver marker and route polyline
- Tab 2 Orders: Searchable and filterable order list with skeleton loading
- Tab 3 Chat: Mock AI support chat with typing indicator and 6 randomized responses
- Tab 4 Analytics: Pure React Native bar charts and stats without any chart library
- Tab 5 Profile: Biometric auth, push notifications, and persisted preferences

## Tech Stack
| Category | Technology |
| --- | --- |
| Framework | Expo SDK 55 managed workflow |
| Language | TypeScript strict mode |
| State Management | Zustand |
| Navigation | React Navigation v6 bottom tabs |
| Maps | react-native-maps |
| Camera | expo-camera |
| Auth | expo-local-authentication |
| Notifications | expo-notifications |
| Storage | AsyncStorage, expo-secure-store |
| Build | EAS Build development client APK |

## Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI
- EAS CLI: npm install -g eas-cli
- Expo account (free at expo.dev)

### Installation
1. git clone and cd into project
2. npm install
3. cp .env.example .env

### Google Maps API Key Setup
1. Go to https://console.cloud.google.com
2. Create a new project or select existing
3. Go to APIs and Services > Library
4. Enable: Maps SDK for Android, Maps SDK for iOS, Directions API
5. Go to APIs and Services > Credentials
6. Create API Key
7. Restrict the key: Application restrictions > Android apps
   Add package name: com.deliverytracker.app
   Add your debug SHA-1 fingerprint:
   keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android
8. Paste the key into your .env file as EXPO_PUBLIC_GOOGLE_MAPS_API_KEY

### Firebase Setup (for push notifications)
1. Go to https://console.firebase.google.com
2. Create project > Add Android app > package name: com.deliverytracker.app
3. Download google-services.json
4. Place at android/app/google-services.json
5. This file is in .gitignore - never commit it

### Building the Dev Client APK

Set EAS secret (keeps key off GitHub):
```bash
eas secret:create --scope project --name EXPO_PUBLIC_GOOGLE_MAPS_API_KEY --value YOUR_KEY
```

Build:
```bash
eas build --platform android --profile development
```

Download the APK link from EAS dashboard and install on your device.

### Running the App
```bash
npx expo start --dev-client
```

Scan QR code with your phone camera (not Expo Go)

### Testing Without Google Maps Key
The Home tab shows a fallback UI without crashing.
Tabs 2 through 5 work fully without any API key.
Run with npx expo start in Expo Go to test non-map tabs quickly.

## Project Structure
```text
src/
  navigation/
    BottomTabNavigator.tsx
  screens/
    HomeScreen.tsx
    OrdersScreen.tsx
    ChatScreen.tsx
    AnalyticsScreen.tsx
    ProfileScreen.tsx
  components/
    FloatingActionButton.tsx
    OrderCard.tsx
    SkeletonLoader.tsx
    StatusBadge.tsx
    ChatBubble.tsx
    TypingIndicator.tsx
    BarChart.tsx
    StatCard.tsx
  hooks/
    useLocation.ts
    useOrders.ts
    useNotifications.ts
    useChat.ts
  store/
    useStore.ts
  services/
    notifications.ts
    mockData.ts
  types/
    index.ts
  constants/
    theme.ts
```

## Security
- API keys are never committed to git
- .env and google-services.json are in .gitignore
- Google Maps key is restricted by package name and SHA-1 in Google Cloud Console
- EAS secrets inject keys at build time only
- expo-secure-store used for sensitive token storage

## License
MIT
