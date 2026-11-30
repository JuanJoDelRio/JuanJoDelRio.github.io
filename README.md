# Portafolio · prototipo de Home

HTML, CSS y JS propios. Sin dependencias ni paso de compilación.

**Previsualizar:** abre la carpeta en VS Code, instala la extensión *Live Server* y abre `index.html` con «Open with Live Server». También sirve `python3 -m http.server`.

**Desplegar:** sube el contenido a un repositorio `usuario.github.io`; en *Settings → Pages* elige la rama `main` y la raíz. `.nojekyll` ya está incluido.

**Estructura:** `assets/css/tokens.css` (todas las variables) · `base.css` (fuentes, escala tipográfica) · `layout.css` (grid 4/8/12 y columnas `c-a-b`) · `components.css` · `motion.css`. Cabecera y pie están entre comentarios `@header` y `@footer` en `index.html`, listos para extraerse cuando haya más páginas.

**Fuentes:** Instrument Serif e Instrument Sans (Google Fonts, licencia OFL), autoalojadas en `assets/fonts/`.

**Grid:** 12 columnas desde 1024 px (el documento de dirección de arte decía 1280 px).
