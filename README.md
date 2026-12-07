# Catálogo de productos

Estructura del repositorio:

```
index.html     (diseño, no hace falta tocarlo)
config.js      (marca, contacto, categorías y productos)
img/           (logo.png y fotos de productos)
```

## Publicar en GitHub

1. Crea un repositorio nuevo y sube estos archivos y la carpeta `img/`.
2. En Settings > Pages, elige la rama `main` y la carpeta `/ (root)`.
3. Tu catálogo quedará en `https://TU-USUARIO.github.io/NOMBRE-REPO/`.

## Cómo modificarlo

Edita `config.js` directamente desde GitHub (icono del lápiz) o desde tu computadora y haz commit. Para agregar fotos, súbelas a `img/` y escribe su ruta en el producto.

## Seguridad

- El sitio es solo de lectura para los visitantes. Nadie puede cambiar el contenido sin acceso de escritura a tu repositorio.
- Activa la verificación en dos pasos en tu cuenta de GitHub.
- En Settings > Branches, protege la rama `main` si trabajas con más personas.
- No guardes contraseñas ni datos privados en el repositorio: todo lo que subas es visible si el repo es público.
- El código escapa todo el texto y solo acepta enlaces `https` o rutas locales, y la página incluye una política de seguridad de contenido (CSP).
