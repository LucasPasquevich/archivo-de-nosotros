# Archivo de nosotros

Una búsqueda del tesoro en cuatro páginas estáticas. Está pensada para abrirse desde el celular.

## Publicar en GitHub Pages

Subí el contenido de esta carpeta a la rama `main` de un repositorio, incluido
el archivo `.nojekyll`. En **Settings → Pages**, elegí **Deploy from a branch**,
`main` y **/(root)**. Copiá la dirección que muestra **Visit site** cuando esté listo.

Todo el sitio usa rutas relativas, así que se puede publicar en cualquier
subruta de GitHub Pages. Las herramientas de cifrado y hash del navegador
funcionan con HTTPS o, para pruebas en la computadora, con localhost.

Para probar en la computadora sin publicar, ejecutá desde esta carpeta:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Abrí [http://localhost:8000/](http://localhost:8000/) en el navegador.
