# Web Masaje

## Publicar un artículo nuevo
1. Crea un archivo en `src/content/articulos/` con extensión `.md` (por ejemplo `mi-articulo.md`). Copia la cabecera de otro artículo:

```
---
titulo: "Título del artículo"
fecha: 2026-12-20
resumen: "Una o dos frases que salen en la portada."
portada: /imagenes/mi-foto.jpg
---

Aquí va el texto.
```

2. Sube las fotos a la carpeta `public/imagenes/`. En el texto se ponen así: `![Descripción](/imagenes/mi-foto.jpg)`
3. Para un vídeo de YouTube o Vimeo, pega su código de "Insertar" dentro de `<div class="video"> ... </div>` (ver el artículo de ejemplo).
4. Guarda ("Commit") en GitHub: la web se actualiza sola en uno o dos minutos.

La portada muestra los 3 últimos artículos arriba y el resto debajo, en filas de 3, ordenados por `fecha`.

## Cambiar el nombre o añadir secciones
Edita `src/config.ts`. Para activar secciones, escribe sus nombres en `SECCIONES` y añade `seccion: Nombre` en la cabecera de los artículos.

## Publicar la web (gratis)
1. Crea una cuenta en github.com y un repositorio nuevo (por ejemplo `masaje`). Sube todo el contenido de esta carpeta con "Add file → Upload files".
2. Crea una cuenta en cloudflare.com. Entra en "Workers & Pages" → "Create" → "Pages" → "Connect to Git" y elige el repositorio.
3. Ajustes de compilación: Framework "Astro", comando `npm run build`, carpeta de salida `dist`. Pulsa "Save and Deploy".
4. Cuando termine tendrás una dirección tipo `masaje.pages.dev`. Más adelante, en la pestaña "Custom domains" conectas tu dominio.
