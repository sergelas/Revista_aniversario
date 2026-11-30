# De Aniversario · 5ª edición de Los Dumberos

Edición digital de la revista (la página a la que lleva el QR).

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `dumbitos`).
2. Sube todo el contenido de esta carpeta (`index.html`, `styles.css`, `script.js`, `img/`) a la raíz del repositorio
   (en la web de GitHub: **Add file → Upload files** y arrastra los archivos y la carpeta `img`).
3. Ve a **Settings → Pages**, en *Source* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
4. En un par de minutos estará en `https://TU-USUARIO.github.io/dumbitos/`.
5. Genera el QR con esa URL y ponlo en la revista.

## Cambiar textos o fotos

- Títulos y pies de foto del carrusel: arriba del todo en `script.js` (lista `PHOTOS`).
- Para añadir una foto: métela en `img/` y añade una línea a `PHOTOS`.
- Fechas de la boda y del aniversario: `WEDDING` y `TOGETHER` en `script.js`.
