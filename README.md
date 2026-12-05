# Portafolio de Ánngel Ortiz

Programador y Project Manager junior en Chihuahua, México.

**En línea:** https://anngel-o.github.io/Portafolio-AO/

HTML, CSS y JavaScript sin frameworks ni paso de compilación. Se publica con GitHub Pages.

## Estructura

```
index.html            Todo el contenido
404.html              Página de error
sitemap.xml           Para Google Search Console
assets/
  css/base.css        Fuentes, variables y base
  css/components.css  Header, botones, tarjetas, etiquetas
  css/sections.css    Estilos de cada sección
  js/main.js          Menú, animaciones, videos y formulario
  fonts/              Montserrat y JetBrains Mono (locales)
  img/brand/          Logos, iconos e imagen para redes
  img/profile/        Foto
  img/projects/       Capturas de proyectos
  img/recognition/    Premios y medios
  docs/               CV en PDF
```

## Agregar un proyecto destacado

1. Guarda la captura en `assets/img/projects/` en proporción 16:10:
   `nombre-640.webp` (640×400) y `nombre-1200.webp` (1200×750).
2. En `index.html`, copia un bloque `<article class="project reveal">` completo
   y pégalo donde quieras que salga.
3. Cambia textos, enlaces, imagen, `id` del título y `aria-labelledby`.

La alternancia izquierda/derecha se acomoda sola. Deja a la vista una frase,
tu rol y máximo 4 tecnologías; lo demás va dentro de "Ver detalles".
Los iconos están al inicio del `<body>` y se usan con `<use href="#i-nombre">`. Para un proyecto pequeño,
copia un `<article class="card reveal">` dentro de "Más proyectos".

## Ver en local

```
python -m http.server 8000
```

y abre http://localhost:8000.

## Al publicar cambios

- Actualiza la fecha en `sitemap.xml`.
- Si cambias el CV, conserva el nombre `assets/docs/CV-Anngel-Ortiz.pdf`.
- No subas documentos con domicilio, identificaciones u otros datos privados:
  el repositorio es público.
