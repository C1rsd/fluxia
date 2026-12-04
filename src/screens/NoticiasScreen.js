import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { COLORS } from '../theme/colors';

// Datos de ejemplo para validar el diseno de la Parte 1.
// En la Parte 3 se conectan NewsAPI, anuncios de afiliados
// y publicaciones de la comunidad.
const SAMPLE_NEWS = [
  { id: '1', title: 'Nuevo episodio de Attack on Titan', source: 'Crunchyroll' },
  { id: '2', title: 'Estreno de pelicula en Netflix', source: 'IMDb' },
  { id: '3', title: 'Novedades en Crunchyroll para este mes', source: 'Anime News Network' },
];

export default function NoticiasScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Noticias y Anuncios</Text>
      <FlatList
        data={SAMPLE_NEWS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSource}>{item.source}</Text>
          </View>
        )}
      />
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
  list: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  cardSource: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
});
