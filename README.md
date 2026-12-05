# Fluxia+

App de streaming para Android (movil y TV) y PC (Electron), con sistema de addons,
noticias y comunidad, reproductor avanzado y sincronizacion entre dispositivos.

## Estado del desarrollo

Desarrollo por partes. Cada parte se sube al repositorio como un commit separado.
Plan ampliado a 12 partes para avanzar con commits mas pequenos y faciles de revisar.

| Parte | Contenido | Estado |
|------:|-----------|--------|
| 1 | Estructura base + navegacion (5 pestañas) | Completada |
| 2 | Intro animada (Lottie) + perfiles (foto y wallpaper) | Completada |
| 3 | Pulido visual (UX/UI) de las pantallas | Completada |
| 4 | Contenido base: addons, deduplicacion, catalogo en Home | Pendiente |
| 5 | Reproductor: reproduccion, controles, fallback de streams | Pendiente |
| 6 | Reproductor avanzado: audio y subtitulos sin cortes | Pendiente |
| 7 | Noticias: NewsAPI + respaldo, categorias | Pendiente |
| 8 | Comunidad: publicaciones de usuarios | Pendiente |
| 9 | Anuncios: AdManager, afiliados, AdMob | Pendiente |
| 10 | Sincronizacion Firebase + SQLite | Pendiente |
| 11 | Ajustes, tema claro/oscuro, reporte de errores | Pendiente |
| 12 | Acerca de, wallpapers online, Chromecast, APK de produccion | Pendiente |

## Estructura del proyecto

```
fluxia/
├── App.js                    # Punto de entrada (gate de intro + ProfileProvider)
├── assets/
│   └── lottie/               # Animaciones de la intro
├── src/
│   ├── navigation/           # Navegacion (tabs + stack)
│   ├── screens/              # Pantallas de la app
│   ├── components/           # Componentes reutilizables (SectionHeader, EmptyState)
│   ├── context/              # ProfileContext (nombre, foto, wallpaper)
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
- Feed de noticias de maqueta con el diseno final previsto (categorias y
  anuncios con badge ANUNCIO).
- Busqueda de maqueta funcional sobre lista de prueba.

## Plataformas objetivo

- Android movil
- Android TV
- PC (Electron, a partir de una parte posterior)

## Autor

David Donaire (C1rsd)
