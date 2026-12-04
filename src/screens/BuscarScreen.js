import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

// Busqueda global (contenido, noticias y publicaciones).
// La logica con debounce y filtros se implementa en la Parte 3.
export default function BuscarScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Buscar</Text>
      <View style={styles.emptyState}>
        <Text style={styles.emptyText}>
          Busca peliculas, series, anime, noticias y publicaciones
          de la comunidad.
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
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
