import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../App';

// Perfil del usuario. La edicion de foto y wallpaper se
// implementa en la Parte 2; los ajustes en la Parte 6.
export default function PerfilScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Mi Perfil</Text>
      <View style={styles.emptyState}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>+</Text>
        </View>
        <Text style={styles.emptyText}>
          Aqui podras cambiar tu foto de perfil, wallpaper y
          acceder a los ajustes de la app.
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
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.surface,
    borderWidth: 2,
    borderColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarText: {
    color: COLORS.primary,
    fontSize: 40,
    fontWeight: 'bold',
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
