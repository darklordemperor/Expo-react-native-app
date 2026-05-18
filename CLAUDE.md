## Project Overview
DeliveryTracker is an Expo managed React Native app for Android and iOS. It is a portfolio delivery tracking app built for an EAS development client APK, with a map fallback when no Google Maps key is available.

## Architecture
The app starts in `App.tsx`, wraps React Navigation in `SafeAreaProvider`, and renders `src/navigation/BottomTabNavigator.tsx`. Screens read shared app state from `src/store/useStore.ts`, call feature hooks from `src/hooks`, and render typed components from `src/components`. Static data lives in `src/services/mockData.ts`; notification setup lives in `src/services/notifications.ts`.

## Screen Map
| Screen | File | Tab Position | Primary Purpose | Key Hook Used |
| --- | --- | --- | --- | --- |
| Home | `src/screens/HomeScreen.tsx` | 1 | Map tracking, driver route, fallback UI | `useLocation`, `useNotifications` |
| Orders | `src/screens/OrdersScreen.tsx` | 2 | Search, filter, refresh orders | `useOrders` |
| Chat | `src/screens/ChatScreen.tsx` | 3 | Mock support chat | `useChat` |
| Analytics | `src/screens/AnalyticsScreen.tsx` | 4 | Stats and pure View charts | Zustand selector |
| Profile | `src/screens/ProfileScreen.tsx` | 5 | Preferences, biometrics, logout | Zustand selector |

## Custom Hooks
- `useLocation`, `src/hooks/useLocation.ts`: requests foreground location permission, watches high accuracy device location, and returns `{ location, error, loading }`.
- `useOrders`, `src/hooks/useOrders.ts`: reads orders from Zustand, simulates first-load and refresh states, and returns `{ orders, loading, refreshing, refresh }`.
- `useNotifications`, `src/hooks/useNotifications.ts`: requests notification permissions, stores the Expo push token locally, registers listeners, schedules local notifications, and returns `{ expoPushToken, scheduleLocalNotification, permissionGranted }`.
- `useChat`, `src/hooks/useChat.ts`: sends user messages, simulates typing, appends randomized bot replies, and returns `{ messages, isBotTyping, sendMessage }`.

## Zustand Store
State fields:
- `user: User | null`
- `orders: Order[]`
- `activeOrder: Order | null`
- `driverLocation: LatLng | null`
- `chatMessages: ChatMessage[]`
- `isBotTyping: boolean`
- `analytics: AnalyticsData`

Actions:
- `setDriverLocation: (loc: LatLng) => void`
- `setActiveOrderById: (id: string) => void`
- `addChatMessage: (message: ChatMessage) => void`
- `setBotTyping: (typing: boolean) => void`
- `setOrders: (orders: Order[]) => void`
- `logout: () => void`

## Component Inventory
- `FloatingActionButton`: props `{ onPress: () => void, icon: IconName, style?: ViewStyle }`; renders a circular Ionicons action button.
- `OrderCard`: props `{ order: Order }`; renders order id, status, recipient, address, timestamp, and amount.
- `SkeletonLoader`: props `{ height: number, width?: number | string, style?: ViewStyle }`; renders an animated loading placeholder.
- `StatusBadge`: props `{ status: OrderStatus }`; renders a colored status pill.
- `ChatBubble`: props `{ message: ChatMessage }`; renders user and bot chat bubbles with timestamps.
- `TypingIndicator`: props `{ isBotTyping: boolean }`; renders animated bot typing dots.
- `BarChart`: props `{ data: WeeklyDataPoint[], maxHeight?: number }`; renders a pure View bar chart.
- `StatCard`: props `{ label: string, value: string | number, icon: IconName }`; renders a metric card with an Ionicons icon.

## Coding Conventions
- TypeScript strict, no any
- COLORS/SPACING/RADIUS/FONT_SIZE always from theme.ts
- Mock data always from mockData.ts
- Never inline API keys
- Error and loading states required on all screens

## How to Add a New Screen
1. Create the screen file in `src/screens`.
2. Type all props and local state.
3. Use constants from `src/constants/theme.ts`.
4. Add feature hooks in `src/hooks` if the screen has reusable async behavior.
5. Register the screen in `src/navigation/BottomTabNavigator.tsx`.
6. Add or update Zustand state/actions only when the data is shared across screens.

## How to Add a New Zustand Action
1. Add the action signature to `StoreState` in `src/store/useStore.ts`.
2. Implement the action inside the `create<StoreState>` initializer.
3. Keep action parameters typed with project types from `src/types`.
4. Use selectors in screens and hooks instead of reading the entire store.
5. Add mock data in `src/services/mockData.ts` if the action needs seeded state.

## Mock Data Notes
Orders, chat starter messages, bot responses, analytics data, and map route coordinates are mocked. They live in `src/services/mockData.ts` except analytics initialization, which is seeded in `src/store/useStore.ts`. Replace mocks by creating API services, then call `setOrders` and new typed store actions from hooks.

## Known Limitations
- Maps require dev client build, fallback shown in Expo Go
- Chat responses are random mock strings, not real AI
- Analytics data is static - not connected to real order data
- Push notifications require physical device or emulator with Google Play

## EAS Build Notes
- Development profile builds debug APK for physical device testing
- Production profile builds AAB for Play Store
- Google Maps key must be set as EAS secret before building
