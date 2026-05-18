import { useEffect, useRef } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import FloatingActionButton from '../components/FloatingActionButton';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../constants/theme';
import { useLocation } from '../hooks/useLocation';
import { useNotifications } from '../hooks/useNotifications';
import { MOCK_ROUTE } from '../services/mockData';
import { useStore } from '../store/useStore';

const GOOGLE_MAPS_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;

export default function HomeScreen(): React.JSX.Element {
  const mapRef = useRef<MapView | null>(null);
  const routeIndexRef = useRef<number>(0);
  const insets = useSafeAreaInsets();
  const setDriverLocation = useStore((state) => state.setDriverLocation);
  const driverLocation = useStore((state) => state.driverLocation);
  const { location, error } = useLocation();
  const { scheduleLocalNotification } = useNotifications();
  const hasMapKey = typeof GOOGLE_MAPS_KEY === 'string' && GOOGLE_MAPS_KEY.trim().length > 0;

  useEffect(() => {
    if (!hasMapKey) {
      return undefined;
    }

    setDriverLocation(MOCK_ROUTE[0]);
    const interval = setInterval(() => {
      const nextIndex = (routeIndexRef.current + 1) % MOCK_ROUTE.length;
      routeIndexRef.current = nextIndex;
      const nextLocation = MOCK_ROUTE[nextIndex];
      setDriverLocation(nextLocation);
      mapRef.current?.animateCamera(
        {
          center: nextLocation,
          zoom: 14,
        },
        { duration: 900 },
      );
    }, 2500);

    return () => clearInterval(interval);
  }, [hasMapKey, setDriverLocation]);

  const handleLearnMore = async (): Promise<void> => {
    try {
      await scheduleLocalNotification(
        'DeliveryTracker setup',
        'Add your Google Maps key to unlock the live tracking map.',
      );
    } catch (errorInfo) {
      console.warn('Learn more notification failed', errorInfo);
    }
  };

  if (!hasMapKey) {
    return (
      <SafeAreaView style={styles.fallback}>
        <View style={styles.fallbackPanel}>
          <Text style={styles.fallbackTitle}>Map unavailable</Text>
          <Text style={styles.fallbackText}>Add EXPO_PUBLIC_GOOGLE_MAPS_API_KEY to your .env file</Text>
          <Text style={styles.fallbackText}>All other tabs work without this key</Text>
          <TouchableOpacity style={styles.learnButton} onPress={() => void handleLearnMore()}>
            <Text style={styles.learnButtonText}>Learn more</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        showsUserLocation
        showsMyLocationButton={false}
        style={styles.map}
        initialRegion={{
          latitude: 13.7563,
          longitude: 100.5018,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Polyline coordinates={MOCK_ROUTE} strokeColor={COLORS.primary} strokeWidth={4} />
        {driverLocation ? (
          <Marker coordinate={driverLocation} title="Driver" description="Live delivery driver" />
        ) : null}
        {location ? <Marker coordinate={location} title="You" pinColor={COLORS.secondary} /> : null}
      </MapView>
      {error ? (
        <View style={[styles.banner, { top: insets.top + SPACING.sm }]}>
          <Text style={styles.bannerText}>{error}</Text>
        </View>
      ) : null}
      <FloatingActionButton
        icon="add"
        onPress={() => Alert.alert('New Order', 'Order creation coming soon')}
        style={[styles.fab, { bottom: insets.bottom + 112 }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  fallback: {
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
    flex: 1,
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  fallbackPanel: {
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    width: '100%',
  },
  fallbackTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  fallbackText: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZE.md,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  learnButton: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    marginTop: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  learnButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  banner: {
    backgroundColor: COLORS.dangerLight,
    left: SPACING.md,
    padding: SPACING.sm,
    position: 'absolute',
    right: SPACING.md,
    top: SPACING.lg,
    borderRadius: RADIUS.md,
  },
  bannerText: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.sm,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: SPACING.lg,
  },
});
