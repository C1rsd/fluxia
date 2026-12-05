import React, { useCallback, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import LottieView from 'lottie-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../theme/colors';
import { SPACING, RADIUS } from '../theme/spacing';

const INTRO_SEEN_KEY = 'hasSeenIntro';

// Intro animada (Lottie). Se muestra solo la primera vez que se abre la app.
// Se avanza automaticamente al terminar la animacion o con el boton Saltar.
export default function IntroScreen({ navigation }) {
  const finishedRef = useRef(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade-in suave del texto cuando aparece la pantalla.
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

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
      <Animated.View style={{ opacity: fadeAnim, alignItems: 'center' }}>
        <Text style={styles.title}>
          Fluxia<Text style={styles.titlePlus}>+</Text>
        </Text>
        <Text style={styles.subtitle}>Tu streaming, tus reglas</Text>
      </Animated.View>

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
    marginTop: SPACING.s + 2,
    letterSpacing: 0.5,
  },
  titlePlus: {
    color: COLORS.primary,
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
    paddingVertical: SPACING.s + 2,
    paddingHorizontal: 18,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.surfaceAlt,
  },
  skipText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
});
