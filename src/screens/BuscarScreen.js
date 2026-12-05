import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { SPACING, RADIUS } from '../theme/spacing';

// Busqueda popular de maqueta. En la Parte 3 la busqueda se conecta al
// contenido de los addons, noticias y publicaciones de la comunidad.
const POPULAR = [
  'One Piece',
  'Dune',
  'Attack on Titan',
  'Marvel',
  'Breaking Bad',
  'Jujutsu Kaisen',
  'Interstellar',
];

export default function BuscarScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');

  const filtered = POPULAR.filter((item) =>
    item.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={[styles.headerTitle, { paddingTop: insets.top + SPACING.l }]}>Buscar</Text>

      {/* Barra de busqueda (funcional sobre la lista de prueba) */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={COLORS.textMuted} />
        <TextInput
          style={styles.searchInput}
          value={query}
          onChangeText={setQuery}
          placeholder="Peliculas, series, anime, noticias..."
          placeholderTextColor={COLORS.textMuted}
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.sectionLabel}>
        {query.length > 0 ? 'Resultados de prueba' : 'Busquedas populares'}
      </Text>

      {filtered.length === 0 ? (
        <Text style={styles.noResults}>
          Sin resultados de prueba para "{query}". La busqueda completa llega en la Parte 3.
        </Text>
      ) : (
        <View style={styles.chipsWrap}>
          {filtered.map((item) => (
            <TouchableOpacity key={item} style={styles.chip} activeOpacity={0.7}>
              <Ionicons name="trending-up-outline" size={14} color={COLORS.primary} />
              <Text style={styles.chipText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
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
    fontSize: 26,
    fontWeight: '900',
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.l,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.m,
    borderWidth: 1,
    borderColor: COLORS.surfaceAlt,
    marginHorizontal: SPACING.xl,
    paddingHorizontal: SPACING.m,
    height: 46,
  },
  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
    marginLeft: SPACING.s,
    paddingVertical: 0,
  },
  sectionLabel: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
    marginTop: SPACING.xl,
    marginBottom: SPACING.m,
    marginHorizontal: SPACING.xl,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.xl,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.surfaceAlt,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginRight: SPACING.s,
    marginBottom: SPACING.s,
  },
  chipText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginLeft: 6,
  },
  noResults: {
    color: COLORS.textMuted,
    fontSize: 13,
    marginHorizontal: SPACING.xl,
    lineHeight: 20,
  },
});
