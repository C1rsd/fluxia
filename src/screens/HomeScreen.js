import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS } from '../theme/colors';

// Pantalla de inicio. En la Parte 1 solo muestra la base.
// El carrusel de tendencias y catalogos se conectan en la Parte 4.
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Fluxia+</Text>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.placeholderCard}>
          <Text style={styles.placeholderTitle}>Tendencias</Text>
          <Text style={styles.placeholderText}>
            El carrusel de contenido se conectara cuando integremos los addons y
            el motor de deduplicacion (Partes 4 y 5).
          </Text>
        </View>
        <View style={styles.placeholderCard}>
          <Text style={styles.placeholderTitle}>Continuar viendo</Text>
          <Text style={styles.placeholderText}>
            Esta seccion aparecera cuando exista historial de reproduccion.
          </Text>
        </View>
      </ScrollView>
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
    fontSize: 28,
    fontWeight: '900',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  placeholderCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
  },
  placeholderTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  placeholderText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
});
