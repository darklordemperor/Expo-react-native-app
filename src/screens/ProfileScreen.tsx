import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuthentication from 'expo-local-authentication';
import * as Notifications from 'expo-notifications';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../constants/theme';
import { useStore } from '../store/useStore';

const BIOMETRIC_KEY = 'pref_biometric';
const NOTIFICATIONS_KEY = 'pref_notifications';
const DARKMODE_KEY = 'pref_darkmode';

interface PreferenceRowProps {
  label: string;
  value: boolean;
  onValueChange: () => void;
}

function PreferenceRow({ label, value, onValueChange }: PreferenceRowProps): React.JSX.Element {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Switch value={value} onValueChange={onValueChange} />
    </View>
  );
}

export default function ProfileScreen(): React.JSX.Element {
  const user = useStore((state) => state.user);
  const logout = useStore((state) => state.logout);
  const insets = useSafeAreaInsets();
  const [biometricEnabled, setBiometricEnabled] = useState<boolean>(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(false);
  const [darkModeEnabled, setDarkModeEnabled] = useState<boolean>(false);

  const displayUser = user ?? {
    name: 'Guest User',
    email: 'signed-out@deliverytracker.com',
    token: '',
  };

  useEffect(() => {
    const loadPreferences = async (): Promise<void> => {
      try {
        const [biometric, notifications, darkMode] = await Promise.all([
          AsyncStorage.getItem(BIOMETRIC_KEY),
          AsyncStorage.getItem(NOTIFICATIONS_KEY),
          AsyncStorage.getItem(DARKMODE_KEY),
        ]);
        setBiometricEnabled(biometric === 'true');
        setNotificationsEnabled(notifications === 'true');
        setDarkModeEnabled(darkMode === 'true');
      } catch (error) {
        console.warn('Unable to load profile preferences', error);
      }
    };

    void loadPreferences();
  }, []);

  const toggleBiometric = async (): Promise<void> => {
    try {
      if (biometricEnabled) {
        setBiometricEnabled(false);
        await AsyncStorage.setItem(BIOMETRIC_KEY, 'false');
        return;
      }

      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      if (!hasHardware) {
        Alert.alert('Biometrics not available on this device');
        return;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Enable biometric login',
      });

      if (result.success) {
        setBiometricEnabled(true);
        await AsyncStorage.setItem(BIOMETRIC_KEY, 'true');
      }
    } catch (error) {
      console.warn('Unable to toggle biometric preference', error);
    }
  };

  const toggleNotifications = async (): Promise<void> => {
    try {
      if (notificationsEnabled) {
        setNotificationsEnabled(false);
        await AsyncStorage.setItem(NOTIFICATIONS_KEY, 'false');
        return;
      }

      const permission = await Notifications.requestPermissionsAsync();
      if (permission.status !== Notifications.PermissionStatus.GRANTED) {
        Alert.alert('Notifications disabled', 'Enable notifications in system settings to receive delivery alerts.');
        return;
      }

      setNotificationsEnabled(true);
      await AsyncStorage.setItem(NOTIFICATIONS_KEY, 'true');
    } catch (error) {
      console.warn('Unable to toggle notifications preference', error);
    }
  };

  const toggleDarkMode = async (): Promise<void> => {
    try {
      const nextValue = !darkModeEnabled;
      setDarkModeEnabled(nextValue);
      await AsyncStorage.setItem(DARKMODE_KEY, String(nextValue));
    } catch (error) {
      console.warn('Unable to toggle dark mode preference', error);
    }
  };

  const confirmLogout = (): void => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: logout,
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + SPACING.md, paddingBottom: insets.bottom + 120 }]}
    >
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{displayUser.name.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={styles.profileText}>
          <Text style={styles.name}>{displayUser.name}</Text>
          <Text style={styles.email}>{displayUser.email}</Text>
          <TouchableOpacity onPress={() => Alert.alert('Coming soon')}>
            <Text style={styles.editLink}>Edit profile</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.divider} />
      <Text style={styles.sectionTitle}>Preferences</Text>
      <PreferenceRow label="Biometric Login" value={biometricEnabled} onValueChange={() => void toggleBiometric()} />
      <PreferenceRow
        label="Push Notifications"
        value={notificationsEnabled}
        onValueChange={() => void toggleNotifications()}
      />
      <PreferenceRow label="Dark Mode" value={darkModeEnabled} onValueChange={() => void toggleDarkMode()} />
      <View style={styles.divider} />
      <Text style={styles.sectionTitle}>Account</Text>
      <View style={styles.row}>
        <Text style={styles.rowLabel}>App Version</Text>
        <Text style={styles.rowValue}>1.0.0</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.rowLabel}>Build</Text>
        <Text style={styles.rowValue}>development</Text>
      </View>
      <TouchableOpacity style={styles.row} onPress={() => Alert.alert('Support', 'Contact: support@deliverytracker.com')}>
        <Text style={styles.rowLabel}>Support</Text>
        <Text style={styles.rowValue}>Contact</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.logoutButton} onPress={confirmLogout}>
        <Text style={styles.logoutText}>Log out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    flex: 1,
  },
  content: {
    padding: SPACING.md,
  },
  profileHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: SPACING.md,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.full,
    height: 64,
    justifyContent: 'center',
    width: 64,
  },
  avatarText: {
    color: COLORS.secondary,
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
  },
  profileText: {
    flex: 1,
  },
  name: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
  },
  email: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xs,
  },
  editLink: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
  divider: {
    backgroundColor: COLORS.border,
    height: 0.5,
    marginVertical: SPACING.lg,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
  },
  rowLabel: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
  },
  rowValue: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZE.md,
    textAlign: 'right',
  },
  logoutButton: {
    alignItems: 'center',
    borderColor: COLORS.danger,
    borderRadius: RADIUS.lg,
    borderWidth: 0.5,
    marginTop: SPACING.lg,
    padding: SPACING.md,
  },
  logoutText: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
});
