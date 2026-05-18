import { useCallback, useEffect, useState } from 'react';
import * as Notifications from 'expo-notifications';

import '../services/notifications';

interface UseNotificationsResult {
  expoPushToken: string | null;
  scheduleLocalNotification: (title: string, body: string) => Promise<void>;
  permissionGranted: boolean;
}

export const useNotifications = (): UseNotificationsResult => {
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);
  const [permissionGranted, setPermissionGranted] = useState<boolean>(false);

  useEffect(() => {
    let mounted = true;

    const register = async (): Promise<void> => {
      try {
        const existing = await Notifications.getPermissionsAsync();
        const finalStatus =
          existing.status === Notifications.PermissionStatus.GRANTED
            ? existing
            : await Notifications.requestPermissionsAsync();

        if (!mounted) {
          return;
        }

        const granted = finalStatus.status === Notifications.PermissionStatus.GRANTED;
        setPermissionGranted(granted);

        if (granted) {
          try {
            const token = await Notifications.getExpoPushTokenAsync();
            if (mounted) {
              setExpoPushToken(token.data);
            }
          } catch (tokenError) {
            console.warn('Push token unavailable', tokenError);
          }
        }
      } catch (permissionError) {
        console.warn('Notification permission request failed', permissionError);
      }
    };

    void register();

    const receivedSubscription = Notifications.addNotificationReceivedListener(() => undefined);
    const responseSubscription = Notifications.addNotificationResponseReceivedListener(() => undefined);

    return () => {
      mounted = false;
      receivedSubscription.remove();
      responseSubscription.remove();
    };
  }, []);

  const scheduleLocalNotification = useCallback(async (title: string, body: string): Promise<void> => {
    try {
      await Notifications.scheduleNotificationAsync({
        content: { title, body },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 1,
        },
      });
    } catch (error) {
      console.warn('Unable to schedule local notification', error);
    }
  }, []);

  return { expoPushToken, scheduleLocalNotification, permissionGranted };
};
