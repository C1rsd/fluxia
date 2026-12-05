import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { SPACING, RADIUS } from '../theme/spacing';

// Maqueta del feed de noticias para validar la interfaz.
// En la Parte 3 estos datos se reemplazan por NewsAPI + respaldo,
// anuncios reales de afiliados y publicaciones de la comunidad.
const DEMO_FEED = [
  {
    id: 'n1',
    type: 'news',
    category: 'Anime',
    categoryColor: '#3d7bd9',
    title: 'Nuevo episodio disponible esta semana',
    source: 'Crunchyroll',
    time: 'hace 2 h',
  },
  {
    id: 'a1',
    type: 'ad',
    title: 'Juego recomendado para ti',
    body: 'Descargalo gratis. Los anuncios dentro del feed ayudan a mantener Fluxia+ gratuita.',
    cta: 'Instalar',
  },
  {
    id: 'n2',
    type: 'news',
    category: 'Cine',
    categoryColor: '#b05fd9',
    title: 'Estreno de la semana en plataformas de streaming',
    source: 'IMDb',
    time: 'hace 5 h',
  },
  {
    id: 'n3',
    type: 'news',
    category: 'Series',
    categoryColor: '#3dbd7d',
    title: 'Renovacion confirmada para una nueva temporada',
    source: 'Anime News Network',
    time: 'hace 8 h',
  },
];

export default function NoticiasScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <Text style={[styles.headerTitle, { paddingTop: insets.top + SPACING.l }]}>
        Noticias y Anuncios
      </Text>
      <FlatList
        data={DEMO_FEED}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) =>
          item.type === 'ad' ? <AdCard item={item} /> : <NewsCard item={item} />
        }
      />
    </View>
  );
}

function NewsCard({ item }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardTopRow}>
        <View style={[styles.categoryChip, { backgroundColor: item.categoryColor }]}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>
        <Text style={styles.time}>{item.time}</Text>
      </View>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <View style={styles.cardFooter}>
        <Ionicons name="globe-outline" size={13} color={COLORS.textMuted} />
        <Text style={styles.cardSource}>{item.source}</Text>
      </View>
    </View>
  );
}

// Diseno de referencia del anuncio integrado al feed (Parte 3):
// siempre con badge visible, nunca disfrazado de noticia.
function AdCard({ item }) {
  return (
    <View style={styles.adCard}>
      <View style={styles.adBadge}>
        <Text style={styles.adBadgeText}>ANUNCIO</Text>
      </View>
      <Text style={styles.adTitle}>{item.title}</Text>
      <Text style={styles.adBody}>{item.body}</Text>
      <TouchableOpacity style={styles.adButton} activeOpacity={0.7}>
        <Text style={styles.adButtonText}>{item.cta}</Text>
      </TouchableOpacity>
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
  list: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.m,
    padding: SPACING.l,
    marginBottom: SPACING.m,
    borderWidth: 1,
    borderColor: COLORS.surfaceAlt,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.s + 2,
  },
  categoryChip: {
    borderRadius: RADIUS.pill,
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  categoryText: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: '700',
  },
  time: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 22,
    marginBottom: SPACING.s + 2,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardSource: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginLeft: 5,
  },
  adCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.m,
    padding: SPACING.l,
    marginBottom: SPACING.m,
    borderWidth: 1,
    borderColor: '#5a1414',
  },
  adBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
    paddingVertical: 2,
    paddingHorizontal: 7,
    marginBottom: SPACING.s + 2,
  },
  adBadgeText: {
    color: COLORS.text,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  adTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  adBody: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: SPACING.m,
  },
  adButton: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.pill,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  adButtonText: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: 'bold',
  },
});
