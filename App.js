import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

import AppNavigator from './src/navigation/AppNavigator';
import { ProfileProvider } from './src/context/ProfileContext';
import { AddonProvider } from './src/context/AddonContext';

// Reexportado por compatibilidad. Las pantallas ya importan de src/theme/colors.
export { COLORS } from './src/theme/colors';

const INTRO_SEEN_KEY = 'hasSeenIntro';

export default function App() {
  // Comprobamos si el usuario ya vio la intro antes de montar la navegacion,
  // para que la primera pantalla sea la correcta y no haya un salto visible.
  const [checking, setChecking] = useState(true);
  const [startWithIntro, setStartWithIntro] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(INTRO_SEEN_KEY)
      .then((v) => setStartWithIntro(v !== 'true'))
      .catch(() => setStartWithIntro(true))
      .finally(() => setChecking(false));
  }, []);

  if (checking) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color="#FF0000" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <ProfileProvider>
        <AddonProvider>
          <NavigationContainer>
            <StatusBar style="light" />
            <AppNavigator initialRouteName={startWithIntro ? 'Intro' : 'MainTabs'} />
          </NavigationContainer>
        </AddonProvider>
      </ProfileProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
