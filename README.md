# syraxStudio

Landing comercial estática en Astro, basada en la última versión aprobada: mascota, titular animado, halo que sigue el cursor o dedo, servicios, conceptos, proceso y formulario.

## Desarrollo local
Requiere Node.js 24 y npm.

```bash
npm ci
npm run dev
```

Abre la URL que muestra Astro (normalmente http://localhost:4321/).

```bash
npm run check
npm run preview
```

`check` construye la web y verifica los activos y funciones principales. El build queda en `dist/`.

## GitHub Pages

1. Crea un repositorio vacío, por ejemplo `syraxStudio` (sin README inicial).
2. Desde la carpeta extraída ejecuta:

```bash
git init
git add .
git commit -m "feat: launch syraxStudio landing"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/syraxStudio.git
```

3. En el repositorio GitHub, abre Settings > Pages. En Build and deployment > Source, selecciona GitHub Actions. Si no está disponible hasta la primera subida, sube la rama y vuelve a configurar Pages.
4. Ejecuta `git push -u origin main`. Si el primer workflow falla porque Pages todavía no estaba habilitado, actívalo y vuelve a ejecutar el workflow desde Actions.
5. El workflow incluido publica cada push a `main`. La URL aparecerá en Settings > Pages.

La ruta base se detecta automáticamente a partir de GITHUB_REPOSITORY. No necesitas reemplazar el nombre del repositorio dentro del código. Para un dominio propio, configura SITE_URL y BASE_PATH=/ en el entorno de la etapa de build, además de Settings > Pages.

## Estructura

- src/pages/index.astro: contenido y estructura.
- public/styles.css: estilos, diseño responsive, halo y degradados.
- public/main.js: menú móvil, titular rotativo, formulario y halo interactivo.
- public/assets/syrax.webp: mascota y marca.
- .github/workflows/deploy.yml: construcción y publicación en Pages.
- scripts/site.test.mjs: verificaciones de build.

## Contacto pendiente

Por ahora el formulario prepara y descarga una solicitud local en TXT. No transmite datos, no tiene backend ni envía correos. Conecta un servicio de formulario autorizado antes de ofrecer recepción de solicitudes reales. GitHub Pages solo aloja sitios estáticos.

## Futura migración a VPS

Ejecuta `npm ci && npm run build` y sirve el contenido de `dist/` con un servidor estático. Para un despliegue en la raíz del dominio, utiliza BASE_PATH=/ (predeterminado fuera de GitHub Actions).
