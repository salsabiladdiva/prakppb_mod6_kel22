import { useEffect, useCallback, useState } from "react"; // Tambahkan useCallback dan useState
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Dimensions, Platform } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { enableScreens } from "react-native-screens";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { MonitoringScreen } from "./src/screens/MonitoringScreen.js";
import { ControlScreen } from "./src/screens/ControlScreen.js";
import { assertConfig } from "./src/services/config.js";
// Import library untuk mengontrol splash screen
import * as SplashScreen from 'expo-splash-screen'; 

const Tab = createBottomTabNavigator();

enableScreens(true);

// Mencegah splash screen menghilang secara otomatis sebelum kita siap
SplashScreen.preventAutoHideAsync();

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // 1. Lakukan tugas-tugas startup yang penting di sini (misalnya, memuat fonts)
        // Expo sudah memiliki dependensi expo-font, jadi
        // memuat aset adalah contoh yang baik.
        // Anda juga dapat memanggil assertConfig() di sini untuk memastikan konfigurasi sudah dibaca.
        assertConfig(); 

      } catch (e) {
        console.warn(e);
      } finally {
        // 2. Tandai bahwa aplikasi siap dan sembunyikan splash screen
        setAppIsReady(true);
        await SplashScreen.hideAsync();
      }
    }

    prepare();
  }, []);

  const theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: "#f8f9fb",
    },
  };
  
  // Jangan render apa pun (tetap tampilkan splash screen) sampai appIsReady bernilai true
  if (!appIsReady) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer theme={theme}>
          <Tab.Navigator
            screenOptions={({ route }) => ({
              headerShown: true,
              headerTitle: "IOTWatch",
              headerTitleAlign: "center",
              headerTintColor: "#1f2937",
              headerStyle: { 
                backgroundColor: "#f8f9fb",
              },
              headerTitleStyle: { fontWeight: "600", fontSize: 18 },
              tabBarActiveTintColor: "#2563eb",
              tabBarInactiveTintColor: "#94a3b8",
              tabBarIcon: ({ color, size, focused }) => {
                const iconName = route.name === "Monitoring" ? "analytics" : "options";
                return <Ionicons name={iconName} size={size} color={color} />;
              },
              tabBarLabel: route.name === "Monitoring" ? "Monitoring" : "Control",
              tabBarStyle: {
                backgroundColor: "#f8f9fb",
                borderTopColor: "#e5e7eb",
                borderTopWidth: 1,
                height: Platform.OS === "android" ? 60 : 80,
                paddingBottom: Platform.OS === "android" ? 8 : 16,
                paddingTop: 4,
                elevation: 4,
                shadowColor: "#000",
                shadowOpacity: 0.05,
                shadowRadius: 4,
                shadowOffset: { width: 0, height: -1 },
              },
              tabBarLabelStyle: {
                fontSize: 12,
                fontWeight: "500",
                marginBottom: Platform.OS === "android" ? 4 : 8,
              },
            })}
            sceneContainerStyle={{
              backgroundColor: "#f8f9fb",
            }}
          >
            <Tab.Screen 
              name="Monitoring" 
              component={MonitoringScreen}
              options={{
                title: "Monitoring",
              }}
            />
            <Tab.Screen 
              name="Control" 
              component={ControlScreen}
              options={{
                title: "Control",
              }}
            />
          </Tab.Navigator>
        </NavigationContainer>  
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}