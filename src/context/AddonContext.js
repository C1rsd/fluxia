import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AddonManager from '../addons/AddonManager';

// Estado global de addons. Cualquier pantalla puede leer la lista de addons
// instalados y operar sobre ella. Las partes 5, 6 y 7 consumiran este
// contexto para deduplicar, verificar caidos y armar el catalogo de Home.

const AddonContext = createContext({
  addons: [],
  isLoading: true,
  installFromManifest: () => {},
  installFromUrl: () => {},
  uninstall: () => {},
  setEnabled: () => {},
});

export function AddonProvider({ children }) {
  const [addons, setAddons] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AddonManager.list()
      .then(setAddons)
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  const refresh = useCallback(async () => {
    try {
      setAddons(await AddonManager.list());
    } catch (e) {
      // Ante un error de lectura mantenemos la lista actual.
    }
  }, []);

  const installFromManifest = useCallback(
    async (manifest) => {
      const result = await AddonManager.install(manifest);
      await refresh();
      return result;
    },
    [refresh]
  );

  const installFromUrl = useCallback(
    async (url) => {
      const result = await AddonManager.installFromUrl(url);
      await refresh();
      return result;
    },
    [refresh]
  );

  const uninstall = useCallback(
    async (id) => {
      await AddonManager.uninstall(id);
      await refresh();
    },
    [refresh]
  );

  const setEnabled = useCallback(
    async (id, enabled) => {
      await AddonManager.setEnabled(id, enabled);
      await refresh();
    },
    [refresh]
  );

  return (
    <AddonContext.Provider
      value={{ addons, isLoading, installFromManifest, installFromUrl, uninstall, setEnabled }}
    >
      {children}
    </AddonContext.Provider>
  );
}

export function useAddons() {
  return useContext(AddonContext);
}
