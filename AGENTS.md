# DeliveryTracker Agent Instructions

## Expo Docs Requirement
Expo has changed. Before writing code, read the exact versioned docs for this project:

https://docs.expo.dev/versions/v55.0.0/

This app currently uses Expo SDK 55. Prefer versioned Expo 55 documentation over latest unversioned examples when APIs differ.

## Project Overview
DeliveryTracker is an Expo managed React Native app using TypeScript strict mode. It is built as a delivery tracking portfolio app with five React Navigation bottom tabs:

- Home: live map tracking with a moving driver marker and route polyline
- Orders: searchable and filterable order list
- Chat: mock support chat with bot typing state
- Analytics: pure React Native View-based charts
- Profile: biometric auth, notification permission, persisted preferences, and logout

## Security Rules
- Never create `google-services.json` or `GoogleService-Info.plist`.
- Never hardcode API keys or secrets in `.ts`, `.tsx`, `.js`, `.json`, or docs.
- Never put real values in `.env.example`; keep variable values empty.
- Never use `process.env` directly in `app.json`; this project uses `app.config.js`.
- Google Maps must read only from `process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY`.
- The app must not crash when the Google Maps key is missing. Keep the Home fallback UI working.
- Keep `.env`, `.env.local`, `.env.production`, `google-services.json`, `GoogleService-Info.plist`, `android/`, and `ios/` ignored.
- Real keys are expected to come from EAS secrets at build time.

## Tech Stack
- Expo SDK 55 managed workflow
- React Native 0.83
- React 19
- TypeScript strict mode
- Zustand for shared state
- React Navigation v6 bottom tabs with a fully custom tab bar
- React Native StyleSheet only
- Ionicons from `@expo/vector-icons`
- No third-party UI libraries
- No chart libraries

## Important Files
- `App.tsx`: minimal root with `SafeAreaProvider` and `NavigationContainer`
- `app.config.js`: Expo config and native permission/plugin setup
- `eas.json`: EAS development, preview, and production build profiles
- `src/navigation/BottomTabNavigator.tsx`: custom bottom tab navigator
- `src/store/useStore.ts`: Zustand store and actions
- `src/services/mockData.ts`: all mock orders, route points, chat messages, and bot responses
- `src/constants/theme.ts`: shared colors, spacing, radii, font sizes, and shadows
- `src/hooks/`: reusable async and state hooks
- `src/components/`: typed reusable UI components
- `src/screens/`: the five tab screens

## Coding Conventions
- TypeScript must stay strict; do not introduce `any`.
- Components must define typed `Props` interfaces.
- Zustand actions must be typed in the store state interface.
- Async functions should use `try/catch`.
- Use `COLORS`, `SPACING`, `RADIUS`, and `FONT_SIZE` from `src/constants/theme.ts`.
- Do not add inline hex colors in screens, components, or navigation files.
- Keep mock data in `src/services/mockData.ts`.
- Use React Native `StyleSheet.create`; do not add NativeWind, styled-components, or UI kits.
- Charts must remain pure React Native `View` implementations.
- Use `npm.cmd` and `npx.cmd` on Windows if PowerShell blocks shim scripts.

## Feature Notes
- Home initializes `useNotifications` and `useLocation`.
- Home must show a polished fallback when `EXPO_PUBLIC_GOOGLE_MAPS_API_KEY` is empty.
- Driver location cycles through `MOCK_ROUTE` and updates the Zustand store.
- Orders shows skeleton loaders for the initial simulated loading delay.
- Chat must reject empty sends, show a typing indicator for the bot delay, and append a random mock response.
- Profile preference toggles persist with AsyncStorage.
- Biometric login must check hardware availability before authentication.
- Logout must show a confirmation alert before clearing the user.

## Validation Commands
Run these after meaningful changes:

```powershell
npx.cmd tsc --noEmit
npm.cmd run lint
npx.cmd expo install --check
npx.cmd expo config --type public
```

Useful security checks:

```powershell
rg 'AIza|sk-[A-Za-z0-9]' -n --glob '*.ts' --glob '*.tsx' --glob '*.js' --glob '*.json'
rg 'react-native-chart|victory|svg-charts|from .*(chart|charts)' src -n
rg '#[0-9A-Fa-f]{3,8}' src/screens src/components src/navigation -n
```

## Documentation Expectations
When changing architecture, update both:

- `README.md` for human setup and build instructions
- `CLAUDE.md` for AI/codebase handoff details

Keep EAS secret usage documented. Do not document real keys.
