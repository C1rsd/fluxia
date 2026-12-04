// Paleta base de Fluxia+. Fuente unica de la verdad para los colores.
// Antes se exportaba desde App.js, lo que creaba una importacion circular
// (App -> AppNavigator -> App). Ahora las pantallas importan de aqui.
export const COLORS = {
  background: '#0a0a0a',
  surface: '#1a1a1a',
  surfaceAlt: '#2a2a2a',
  primary: '#FF0000',
  text: '#FFFFFF',
  textSecondary: '#CCCCCC',
  textMuted: '#888888',
  inactive: '#666666',
};
