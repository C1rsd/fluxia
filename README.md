# Fluxia+

App de streaming para Android (movil y TV) y PC (Electron), con sistema de addons,
noticias y comunidad, reproductor avanzado y sincronizacion entre dispositivos.

## Estado del desarrollo

Desarrollo por partes. Cada parte se sube al repositorio como un commit separado.
Plan de 20 partes. Las partes grandes (addons, reproductor, sincronizacion) pueden
dividirse en subpartes (4A, 4B...) cuando un solo commit quede demasiado grande.

| Parte | Contenido | Estado |
|------:|-----------|--------|
| 1 | Estructura base + navegacion (5 pestañas) | Completada |
| 2 | Intro animada (Lottie) + perfiles (foto y wallpaper) | Completada |
| 3 | Pulido visual (UX/UI) de las pantallas | Completada |
| 4 | Addons: estructura, manifiesto, instalacion | Completada |
| 5 | Addons: deduplicacion por pesos de proveedor | Pendiente |
| 6 | Addons: verificacion de caidos + filtrado de adultos | Pendiente |
| 7 | Catalogo en Home: carruseles y filas por categoria | Pendiente |
| 8 | Pantalla de detalle (pelicula/serie) | Pendiente |
| 9 | Reproductor: reproduccion y controles basicos | Pendiente |
| 10 | Reproductor: audio y subtitulos sin cortes | Pendiente |
| 11 | Reproductor: fallback con reintentos progresivos | Pendiente |
| 12 | Guardados funcional (watchlist local) | Pendiente |
| 13 | Busqueda global (contenido + addons) | Pendiente |
| 14 | Noticias: NewsAPI + respaldo, categorias | Pendiente |
| 15 | Comunidad: publicaciones de usuarios | Pendiente |
| 16 | Anuncios: AdManager, afiliados, AdMob | Pendiente |
| 17 | Sincronizacion: Firebase + SQLite (SyncManager) | Pendiente |
| 18 | Sincronizacion: conflictos + base TV/PC (Electron) | Pendiente |
| 19 | Ajustes, tema claro/oscuro, reporte de errores | Pendiente |
| 20 | Acerca de, wallpapers online, Chromecast, APK de produccion | Pendiente |

## Estructura del proyecto

```
fluxia/
├── App.js                    # Punto de entrada (gate de intro + providers)
├── assets/
│   └── lottie/               # Animaciones de la intro
├── src/
│   ├── addons/               # Sistema de addons (manifiesto, AddonManager, demo)
│   ├── navigation/           # Navegacion (tabs + stack)
│   ├── screens/              # Pantallas de la app
│   ├── components/           # Componentes reutilizables (SectionHeader, EmptyState)
│   ├── context/              # ProfileContext y AddonContext
│   └── theme/                # Paleta de colores + escala de espaciados
├── .env.example              # Plantilla de variables de entorno
└── README.md
```

## Como ejecutar

1. Clona el repositorio:
   ```bash
   git clone https://github.com/C1rsd/fluxia.git
   cd fluxia
   ```

2. Instala Node.js 18+ (https://nodejs.org/) y luego:
   ```bash
   npm install
   ```

3. Inicia el proyecto:
   ```bash
   npx expo start
   ```

4. Con un emulador de Android abierto o un dispositivo conectado (o escaneando
   el QR con Expo Go), presiona `a` en la terminal para abrir la app.

> Si ya habias instalado antes de la Parte 2, ejecuta `npm install` de nuevo
> para instalar las dependencias nuevas (lottie, image-picker, linear-gradient,
> async-storage).

## Que incluye hasta ahora

- 5 pestañas navegables con tema oscuro y safe area correcta.
- Intro animada con Lottie, solo la primera vez (boton Saltar).
- Perfil editable: foto, nombre, wallpaper (5 fondos incluidos o imagen propia).
- Sistema de addons (Parte 4): manifiesto validado, instalacion desde demo
  o desde URL, activar/desactivar y desinstalar. Acceso desde el icono de
  piezas en Home.
- Feed de noticias de maqueta con el diseno final previsto (categorias y
  anuncios con badge ANUNCIO).
- Busqueda de maqueta funcional sobre lista de prueba.

## Plataformas objetivo

- Android movil
- Android TV
- PC (Electron, a partir de las partes 17 y 18)

## Autor

David Donaire (C1rsd)
