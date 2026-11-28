# Héroes de Dragon Ball PWA

La aplicación consulta el catálogo de Dragon Ball y permite filtrar personajes
por nombre y ocultar o mostrar sus imágenes.

Angular CLI incorpora el soporte PWA con `ng add @angular/pwa`. En este proyecto,
`angular.json` genera el service worker al compilar en producción,
`src/app/app-module.ts` lo registra y `public/manifest.webmanifest` define el
nombre, los iconos y la ruta de inicio de la aplicación instalada.

`ngsw-config.json` guarda los archivos de la aplicación. Para el catálogo de
Dragon Ball intenta consultar la API primero y usa la última respuesta guardada
si se pierde la conexión. También guarda las imágenes que el navegador carga.
Abre la lista con conexión antes de probarla sin internet.

## Prueba local

```sh
npm ci
npm start -- --configuration production
```

Abre `http://localhost:4200/heroes/` en Chrome o Edge y espera a que se cargue
el catálogo. En DevTools, revisa **Application → Manifest** y **Service Workers**.
Selecciona **Offline** en la pestaña **Network**, recarga y comprueba que la
lista sigue disponible. Usa la opción de instalar del navegador para abrirla
como aplicación independiente.

## Publicación

El flujo en `.github/workflows/pages.yml` compila con la ruta base proporcionada
por GitHub Pages y prepara una entrada estática para abrir `/heroes/`
directamente. En el repositorio, la fuente de Pages se configura en
**Settings → Pages → Build and deployment → GitHub Actions**.

- [Activar el service worker de Angular](https://angular.dev/ecosystem/service-workers/getting-started)
- [Configurar las reglas de caché](https://angular.dev/ecosystem/service-workers/config)
- [Publicar en GitHub Pages con GitHub Actions](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
