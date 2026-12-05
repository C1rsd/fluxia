import AsyncStorage from '@react-native-async-storage/async-storage';
import { validateAddonManifest } from './manifest';

// Gestion de addons instalados: lista, instalacion, desinstalacion y
// activacion/desactivacion. Persistido en AsyncStorage.
// En la Parte 5 se agrega la deduplicacion por pesos de proveedor y
// en la Parte 6 la verificacion de addons caidos.

const STORAGE_KEY = 'fluxia_addons_v1';

async function readAll() {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  const parsed = raw ? JSON.parse(raw) : [];
  return Array.isArray(parsed) ? parsed : [];
}

async function writeAll(addons) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(addons));
}

const AddonManager = {
  /**
   * Lista de addons instalados: [{ manifest, enabled, installedAt }]
   */
  async list() {
    try {
      return await readAll();
    } catch (e) {
      // Si los datos guardados estan corruptos, empezamos limpio en lugar
      // de romper la app.
      return [];
    }
  },

  /**
   * Instala un addon a partir de su manifiesto (objeto).
   * Devuelve { ok, addon?, errors? }. Nunca lanza excepciones.
   */
  async install(manifest) {
    const validation = validateAddonManifest(manifest);
    if (!validation.valid) {
      return { ok: false, errors: validation.errors };
    }

    const addons = await readAll();
    if (addons.some((a) => a.manifest.id === validation.normalized.id)) {
      return { ok: false, errors: ['Ya existe un addon instalado con el id "' + validation.normalized.id + '"'] };
    }

    const entry = {
      manifest: validation.normalized,
      enabled: true,
      installedAt: Date.now(),
    };
    await writeAll(addons.concat(entry));
    return { ok: true, addon: entry };
  },

  /**
   * Instala un addon descargando el manifiesto desde una URL.
   * Reutiliza install() para que la validacion sea identica.
   */
  async installFromUrl(url) {
    if (typeof url !== 'string' || !/^https?:\/\//i.test(url.trim())) {
      return { ok: false, errors: ['Ingresa una URL valida que empiece por http:// o https://'] };
    }

    let manifest;
    try {
      const res = await fetch(url.trim());
      if (!res.ok) {
        return { ok: false, errors: ['El servidor respondio con el codigo ' + res.status] };
      }
      manifest = await res.json();
    } catch (e) {
      return {
        ok: false,
        errors: ['No se pudo descargar el manifiesto. Revisa la URL y tu conexion.'],
      };
    }

    return this.install(manifest);
  },

  /**
   * Desinstala un addon por id.
   */
  async uninstall(id) {
    const addons = await readAll();
    await writeAll(addons.filter((a) => a.manifest.id !== id));
  },

  /**
   * Activa o desactiva un addon sin desinstalarlo. Los addons desactivados
   * no aportan catalogos ni streams (se aplica en las Partes 5 y 7).
   */
  async setEnabled(id, enabled) {
    const addons = await readAll();
    await writeAll(
      addons.map((a) => (a.manifest.id === id ? { ...a, enabled: !!enabled } : a))
    );
  },
};

export default AddonManager;
