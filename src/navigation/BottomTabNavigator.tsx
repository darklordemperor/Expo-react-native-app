import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator, type BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS, RADIUS, SHADOW, SPACING } from '../constants/theme';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import ChatScreen from '../screens/ChatScreen';
import HomeScreen from '../screens/HomeScreen';
import OrdersScreen from '../screens/OrdersScreen';
import ProfileScreen from '../screens/ProfileScreen';

type TabParamList = {
  Chat: undefined;
  Analytics: undefined;
  Home: undefined;
  Orders: undefined;
  Profile: undefined;
};

type IconName = keyof typeof Ionicons.glyphMap;

interface TabIcon {
  active: IconName;
  inactive: IconName;
}

const Tab = createBottomTabNavigator<TabParamList>();

const ICONS: Record<keyof TabParamList, TabIcon> = {
  Chat: { inactive: 'chatbubble-outline', active: 'chatbubble' },
  Analytics: { inactive: 'bar-chart-outline', active: 'bar-chart' },
  Home: { inactive: 'map-outline', active: 'map' },
  Orders: { inactive: 'list-outline', active: 'list' },
  Profile: { inactive: 'person-outline', active: 'person' },
};

function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps): React.JSX.Element {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.tabBar, { bottom: Math.max(insets.bottom, SPACING.md) }]}>
      {state.routes.map((route, index) => {
        const routeName = route.name as keyof TabParamList;
        const isFocused = state.index === index;
        const icon = isFocused ? ICONS[routeName].active : ICONS[routeName].inactive;

        const onPress = (): void => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        if (routeName === 'Home') {
          return (
            <TouchableOpacity key={route.key} activeOpacity={0.85} onPress={onPress} style={styles.homeTab}>
              <Ionicons name={icon} size={28} color={COLORS.white} />
            </TouchableOpacity>
          );
        }

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityLabel={route.name}
            activeOpacity={0.85}
            onPress={onPress}
            style={styles.tabItem}
          >
            <Ionicons name={icon} size={25} color={isFocused ? COLORS.primary : COLORS.textMuted} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function BottomTabNavigator(): React.JSX.Element {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Chat" component={ChatScreen} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} options={{ title: 'Stats' }} />
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} options={{ title: 'Orders' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    ...SHADOW.card,
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: RADIUS.xl,
    borderWidth: 0.5,
    flexDirection: 'row',
    height: 72,
    left: SPACING.md,
    paddingHorizontal: SPACING.sm,
    position: 'absolute',
    right: SPACING.md,
  },
  tabItem: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  homeTab: {
    ...SHADOW.primary,
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    height: 64,
    justifyContent: 'center',
    marginBottom: SPACING.xl,
    width: 64,
  },
});
