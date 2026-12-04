import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Estado global del perfil (nombre, foto, wallpaper), persistido en
// AsyncStorage. En la Parte 5 este estado se sincronizara con Firebase
// para que movil, PC y TV compartan el mismo perfil.

const STORAGE_KEY = 'fluxia_profile_v1';

// Wallpapers incluidos con la app (degradados oscuros que combinan con el
// tema). En una parte posterior se agrega la busqueda online de wallpapers
// animados (estilo Wallhaven).
export const WALLPAPER_PRESETS = [
  { id: 'g1', type: 'gradient', name: 'Rojo Fluxia', colors: ['#4a0d0d', '#0a0a0a'] },
  { id: 'g2', type: 'gradient', name: 'Noche', colors: ['#101d3a', '#0a0a0a'] },
  { id: 'g3', type: 'gradient', name: 'Bosque', colors: ['#0d2b1d', '#0a0a0a'] },
  { id: 'g4', type: 'gradient', name: 'Atardecer', colors: ['#3a1f0b', '#0a0a0a'] },
  { id: 'g5', type: 'gradient', name: 'Violeta', colors: ['#241040', '#0a0a0a'] },
];

const DEFAULT_PROFILE = {
  name: '',
  avatarUri: null,
  wallpaper: WALLPAPER_PRESETS[0],
};

const ProfileContext = createContext({
  profile: DEFAULT_PROFILE,
  saveProfile: () => {},
  isLoading: true,
});

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw);
          // Si el wallpaper guardado ya no existe (cambio de presets),
          // volvemos al por defecto en lugar de romper la app.
          const wallpaper =
            parsed.wallpaper && parsed.wallpaper.type === 'image'
              ? parsed.wallpaper
              : WALLPAPER_PRESETS.find((p) => p.id === (parsed.wallpaper && parsed.wallpaper.id)) ||
                WALLPAPER_PRESETS[0];
          setProfile({ ...DEFAULT_PROFILE, ...parsed, wallpaper });
        }
      })
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  const saveProfile = useCallback((patch) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  return (
    <ProfileContext.Provider value={{ profile, saveProfile, isLoading }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  return useContext(ProfileContext);
}
