import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../theme/colors';
import { SPACING } from '../theme/spacing';
import EmptyState from '../components/EmptyState';

// Lista de contenido guardado. Se conecta a la watchlist
// sincronizada (Firebase + SQLite) en la Parte 5.
export default function GuardadosScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <View style={{ paddingTop: insets.top + SPACING.l, flex: 1 }}>
        <EmptyState
          icon="bookmark-outline"
          title="Tu lista esta vacia"
          message="El contenido que guardes aparecera aqui y se sincronizara entre tus dispositivos."
          actionLabel="Explorar contenido (Pronto)"
          actionDisabled
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});
