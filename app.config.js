export default {
  expo: {
    name: "DeliveryTracker",
    slug: "delivery-tracker",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    splash: {
      image: "./assets/splash.png",
      resizeMode: "contain",
      backgroundColor: "#7F77DD"
    },
    ios: {
      supportsTablet: false,
      bundleIdentifier: "com.deliverytracker.app",
      infoPlist: {
        NSCameraUsageDescription: "Camera is used to scan parcel QR codes",
        NSLocationWhenInUseUsageDescription: "Location is used to show your position on the delivery map",
        NSFaceIDUsageDescription: "Face ID is used for secure app login"
      }
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#7F77DD"
      },
      package: "com.deliverytracker.app",
      permissions: [
        "CAMERA",
        "ACCESS_FINE_LOCATION",
        "ACCESS_COARSE_LOCATION",
        "RECEIVE_BOOT_COMPLETED",
        "VIBRATE",
        "USE_BIOMETRIC",
        "USE_FINGERPRINT"
      ],
      config: {
        googleMaps: {
          apiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY
        }
      }
    },
    plugins: [
      "expo-dev-client",
      [
        "expo-camera",
        { cameraPermission: "Allow DeliveryTracker to access your camera to scan parcel QR codes." }
      ],
      [
        "expo-location",
        { locationAlwaysAndWhenInUsePermission: "Allow DeliveryTracker to use your location for live map tracking." }
      ],
      "expo-local-authentication",
      [
        "expo-notifications",
        {
          icon: "./assets/icon.png",
          color: "#7F77DD",
          sounds: []
        }
      ]
    ],
    extra: {
      eas: {
        projectId: "your-eas-project-id-here"
      }
    }
  }
};
