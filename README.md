# jhonatan-albarracin.github.io

**POPE** (Portafolio Personal para la Empleabilidad) terminado. Están rellenados `00 · Portada` a `06 · Contacto` y todo el apéndice: A1 (DAFO + CAME), A2 (marca), A3 (documentos) y A4 (referencias). Solo queda la revisión final antes de exponer.

Formato: **minimalista suizo**. Rejilla de 12 columnas, tipografía sans en mayúsculas, mucho espacio en blanco, reglas gruesas y un solo acento rojo. Sin tarjetas redondeadas, sombras ni iconos. Paleta: blanco roto, negro y rojo `#b3261e`. Las fichas con barra roja alternan claridad: 00 negro, 01 blanco, 02 negro, 03 blanco, 04 negro, 05 blanco y 06 negro.

Los PDF y las imágenes locales se abren en un **visor dentro de la página**, con zoom de 100 % a 200 %. Se cierra pulsando fuera del documento, en «Cerrar ×» o con `Esc`; no se abre otra pestaña. Los enlaces externos (GitHub, demo, LinkedIn) siguen abriendo normalmente.

## Estructura del sitio

```text
#portada       00 · Identidad profesional (rellenado: nombre, título, puesto, frase y fecha)
#sobre-mi      01 · Presentación y objetivo + imagen del diploma (rellenado)
#competencias  02 · 8 técnicas, 4 personales, 3 autodidactas y evidencia (rellenado)
#proyectos     03 · miCita (en curso, maqueta) + Formulario de alta (terminado, demo y captura real), rellenados
#formacion     04 · Titulación, cursos, certificaciones e idiomas
#experiencia   05 · Prácticas, empleos o colaboraciones
#contacto      06 · Email, GitHub, LinkedIn y CV (rellenado; sin teléfono en la web)
#apendice      A1 DAFO/CAME, A2 marca, A3 documentos y A4 referencias
```

Todo lo que aparece entre corchetes `[…]` y sobre una línea es un hueco. Sustitúyelo por información real; si algún apartado no aplica, déjalo marcado como “pendiente” en vez de inventar datos.

## Archivos del repositorio

```text
.
├── index.html                     # Portafolio (capítulos 00–06 rellenados)
├── assets/
│   ├── css/styles.css             # Estilo suizo, responsive, print
│   ├── js/main.js                 # Índice móvil, sección activa y visor de PDFs/imágenes
│   ├── img/diplomaDistinguido.jpg # Vista previa del diploma; abre el PDF público
│   ├── img/micita-mockup.jpg      # Maqueta conceptual de miCita (no es una captura real)
│   ├── img/formulario-alta.jpg    # Captura real de la demo del proyecto 02
│   ├── img/certificado-preview.jpg # Miniatura de la versión pública; es el enlace al PDF
│   ├── img/ingles-b2-preview.jpg  # Miniatura de la versión pública; es el enlace al PDF
│   ├── img/peti-practicas-preview.jpg # Miniatura de la versión pública; es el enlace al PDF
│   └── favicon.svg
├── robots.txt
├── sitemap.xml
├── docs/
│   ├── Ficha_practica_Portfolio_IPE_ para hacer un portafolio.pdf  # Guía original
│   ├── 04_GUIA_FICHA_PRACTICA.md  # Guía transcrita, checklist y reflexión
│   ├── POPE.docx
│   ├── Rúbrica POPE pdf.pdf
│   ├── Rúbrica exposicón  oral del portafolio.docx
│   ├── CV_Jhonatan_Albarracin.pdf # CV corregido, sin la entrada ficticia
│   ├── CV_Jhonatan_Albarracin_CORREGIDO.md
│   ├── Certificado_Habilidades_Para_La_Vida_redacted.pdf # Cédula oculta; resto intacto
│   ├── Certificado_Ingles_B2_redacted.pdf # Cédula oculta; números de serie visibles
│   ├── Certificado_PETI_Practicas_redacted.pdf # Cédula oculta; datos del emisor visibles
│   ├── diploma_estudiante_distinguido_redacted.pdf # Cédula oculta; resto intacto
│   ├── presentación.pdf
│   ├── 01_INSTRUCCIONES_POPE.md
│   ├── 02_RUBRICA_POPE.md
│   ├── 03_RUBRICA_EXPOSICION.md
│   ├── GUION_EXPOSICION.md        # Guion de apoyo (requiere datos rellenos)
│   └── MATRIZ_EVALUACION.md
├── PROCESO.md                     # Bitácora, incluye los diseños descartados
└── README.md
```

Los PDF publicados (tres certificados y el diploma) son las versiones preparadas manualmente por el usuario: la cédula está oculta y el resto del contenido se conserva tal cual, por decisión expresa suya. La vista previa del diploma se generó desde su PDF redactado. Los originales completos están fuera del repositorio, en `C:\Users\jhonatan\Documents\certificados_originales_POPE`.

## Ver en local

No necesita instalación: HTML, CSS y JavaScript puro, sin fuentes externas.

```powershell
python -m http.server 8000
```

Abrir <http://localhost:8000/>.

## Publicar

El repositorio `jhonatan-albarracin.github.io` sirve la rama `main` desde la raíz:

1. Confirmar que `index.html` está en la raíz.
2. En GitHub: **Settings → Pages → Source → Deploy from a branch → `main` / `(root)`**.
3. Hacer `git add .`, `git commit` y `git push origin main`.
4. Comprobar <https://jhonatan-albarracin.github.io/>.

## Antes de publicar

- A4 cerrado con dos referencias y la carta de recomendación de PETI; no se incluyen testimonio ni servicio comunitario al no haber datos reales que aportar.
- Comprobar que `docs/CV_Jhonatan_Albarracin.pdf` coincide con `docs/CV_Jhonatan_Albarracin_CORREGIDO.md`.
- Usar `docs/04_GUIA_FICHA_PRACTICA.md` como checklist final.
- El teléfono no se publica en la web; solo aparece en el CV para el proceso de selección.
- Los commits los hace el usuario.
