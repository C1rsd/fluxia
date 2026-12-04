import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

// Lista de contenido guardado. Se conecta a la watchlist
// sincronizada (Firebase + SQLite) en la Parte 5.
export default function GuardadosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Guardados</Text>
      <View style={styles.emptyState}>
        <Text style={styles.emptyTitle}>Tu lista esta vacia</Text>
        <Text style={styles.emptyText}>
          El contenido que guardes aparecera aqui y se sincronizara
          entre tus dispositivos.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 15,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
