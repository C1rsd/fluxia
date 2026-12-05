import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Switch,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { SPACING, RADIUS } from '../theme/spacing';
import { useAddons } from '../context/AddonContext';
import { DEMO_ADDON_MANIFEST } from '../addons/builtinAddons';

// Gestion de addons (Parte 4): instalar (demo o URL), activar/desactivar y
// desinstalar. La deduplicacion y verificacion de caidos llegan en Partes 5 y 6.
export default function AddonsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { addons, isLoading, installFromManifest, installFromUrl, uninstall, setEnabled } = useAddons();

  const [urlMode, setUrlMode] = useState(false);
  const [url, setUrl] = useState('');
  const [busy, setBusy] = useState(false);

  const reportResult = (result) => {
    if (result.ok) {
      Alert.alert('Addon instalado', result.addon.manifest.name + ' v' + result.addon.manifest.version);
    } else {
      Alert.alert('No se pudo instalar', result.errors.join('\n'));
    }
  };

  const installDemo = async () => {
    if (busy) return;
    setBusy(true);
    try {
      reportResult(await installFromManifest(DEMO_ADDON_MANIFEST));
    } finally {
      setBusy(false);
    }
  };

  const installUrl = async () => {
    if (busy || url.trim().length === 0) return;
    setBusy(true);
    try {
      reportResult(await installFromUrl(url));
      setUrl('');
      setUrlMode(false);
    } finally {
      setBusy(false);
    }
  };

  const confirmUninstall = (addon) => {
    Alert.alert(
      'Desinstalar addon',
      'Quieres desinstalar "' + addon.manifest.name + '"?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Desinstalar',
          style: 'destructive',
          onPress: () => uninstall(addon.manifest.id),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Cabecera con boton de regreso */}
      <View style={[styles.header, { paddingTop: insets.top + SPACING.s }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Addons</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        data={addons}
        keyExtractor={(item) => item.manifest.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            <Text style={styles.explainer}>
              Los addons aportan catalogos y streams a Fluxia+, estilo Stremio.
              Puedes probar con el addon oficial de demostracion o instalar uno
              por URL pegando el enlace a su manifiesto.
            </Text>

            <View style={styles.actionsRow}>
              <TouchableOpacity style={styles.actionButton} onPress={installDemo} disabled={busy} activeOpacity={0.7}>
                <Ionicons name="flash-outline" size={16} color={COLORS.text} />
                <Text style={styles.actionText}>Instalar demo</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => setUrlMode(!urlMode)}
                disabled={busy}
                activeOpacity={0.7}
              >
                <Ionicons name="link-outline" size={16} color={COLORS.text} />
                <Text style={styles.actionText}>Desde URL</Text>
              </TouchableOpacity>
            </View>

            {urlMode && (
              <View style={styles.urlBox}>
                <TextInput
                  style={styles.urlInput}
                  value={url}
                  onChangeText={setUrl}
                  placeholder="https://mi-addon.com/manifest.json"
                  placeholderTextColor={COLORS.textMuted}
                  autoCapitalize="none"
                  autoCorrect={false}
                  keyboardType="url"
                />
                <TouchableOpacity style={styles.urlInstall} onPress={installUrl} disabled={busy} activeOpacity={0.7}>
                  <Text style={styles.urlInstallText}>{busy ? 'Instalando...' : 'Instalar'}</Text>
                </TouchableOpacity>
              </View>
            )}

            <Text style={styles.sectionLabel}>
              {isLoading ? 'Cargando addons...' : addons.length === 0 ? 'Aun no tienes addons instalados' : 'Instalados (' + addons.length + ')'}
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardIcon}>
              <Ionicons name="puzzle-outline" size={22} color={COLORS.primary} />
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardName}>{item.manifest.name}</Text>
              <Text style={styles.cardMeta}>
                v{item.manifest.version} · {item.manifest.types.join(', ')}
              </Text>
              {item.manifest.description.length > 0 && (
                <Text style={styles.cardDescription} numberOfLines={2}>
                  {item.manifest.description}
                </Text>
              )}
            </View>
            <Switch
              value={item.enabled}
              onValueChange={(v) => setEnabled(item.manifest.id, v)}
              trackColor={{ false: COLORS.surfaceAlt, true: '#7a1414' }}
              thumbColor={item.enabled ? COLORS.primary : COLORS.textMuted}
            />
            <TouchableOpacity
              onPress={() => confirmUninstall(item)}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons name="trash-outline" size={20} color={COLORS.textMuted} />
            </TouchableOpacity>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.l,
    paddingBottom: SPACING.m,
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: SPACING.m,
  },
  list: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxl,
  },
  explainer: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    marginBottom: SPACING.l,
  },
  actionsRow: {
    flexDirection: 'row',
    marginBottom: SPACING.m,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.pill,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginRight: SPACING.s,
  },
  actionText: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 6,
  },
  urlBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.m,
    paddingHorizontal: SPACING.m,
    marginBottom: SPACING.m,
  },
  urlInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 13,
    paddingVertical: SPACING.m,
  },
  urlInstall: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.pill,
    paddingVertical: 7,
    paddingHorizontal: 14,
  },
  urlInstallText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: 'bold',
  },
  sectionLabel: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
    marginTop: SPACING.s,
    marginBottom: SPACING.m,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.m,
    padding: SPACING.l,
    marginBottom: SPACING.m,
  },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.m,
  },
  cardBody: {
    flex: 1,
    marginRight: SPACING.s,
  },
  cardName: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: 'bold',
  },
  cardMeta: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  cardDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
  },
});
