# Fluxia+

App de streaming para Android (movil y TV) y PC (Electron), con sistema de addons,
noticias y comunidad, reproductor avanzado y sincronizacion entre dispositivos.

## Estado del desarrollo

Desarrollo por partes. Cada parte se sube al repositorio como un commit separado.

| Parte | Contenido | Estado |
|------:|-----------|--------|
| 1 | Estructura base + navegacion (5 pestañas) | Completada |
| 2 | Intro animada (Lottie) + perfiles (foto y wallpaper) | En curso |
| 3 | Noticias, anuncios y comunidad | Pendiente |
| 4 | Reproductor (streams, audio, subtitulos) | Pendiente |
| 5 | Sincronizacion Firebase + SQLite | Pendiente |
| 6 | Ajustes, tema claro/oscuro, Acerca de, reporte de errores | Pendiente |

## Estructura del proyecto

```
fluxia/
├── App.js                    # Punto de entrada (gate de intro + ProfileProvider)
├── assets/
│   └── lottie/               # Animaciones de la intro
├── src/
│   ├── navigation/           # Navegacion (tabs + stack)
│   ├── screens/              # Pantallas de la app
│   ├── context/              # ProfileContext (nombre, foto, wallpaper)
│   └── theme/                # Paleta de colores (fuente unica)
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

## Que incluye la Parte 2

- Intro animada con Lottie que se muestra solo la primera vez (boton Saltar,
  guardado con AsyncStorage).
- Perfil editable: foto desde la galeria, nombre y wallpaper (5 fondos
  incluidos + imagen propia), persistidos entre reinicios.

## Plataformas objetivo

- Android movil
- Android TV
- PC (Electron, a partir de una parte posterior)

## Autor

David Donaire (C1rsd)
