import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { SPACING, RADIUS } from '../theme/spacing';
import { useProfile, WALLPAPER_PRESETS } from '../context/ProfileContext';

const SCREEN_WIDTH = Dimensions.get('window').width;

// Perfil del usuario (Parte 2): foto y wallpaper editables, guardados en el
// dispositivo (ProfileContext). La sincronizacion entre dispositivos llega
// en la Parte 5 (Firebase + SQLite) y Wallhaven online en una parte posterior.
export default function PerfilScreen() {
  const insets = useSafeAreaInsets();
  const { profile, saveProfile } = useProfile();
  const [nameDraft, setNameDraft] = useState(profile.name);

  const pickImage = async (mode) => {
    try {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        Alert.alert('Permiso necesario', 'Permite el acceso a la galeria para elegir una imagen.');
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: mode === 'avatar',
        aspect: mode === 'avatar' ? [1, 1] : [9, 16],
        quality: 0.5,
        base64: true,
      });
      if (result.canceled || !result.assets || result.assets.length === 0) return;
      const asset = result.assets[0];
      // Guardamos la imagen como data URI (base64) para que sobreviva a que
      // el sistema limpie la cache del selector. La calidad 0.5 mantiene el
      // peso razonable para AsyncStorage.
      const dataUri = `data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}`;
      if (mode === 'avatar') {
        saveProfile({ avatarUri: dataUri });
      } else {
        saveProfile({ wallpaper: { type: 'image', uri: dataUri } });
      }
    } catch (e) {
      Alert.alert('Error', 'No se pudo cargar la imagen. Intenta de nuevo.');
    }
  };

  const onChangeAvatar = () => {
    const options = [
      { text: 'Elegir de la galeria', onPress: () => pickImage('avatar') },
    ];
    if (profile.avatarUri) {
      options.push({
        text: 'Quitar foto',
        style: 'destructive',
        onPress: () => saveProfile({ avatarUri: null }),
      });
    }
    options.push({ text: 'Cancelar', style: 'cancel' });
    Alert.alert('Foto de perfil', 'Elige una opcion', options);
  };

  const saveName = () => {
    const clean = nameDraft.trim();
    if (clean !== profile.name) {
      saveProfile({ name: clean });
    }
  };

  const isImageWallpaper = profile.wallpaper && profile.wallpaper.type === 'image';

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: insets.bottom + SPACING.xl }}
    >
      {/* Cabecera con el wallpaper actual */}
      {isImageWallpaper ? (
        <Image source={{ uri: profile.wallpaper.uri }} style={styles.header} resizeMode="cover" />
      ) : (
        <LinearGradient
          colors={(profile.wallpaper && profile.wallpaper.colors) || WALLPAPER_PRESETS[0].colors}
          style={styles.header}
        />
      )}

      {/* Avatar */}
      <TouchableOpacity style={styles.avatarWrap} onPress={onChangeAvatar} activeOpacity={0.8}>
        {profile.avatarUri ? (
          <Image source={{ uri: profile.avatarUri }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Ionicons name="person" size={46} color={COLORS.primary} />
          </View>
        )}
        <View style={styles.avatarEditBadge}>
          <Ionicons name="camera" size={14} color={COLORS.text} />
        </View>
      </TouchableOpacity>

      <Text style={styles.hint}>Toca tu foto para cambiarla</Text>

      {/* Nombre */}
      <TextInput
        style={styles.nameInput}
        value={nameDraft}
        onChangeText={setNameDraft}
        onEndEditing={saveName}
        onSubmitEditing={saveName}
        placeholder="Tu nombre"
        placeholderTextColor={COLORS.textMuted}
        maxLength={30}
        returnKeyType="done"
      />

      {/* Estadisticas (maqueta; se conectan en Partes 3 y 5) */}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statLabel}>Guardados</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statLabel}>Vistos</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statLabel}>Publicaciones</Text>
        </View>
      </View>

      {/* Wallpaper */}
      <Text style={styles.sectionTitle}>Wallpaper</Text>
      <Text style={styles.sectionHint}>
        Elige un fondo incluido o una imagen de tu galeria. Mas adelante podras
        buscar wallpapers animados online.
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.wallpaperRow}>
        {WALLPAPER_PRESETS.map((preset) => {
          const selected = !isImageWallpaper && profile.wallpaper && profile.wallpaper.id === preset.id;
          return (
            <TouchableOpacity
              key={preset.id}
              activeOpacity={0.8}
              onPress={() => saveProfile({ wallpaper: preset })}
              style={[styles.wallpaperItem, selected && styles.wallpaperSelected]}
            >
              <LinearGradient colors={preset.colors} style={styles.wallpaperPreview} />
              <Text style={styles.wallpaperName}>{preset.name}</Text>
            </TouchableOpacity>
          );
        })}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => pickImage('wallpaper')}
          style={[styles.wallpaperItem, isImageWallpaper && styles.wallpaperSelected]}
        >
          {isImageWallpaper ? (
            <Image source={{ uri: profile.wallpaper.uri }} style={styles.wallpaperPreview} resizeMode="cover" />
          ) : (
            <View style={styles.galleryPreview}>
              <Ionicons name="image" size={28} color={COLORS.textMuted} />
            </View>
          )}
          <Text style={styles.wallpaperName}>Galeria</Text>
        </TouchableOpacity>
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    width: SCREEN_WIDTH,
    height: 190,
  },
  avatarWrap: {
    alignSelf: 'center',
    marginTop: -60,
  },
  avatar: {
    width: 116,
    height: 116,
    borderRadius: 58,
    borderWidth: 3,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surface,
  },
  avatarPlaceholder: {
    width: 116,
    height: 116,
    borderRadius: 58,
    borderWidth: 3,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarEditBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hint: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: SPACING.s + 2,
  },
  nameInput: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.m,
    borderWidth: 1,
    borderColor: COLORS.surfaceAlt,
    marginHorizontal: SPACING.xl,
    marginTop: SPACING.l,
    paddingVertical: SPACING.m,
    paddingHorizontal: SPACING.l,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.m,
    borderWidth: 1,
    borderColor: COLORS.surfaceAlt,
    marginHorizontal: SPACING.xl,
    marginTop: SPACING.m,
    paddingVertical: SPACING.l,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '800',
  },
  statLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  statDivider: {
    width: StyleSheet.hairlineWidth,
    height: 26,
    backgroundColor: COLORS.surfaceAlt,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: SPACING.xxl,
    marginHorizontal: SPACING.xl,
  },
  sectionHint: {
    color: COLORS.textMuted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: SPACING.xs,
    marginHorizontal: SPACING.xl,
    marginBottom: SPACING.m,
  },
  wallpaperRow: {
    paddingHorizontal: SPACING.xl,
  },
  wallpaperItem: {
    marginRight: SPACING.l - 2,
    borderWidth: 2,
    borderColor: 'transparent',
    borderRadius: RADIUS.m,
    padding: 3,
  },
  wallpaperSelected: {
    borderColor: COLORS.primary,
  },
  wallpaperPreview: {
    width: 90,
    height: 140,
    borderRadius: 10,
    backgroundColor: COLORS.surface,
  },
  galleryPreview: {
    width: 90,
    height: 140,
    borderRadius: 10,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wallpaperName: {
    color: COLORS.textSecondary,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 6,
  },
});
