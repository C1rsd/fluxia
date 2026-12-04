import React, { useCallback, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import LottieView from 'lottie-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../theme/colors';

const INTRO_SEEN_KEY = 'hasSeenIntro';

// Intro animada (Lottie). Se muestra solo la primera vez que se abre la app.
// Se avanza automaticamente al terminar la animacion o con el boton Saltar.
export default function IntroScreen({ navigation }) {
  const finishedRef = useRef(false);

  const finish = useCallback(async () => {
    // Evita doble navegacion si la animacion termina justo al pulsar Saltar.
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      await AsyncStorage.setItem(INTRO_SEEN_KEY, 'true');
    } catch (e) {
      // Si falla el guardado, la intro volvera a mostrarse la proxima vez;
      // no rompemos el flujo por eso.
    }
    navigation.replace('MainTabs');
  }, [navigation]);

  return (
    <View style={styles.container}>
      <LottieView
        source={require('../../assets/lottie/fluxia-intro.json')}
        autoPlay
        loop={false}
        onAnimationFinish={finish}
        style={styles.lottie}
      />
      <Text style={styles.title}>Fluxia+</Text>
      <Text style={styles.subtitle}>Tu streaming, tus reglas</Text>

      <TouchableOpacity style={styles.skipButton} onPress={finish} activeOpacity={0.7}>
        <Text style={styles.skipText}>Saltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lottie: {
    width: 260,
    height: 260,
  },
  title: {
    color: COLORS.text,
    fontSize: 34,
    fontWeight: '900',
    marginTop: 10,
  },
  subtitle: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginTop: 6,
  },
  skipButton: {
    position: 'absolute',
    bottom: 50,
    right: 25,
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
  },
  skipText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
});
