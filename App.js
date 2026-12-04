import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';

// Colores base del tema oscuro de Fluxia+.
// Mas adelante se moveran a ThemeContext (Parte 6).
export const COLORS = {
  background: '#0a0a0a',
  surface: '#1a1a1a',
  surfaceAlt: '#2a2a2a',
  primary: '#FF0000',
  text: '#FFFFFF',
  textSecondary: '#CCCCCC',
  textMuted: '#888888',
  inactive: '#666666',
};

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
