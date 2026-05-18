import { useEffect, useState } from 'react';
import * as Location from 'expo-location';

import type { LatLng } from '../types';

interface UseLocationResult {
  location: LatLng | null;
  error: string | null;
  loading: boolean;
}

export const useLocation = (): UseLocationResult => {
  const [location, setLocation] = useState<LatLng | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let subscription: Location.LocationSubscription | null = null;
    let mounted = true;

    const startWatching = async (): Promise<void> => {
      try {
        const permission = await Location.requestForegroundPermissionsAsync();
        if (permission.status !== Location.PermissionStatus.GRANTED) {
          if (mounted) {
            setError('Location permission denied');
            setLoading(false);
          }
          return;
        }

        subscription = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.High,
            distanceInterval: 10,
          },
          (position) => {
            if (mounted) {
              setLocation({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
              });
              setError(null);
              setLoading(false);
            }
          },
        );
      } catch (watchError) {
        if (mounted) {
          setError('Unable to read current location');
          setLoading(false);
        }
        console.warn('Location watch failed', watchError);
      }
    };

    void startWatching();

    return () => {
      mounted = false;
      subscription?.remove();
    };
  }, []);

  return { location, error, loading };
};
