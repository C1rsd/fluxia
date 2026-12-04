# Fluxia+

App de streaming para Android (movil y TV) y PC (Electron), con sistema de addons,
noticias y comunidad, reproductor avanzado y sincronizacion entre dispositivos.

## Estado del desarrollo

Desarrollo por partes. Cada parte se sube al repositorio como un commit separado.

| Parte | Contenido | Estado |
|------:|-----------|--------|
| 1 | Estructura base + navegacion (5 pestañas) | En curso |
| 2 | Intro animada + perfiles (foto y wallpaper) | Pendiente |
| 3 | Noticias, anuncios y comunidad | Pendiente |
| 4 | Reproductor (streams, audio, subtitulos) | Pendiente |
| 5 | Sincronizacion Firebase + SQLite | Pendiente |
| 6 | Ajustes, Acerca de, reporte de errores | Pendiente |

## Estructura del proyecto

```
fluxia/
├── App.js                    # Punto de entrada
├── src/
│   ├── navigation/           # Navegacion (tabs + stack)
│   └── screens/              # Pantallas de la app
├── assets/                   # Animaciones, logos, addons (a partir de Parte 2)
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

4. Con un emulador de Android abierto o un dispositivo conectado, presiona `a`
   en la terminal para abrir la app.

## Plataformas objetivo

- Android movil
- Android TV
- PC (Electron, a partir de una parte posterior)

## Autor

David Donaire (C1rsd)
