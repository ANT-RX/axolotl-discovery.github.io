# Sitio web — Axolotl Discovery

## Estructura del sitio (multipágina)

Sitio estático, sin build. Cada página vive en su carpeta con un `index.html` y se sirve como `/carpeta/`
(Cloudflare y GitHub Pages lo resuelven solos):

| Ruta | Archivo | Contenido |
|---|---|---|
| `/` | `index.html` | Portada, enlaces a redes y "Tres caminos" |
| `/nosotros/` | `nosotros/index.html` | Empresa, cómo trabajamos y conferencias |
| `/descargas/` | `descargas/index.html` | Software (desde `educacion.json`) y precios |
| `/servicios/` | `servicios/index.html` | Paquetes, metales, dinámica, primers, portafolio y cotizador |
| `/contacto/` | `contacto/index.html` | Correo, ubicación y GitHub |
| `/terminos-tesis/` | `terminos-tesis/index.html` | Términos de la edición Tesis |
| `/privacidad/` | `privacidad/index.html` | Privacidad y uso de datos (enlazada desde el pie de todas las páginas) |

- Estilos comunes: `assets/css/sitio.css`. Scripts: `assets/js/` (`comun.js` en todas; `metales`, `portafolio`,
  `descargas`, `conferencias`, `cotizar` y `precios` solo donde se usan).
- La barra superior y el pie **se repiten en cada página** (no hay build). Si cambias un enlace del menú o un dato del pie,
  cámbialo en los seis `index.html`.
- Para añadir una página: crea `nueva/index.html` copiando una existente, agrégala al menú y a `sitemap.xml`.
- Las rutas de los JSON pueden escribirse como `assets/...` o `./assets/...`: el sitio las convierte a rutas absolutas.
- **Redes sociales:** los iconos de LinkedIn e Instagram están en `index.html` y `contacto/index.html` (bloque `class="sigue"`).
- **Precios del software:** están escritos en `descargas/index.html` y en `assets/js/precios.js` (valores mensual / 1 año / 3 años).
- Tipografía de títulos: Michroma (Google Fonts), alternativa libre a Anurati.


## Axolotl for Education

Las herramientas educativas se leen de `assets/educacion.json`. Mientras esté vacío (`[]`),
la sección muestra un aviso de "próximamente". Para agregar una herramienta, añade un objeto:

```json
[
  {
    "titulo": "Nombre de la herramienta",
    "nivel": "Bachillerato · Licenciatura",
    "descripcion": "Qué hace y qué aprende el estudiante con ella.",
    "etiquetas": ["Docking", "Interactivo"],
    "enlace": "https://enlace-a-la-herramienta",
    "codigo": "https://github.com/Axolotl-Discovery/repo",
    "imagen": "./assets/educacion/captura.png"
  }
]
```

Solo `titulo` y `descripcion` son obligatorios; los demás campos se pueden omitir.

Para una app que se descarga (en vez de abrirse en el navegador) agrega:
`"descarga": true` (el enlace se abre en la misma pestaña), `"boton": "Descargar para Windows"`
(texto del botón; por defecto "Abrir herramienta") y `"nota": "Windows 10/11 · 160 MB"` (texto pequeño bajo el botón).
Para una app con varias descargas (una por sistema) usa en su lugar `"descargas"`: una lista de
`{"so": "windows" | "mac" | ..., "boton": "Descargar para Mac", "enlace": "..."}`. El botón del sistema del visitante
sale relleno y los demás con borde; con `"secundario": true` la opción sale como enlace pequeño (p. ej. Mac con Intel).
Para que el enlace siempre baje la última versión usa
`https://github.com/<org>/<repo>/releases/latest/download/<archivo>`.

## Conferencias

La sección muestra un carrusel de fotos que se lee de `assets/conferencias.json`. Mientras esté vacío (`[]`),
aparece el aviso "Pronto compartiremos aquí fotos de nuestras conferencias". Sube las fotos a
`assets/conferencias/` y añade un objeto por foto, en el orden en que quieres que salgan:

```json
[
  {
    "imagen": "./assets/conferencias/charla-2027-03.jpg",
    "titulo": "Nombre de la conferencia",
    "descripcion": "Dónde y cuándo, o una frase sobre la foto.",
    "alt": "Descripción de la foto para lectores de pantalla"
  }
]
```

Solo `imagen` es obligatorio; `titulo`, `descripcion` y `alt` son opcionales. Las imágenes deben estar dentro del
propio sitio (la política de seguridad `_headers` solo permite imágenes locales). Conviene reducirlas a unos
1600 px de ancho y menos de 500 KB cada una. La foto se recorta para llenar el marco (16:10 en escritorio,
4:3 en celular), así que deja a las personas hacia el centro.

## Cambio temporal (diciembre 2026)
Las descargas de Axolotl Docking están deshabilitadas: la tarjeta muestra "Solicitar acceso a beta testers" (correo). Los enlaces originales quedaron en `descargas_pausadas` dentro de `assets/educacion.json`; para reactivarlos, renómbralo a `descargas` y quita `enlace`/`boton`. La versión anterior está en la rama `respaldo-2026-12-03`.
