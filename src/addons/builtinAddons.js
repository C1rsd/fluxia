// Addon de demostracion incluido con la app. Sirve para probar el flujo
// completo de instalacion sin necesidad de un addon remoto. Las partes
// posteriores (5, 7 y 8) lo usaran para poblar catalogos de ejemplo.
export const DEMO_ADDON_MANIFEST = {
  id: 'fluxia.demo.catalog',
  name: 'Demo Catalog (oficial)',
  version: '1.0.0',
  description:
    'Addon de demostracion incluido con Fluxia+. En partes posteriores servira catalogos y contenido de ejemplo.',
  author: 'Fluxia+',
  icon: null,
  types: ['movie', 'series', 'anime'],
  catalogs: [
    { id: 'demo-movies', name: 'Peliculas demo', type: 'movie' },
    { id: 'demo-series', name: 'Series demo', type: 'series' },
    { id: 'demo-anime', name: 'Anime demo', type: 'anime' },
  ],
  endpoint: null,
};
