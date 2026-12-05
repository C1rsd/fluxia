import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { SPACING, RADIUS } from '../theme/spacing';
import SectionHeader from '../components/SectionHeader';
import { useProfile } from '../context/ProfileContext';

// Datos de maqueta para validar la interfaz. Los catalogos reales se
// conectan con los addons y la deduplicacion (Partes 4 y 5).
const TRENDING_SOON = [
  { id: 't1', icon: 'flame-outline', label: 'Lo mas visto de la semana' },
  { id: 't2', icon: 'star-outline', label: 'Estrenos destacados' },
  { id: 't3', icon: 'trending-up-outline', label: 'Popular en tu region' },
];

const GENRES = ['Accion', 'Comedia', 'Anime', 'Terror', 'Documentales', 'Ciencia ficcion', 'Drama'];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { profile } = useProfile();
  const greeting = profile.name ? `Hola, ${profile.name}` : 'Hola';

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + SPACING.l, paddingBottom: SPACING.xxl }}>
        {/* Encabezado con saludo personalizado */}
        <View style={styles.header}>
          <Text style={styles.brand}>
            Fluxia<Text style={styles.brandPlus}>+</Text>
          </Text>
          <Text style={styles.greeting}>{greeting}, que quieres ver hoy?</Text>
        </View>

        {/* Accesos rapidos por genero */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.genreRow}
        >
          {GENRES.map((genre) => (
            <TouchableOpacity key={genre} style={styles.genreChip} activeOpacity={0.7}>
              <Text style={styles.genreText}>{genre}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <SectionHeader title="Tendencias" actionLabel="Pronto" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.trendingRow}
        >
          {TRENDING_SOON.map((item) => (
            <View key={item.id} style={styles.trendingCard}>
              <View style={styles.trendingIconWrap}>
                <Ionicons name={item.icon} size={26} color={COLORS.primary} />
              </View>
              <Text style={styles.trendingLabel}>{item.label}</Text>
              <View style={styles.soonBadge}>
                <Text style={styles.soonText}>Proximamente</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        <SectionHeader title="Continuar viendo" />
        <View style={styles.resumeCard}>
          <Ionicons name="play-circle-outline" size={30} color={COLORS.textMuted} />
          <Text style={styles.resumeText}>
            Aqui apareceran las peliculas y series que dejaste a medias,
            sincronizadas entre tus dispositivos (Parte 5).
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
  header: {
    paddingHorizontal: SPACING.xl,
    marginBottom: SPACING.l,
  },
  brand: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  brandPlus: {
    color: COLORS.primary,
  },
  greeting: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginTop: SPACING.xs + 2,
  },
  genreRow: {
    paddingHorizontal: SPACING.xl,
    marginBottom: SPACING.xl,
  },
  genreChip: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.pill,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: SPACING.s,
    borderWidth: 1,
    borderColor: COLORS.surfaceAlt,
  },
  genreText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  trendingRow: {
    paddingHorizontal: SPACING.xl,
    marginBottom: SPACING.xxl,
  },
  trendingCard: {
    width: 160,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.m,
    padding: SPACING.l,
    marginRight: SPACING.m,
    borderWidth: 1,
    borderColor: COLORS.surfaceAlt,
  },
  trendingIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.m,
  },
  trendingLabel: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
    marginBottom: SPACING.m,
  },
  soonBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.pill,
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
  soonText: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '600',
  },
  resumeCard: {
    marginHorizontal: SPACING.xl,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.m,
    padding: SPACING.l,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.surfaceAlt,
  },
  resumeText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 19,
    marginLeft: SPACING.m,
    flex: 1,
  },
});
