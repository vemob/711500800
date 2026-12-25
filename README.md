# CargaTaxi · 711500800.es

Sitio estático en Astro. Las versiones en español, inglés, ucraniano y francés se generan en `/`, `/en/`, `/uk/` y `/fr/`.

## Desarrollo

Usa Node.js 22.24 y ejecuta `npm ci`. Para desarrollo local, ejecuta `npm run dev`. Comprueba los tipos con `npm run check` y genera la carpeta `dist` con `npm run build`. Revisa la versión estática con `npm run preview`.

## Recursos

Las imágenes optimizadas están en `public/images/`. Los originales de las fotos y del logotipo se conservan fuera del repositorio público. Solo se necesita `npm run images` al actualizar las fotos desde el proyecto local con los originales.

La base cartográfica procede de [OpenFreeMap](https://openfreemap.org/), con el esquema [OpenMapTiles](https://openmaptiles.org/) y datos de [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Las rutas son ilustrativas.

## Despliegue

La configuración de Netlify publica únicamente `dist/`. Esta rama permite revisar el sitio antes de cambiar el dominio. Los despliegues de GitHub Actions requieren activación explícita en main.
