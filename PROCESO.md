# Proceso de construcción del POPE

Registro continuo del trabajo realizado para crear este **Portafolio Personal para la Empleabilidad (POPE)**. Sirve como bitácora para el centro, como memoria técnica para Jhonatan y como guía para mantener el sitio.

**Repositorio central:** `C:\Users\jhonatan\Documents\proyectos\jhonatan-albarracin.github.io`
**Destino de publicación:** `https://jhonatan-albarracin.github.io/`
**Fecha de inicio:** 18 de noviembre de 2026

---

## 0. Qué es un POPE

POPE significa **Portafolio Personal para la Empleabilidad**. No es solo un CV en PDF: es un sitio (o documento) visual donde se muestran juntos:

- el currículum y los datos de contacto;
- las habilidades organizadas por categorías;
- una biografía breve (“acerca de mí”);
- títulos, licencias y certificaciones;
- referencias y testimonios;
- muestras de trabajo;
- servicio comunitario, premios y logros.

Además, la rúbrica de la actividad exige un **DAFO y CAME**, análisis de competencias, originalidad, organización, marca personal y calidad de presentación. Por eso el sitio incluye secciones específicas para esos criterios y un documento de trazabilidad.

---

## 1. Fase de investigación (entradas)

| Paso | Acción | Resultado |
| --- | --- | --- |
| 1.1 | Listar el repositorio central. | Encontramos `README.md` (con la palabra `POPE`) y la carpeta `docs/`. |
| 1.2 | Inventariar `docs/`. | `POPE.docx`, `Rúbrica POPE pdf.pdf`, `Rúbrica exposicón oral del portafolio.docx`, `CV_Jhonatan_Albarracin.pdf`, `presentación.pdf`. |
| 1.3 | Extraer el texto de los DOCX. | Se leyó `word/document.xml` dentro del ZIP con Python (stdlib `zipfile` + `re`). No hacía falta instalar nada. |
| 1.4 | Extraer el texto de los PDF. | Se instaló `pypdf` y se extrajeron las páginas con `PdfReader(...).pages`. |
| 1.5 | Revisar los perfiles de GitHub con la API pública. | Se confirmaron repositorios en `jhonatan-albarracin` y `SoloK4tt` para elegir muestras reales. |
| 1.6 | Revisar el proyecto local de XAMPP (`C:\xampp\htdocs\pruebaopencode`). | Se valoró como posible muestra; finalmente se descartó por decisión del usuario. |

### Comandos utilizados (PowerShell / Python)

```powershell
python -c "import zipfile,re,html; z=zipfile.ZipFile(r'...\POPE.docx'); x=z.read('word/document.xml').decode('utf-8'); x=re.sub(r'</w:p>', '\n', x); x=re.sub(r'<[^>]+>', '', x); print(html.unescape(x))"
python -m pip install --user --quiet pypdf
python -c "from pypdf import PdfReader; print('\n'.join((p.extract_text() or '') for p in PdfReader(r'...\Rúbrica POPE pdf.pdf').pages))"
```

### Hallazgo relevante

La rúbrica puntúa el **análisis DAFO y CAME** con 0,25 sobre 0,5 solo si hay **más de 5 elementos en cada apartado y están explicados**. Por eso el sitio tiene exactamente 6 elementos justificados por cuadrante y 6 acciones por bloque CAME.

---

## 2. Fase de decisiones

| Decisión | Motivo |
| --- | --- |
| Publicar en la **raíz** del repo (`index.html`), no en `/docs`. | Los repositorios `usuario.github.io` sirven la rama `main` desde la raíz. La carpeta `docs/` se reserva para documentos de apoyo. |
| Usar HTML, CSS y JS propios, sin framework. | GitHub Pages es estático; así no hay build, dependencias ni coste. Además es una muestra de competencia técnica. |
| Idioma español. | Es el idioma de la actividad y del CV. |
| Honestidad con los datos. | La versión original del CV incluía una entrada ficticia (TechSolutions). Se eliminó de la web y se creó `docs/CV_Jhonatan_Albarracin_CORREGIDO.md`. La web distingue **realizado / en curso / objetivo**. |
| Muestras con etiqueta de estado. | El propio usuario consideraba sus proyectos “incompletos”. En lugar de ocultarlos, se muestran como evidencia de aprendizaje con estado real: es más creíble y responde al criterio de muestras de trabajo académicas. |
| Publicar el CV completo (teléfono, email y referencias). | Decisión explícita del usuario. Se documenta el riesgo de exposición en la matriz de evaluación. |
| Servicio comunitario sin inventar. | No hay datos reales de voluntariado; se declara el plan y se marca como pendiente. |
| Nombres de archivo ASCII en los enlaces (`GUION_EXPOSICION.md`, `MATRIZ_EVALUACION.md`). | Evita problemas de codificación de URLs con acentos en GitHub Pages. |

---

## 3. Fase de arquitectura de contenidos

Se definió una página única con nueve secciones numeradas y un menú fijo (distribución inicial; la versión definitiva está en la iteración 3):

1. **Portada** — tesis, lema, llamadas a la acción y tarjeta de identidad.
2. **Perfil** — biografía y ficha rápida.
3. **Competencias** — duras, blandas, autodidactas y logros.
4. **Trayectoria** — línea de tiempo con estados.
5. **Proyectos** — tres repositorios reales con el estado indicado.
6. **DAFO + CAME** — 6 + 6 + 6 + 6 elementos y 4 x 6 acciones.
7. **Marca personal** — lema, pilares y hoja de ruta de 90 días.
8. **Documentos** — CV, presentación, guion, proceso, matriz e instrucciones.
9. **Referencias y contacto** — dos referencias del CV y canales de contacto.

Cada sección corresponde a un requisito del documento `POPE.docx` o a un criterio de la rúbrica; la correspondencia está en `docs/MATRIZ_EVALUACION.md`.

---

## 4. Fase de implementación

### Archivos creados

| Archivo | Función |
| --- | --- |
| `index.html` | Estructura semántica, textos y enlaces del portafolio. |
| `assets/css/styles.css` | Sistema visual, responsive, print y `prefers-reduced-motion`. |
| `assets/js/main.js` | Menú móvil y copia de email. |
| `docs/CV_Jhonatan_Albarracin_CORREGIDO.md` | CV en texto sin la entrada ficticia; versión de consulta del PDF publicado. |
| `assets/favicon.svg`, `robots.txt`, `sitemap.xml` | Icono y metadatos para buscadores; evitan peticiones 404 durante la auditoría. |
| `PROCESO.md` | Esta bitácora. |
| `docs/01_INSTRUCCIONES_POPE.md` | Instrucciones extraídas del DOCX original. |
| `docs/02_RUBRICA_POPE.md` | Rúbrica extraída del PDF original. |
| `docs/03_RUBRICA_EXPOSICION.md` | Rúbrica de exposición oral. |
| `docs/GUION_EXPOSICION.md` | Guion cronometrado para la defensa. |
| `docs/MATRIZ_EVALUACION.md` | Relación criterio → evidencia y riesgos. |

### Archivos conservados sin modificar

- `docs/CV_Jhonatan_Albarracin.pdf`
- `docs/presentación.pdf`
- `docs/POPE.docx`
- `docs/Rúbrica POPE pdf.pdf`
- `docs/Rúbrica exposicón  oral del portafolio.docx`

### Archivos modificados

- `README.md`: se mantuvo el cambio previo del usuario (`PEPO` → `POPE`) y se amplió con instrucciones de uso y publicación.

### Sistema visual inicial

> Sustituido por la paleta huevo roto / borgoña / negro en la iteración 3.

Paleta oscura (`#0a1220`) con acento verde menta (`#5ce1bd`), ámbar para estados previstos y azul para tecnologías. Tipografías `Space Grotesk` e `IBM Plex Mono` con fallbacks del sistema. La metáfora es un *build log*: etiquetas de sección tipo `01 / Perfil`, tarjeta `/perfil.json`, ventana de código y línea de tiempo con nodos.

---

## 5. Fase de verificación

Comprobaciones realizadas antes de dar por terminada la entrega:

- [x] Los nueve enlaces del menú apuntan a IDs existentes.
- [x] Los enlaces a documentos apuntan a archivos reales (sin acentos en la URL).
- [x] Los enlaces externos usan `target="_blank" rel="noopener"`.
- [x] La web es de una sola columna en móvil y el menú se abre/cierra con `aria-expanded`.
- [x] `skip-link`, `:focus-visible`, `aria-live` y `prefers-reduced-motion` están presentes.
- [x] No se usa `innerHTML` con datos externos ni se cargan scripts de terceros.
- [x] Las cifras del CV (4,0/5,0; 6 meses; B2) coinciden entre web y el CV corregido. Desde la iteración 16, el PDF publicado es la versión corregida, sin la entrada ficticia.
- [x] Prueba en navegador real: menú móvil abre/cierra, los enlaces del menú navegan y cierran el panel, consola sin errores y sin desbordamiento horizontal a 512 px.
- [x] Lighthouse: accesibilidad 1,00 / buenas prácticas 1,00 / SEO 1,00 sin fallos (tras corregir el nombre accesible del enlace de marca).
- [ ] Verificar el despliegue en GitHub Pages después del `push`.

### Prueba local recomendada

```powershell
cd "C:\Users\jhonatan\Documents\proyectos\jhonatan-albarracin.github.io"
python -m http.server 8000
```

Abrir `http://localhost:8000/` y revisar menú, enlaces y vista móvil (F12 → device toolbar). Si Python no está instalado, abre `index.html` directamente o usa cualquier servidor estático local.

---

## 6. Fase de publicación en GitHub Pages

1. Guardar todos los archivos en la rama `main`.
2. Confirmar que `index.html` está en la **raíz** del repositorio.
3. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Esperar 1–2 minutos y abrir `https://jhonatan-albarracin.github.io/`.
5. Si aparece 404, revisar que el repo sea público y que el nombre del repositorio sea exactamente `jhonatan-albarracin.github.io`.

Comandos habituales:

```powershell
git status
git add .
git commit -m "POPE: portafolio personal, DAFO/CAME y documentación del proceso"
git push origin main
```

> No se hizo `push` automático: publicar deja los datos personales accesibles en internet y conviene que Jhonatan revise el resultado antes. El primer `push` lo hizo el usuario el 30/11/2026 (commit `c31fc6b`); después publicó A1/A2 (`17e25ea`) y A4 + visor (`e8c843c`), ya en `origin/main`.

---

## 7. Mantenimiento

- **Cada cambio de proyecto:** actualizar `#proyectos` y la matriz de evaluación.
- **Cada mes:** revisar enlaces, estado del DAFO/CAME y la hoja de ruta.
- **Antes de cada entrevista:** adaptar el PDF del CV y resaltar en la web las competencias que pide el puesto (el documento original recomienda personalizar el portafolio).
- **Si un proyecto se termina:** añadir el enlace y una captura real en `#proyectos`.
- **Si se consigue un testimonio escrito:** añadirlo en `#referencias` y tachar la acción E3 del CAME.

---

## 8. Pendientes concretos

1. Confirmar que las dos referencias aceptan aparecer con nombre y cargo en la web y decidir si sus correos se publican también en A4 (hoy solo están en el CV).
2. Cerrar el primer módulo funcional de miCita y sustituir la maqueta por una captura real.
3. Comprobar que `docs/CV_Jhonatan_Albarracin.pdf` coincide con `CV_Jhonatan_Albarracin_CORREGIDO.md` y sustituirlo si no.
4. Ensayar el guion de exposición tres veces con cronómetro.
5. Revisar la ortografía y los enlaces antes de exponer.
6. Probar el visor en un móvil real y en Firefox; en Chrome ya se comprobó.
7. Mantener los commits y el `push` bajo control del usuario.

---

## 9. Iteración 2 · correcciones del usuario (18/11/2026)

Después de revisar la primera versión se recibieron tres observaciones. Se registran aquí porque forman parte del proceso de diseño del portafolio.

| Observación | Corrección aplicada |
| --- | --- |
| “Prácticas de desarrollo web · TechSolutions” era **ficticio**. | Se eliminó el elemento de la línea de tiempo, del guion de exposición y de la matriz. Se creó `docs/CV_Jhonatan_Albarracin_CORREGIDO.md` sin esa entrada. El PDF original se conservó al principio como documento histórico, pero en la iteración 16 se sustituyó por el PDF corregido; la web enlaza ese PDF. |
| En lugar de prácticas, el objetivo es una **multinacional** (Indra, Google, Amazon…). | Se añadió el objetivo en portada, ficha rápida, línea de tiempo (“objetivo · 2027 en adelante”), marca personal, guion y contacto. Siempre redactado como meta, nunca como experiencia ya conseguida. |
| Demasiado texto, letra pequeña y colores que cansan / cuesta leer. | Se acortaron los textos de casi todas las secciones. Se subió el tamaño base de 16 px a 17 px y el de las listas DAFO/CAME a 1 rem. Se aclararon `--muted` y `--muted-dark`, se elevó el contraste de los comentarios de código y se aumentó el interlineado. El DAFO/CAME mantiene los 6 elementos explicados que exige la rúbrica, pero con frases de una línea. |

### Resultado de la segunda verificación

- [x] Enlaces locales y anclas revisados de nuevo tras la reescritura de `index.html`.
- [x] Sin 404 de `favicon.ico`, `robots.txt` ni `sitemap.xml`.
- [x] Lighthouse vuelto a ejecutar tras el cambio de tipografía y colores: accesibilidad 1,00 / buenas prácticas 1,00 / SEO 1,00, sin fallos.
- [x] Ninguna mención a TechSolutions queda en la web ni en los documentos de apoyo (salvo la nota que explica la corrección).

---

## 10. Iteración 3 · rediseño visual y alcance (18/11/2026)

Nuevas indicaciones del usuario antes de publicar:

| Observación | Corrección aplicada |
| --- | --- |
| Los commits los hace el usuario. | Se hicieron `git reset --soft origin/main` para devolver los dos commits locales al área de preparación. Esta sesión ya no crea commits; todo queda listo para que Jhonatan revise y confirme. |
| Quitar la muestra de temática lúdica que no gustaba. | Se eliminó por completo de `index.html`, del CV corregido, del guion, de la matriz y de esta bitácora. Las muestras son tres repositorios reales (`proyectoDWES`, `Flask-MongoDB-CRUD`, `triqui-acs`). |
| Nueva paleta: **huevo roto** de fondo, **borgoña** principal y **negro** complementario. | Se redefinieron las variables CSS: `--egg #f4eee2`, `--egg-light #fffaf2`, `--egg-dark #e8ddca`, `--wine #6f1f2e`, `--wine-dark #49131f`, `--wine-light #a84659`, `--ink #171313`. Los tonos extra son solo aclarados/oscurecidos de esos tres colores; el gris cálido `--muted #5d504a` permite leer texto secundario sin fatiga. |
| Diseño de **tarjetas**, tipo bento sin llegar a serlo. | Se reescribió `styles.css` con cuadrículas `bento-*` de 12 columnas: tarjetas anchas y estrechas conviven en la misma fila (perfil 7/5, competencias 6/3/3, proyectos 7/5 + una ancha, marca 6/2/2/2). Bordes finos, esquinas redondeadas y sombras suaves; sin degradados ni brillos. |
| Menos texto, más imágenes o iconos. | Se añadieron nueve iconos SVG propios y reutilizables en la cabecera de cada sección; la tarjeta de proyectos incluye una vista previa dibujada con CSS. Se acortaron los párrafos a una o dos frases y se conservaron los 6 elementos explicados por bloque DAFO/CAME que pide la rúbrica. |
| Texto fácil de leer. | Tamaño base 18 px, interlineado 1,6, listas DAFO/CAME de 0,98 rem y contraste alto (borgoña/negro sobre huevo roto). |
| No complicar el código. | `main.js` pasó de 70 a unas 30 líneas: solo menú móvil y copia de email. Se eliminaron el *scroll spy* y las animaciones de revelado. Se usó una sola hoja CSS plana y SVG en línea sin librerías externas. |

### Tercera verificación

- [x] Comprobar en navegador el menú móvil (abre/cierra y se cierra al pulsar un enlace) y el botón de copiar email; si el navegador bloquea el portapapeles, muestra el correo para copiarlo a mano.
- [x] Revisar que no haya desbordamiento horizontal a 497 px de ancho; se corrigió la prioridad de las reglas `nth-child` en las cuadrículas.
- [x] Confirmar que no queda ninguna referencia a la muestra eliminada (`grep` devuelve 0 coincidencias).
- [x] Todos los enlaces internos y a documentos devuelven 200; consola sin errores; contraste texto/fondo 15,96:1 y borgoña/fondo claro 10,57:1.
- [ ] El usuario revisa y crea los commits; después se hace `push` y se configura Pages.

---

## 11. Iteración 4 · reestructuración según la ficha de práctica (25/11/2026)

Apareció un documento nuevo en `docs/`: **`Ficha_practica_Portfolio_IPE_ para hacer un portafolio.pdf`**. Se extrajo su texto con `pypdf` y se guardó una versión de trabajo en `docs/04_GUIA_FICHA_PRACTICA.md` (incluye la checklist y las preguntas de reflexión con espacio para responder).

### Qué pedía la ficha y qué se cambió

| Requisito nuevo | Cambio aplicado |
| --- | --- |
| Seis apartados mínimos: sobre mí, competencias, proyectos, formación, experiencia y contacto | `index.html` se reescribió con ese orden exacto y numeración `01`–`06` en el menú. La antigua “Trayectoria” se dividió en `#formacion` y `#experiencia`. |
| Dos proyectos del ciclo con seis datos por tarjeta | `#proyectos` pasa de tres muestras a **dos tarjetas**. Cada una tiene huecos etiquetados para nombre, problema, tecnologías, parte propia, dificultad/solución y enlace o captura. Los huecos se ven en terracota y llevan comentarios HTML con instrucciones. |
| Al menos 4 técnicas y 3 personales; no inventar conocimientos | `#competencias` muestra 8 técnicas y 4 personales, cada categoría con evidencia. Se conserva la categoría autodidacta de la rúbrica POPE. |
| Frase profesional breve y titulación de Técnico Superior en DAW | Portada y tarjeta de identidad actualizadas con la frase de la ficha y el grado en curso. |
| No publicar datos personales innecesarios | Se retiró el teléfono del apartado `#contacto` y se dejó un comentario HTML para volver a añadirlo si se quiere. El CV de `docs/` lo mantiene para el proceso de selección. |
| DAFO/CAME, marca, documentos y referencias | Se movieron a un **apéndice** (`#apendice`) para que el núcleo del portafolio sea exactamente lo que pide la ficha. Se mantienen los 6 elementos explicados por cuadrante y las 4×6 acciones CAME que exige la rúbrica. |
| Diseño claro y legible; el usuario no estaba a gusto con las paletas anteriores | Nueva paleta **marfil (`#f7f4ec`) / pizarra (`#2f5065`) / terracota (`#b25c3d`)**. El pizarra estructura y la terracota señala los huecos y los acentos. Se descartan el negro/azul oscuro y el blanco/rojo que se probaron antes. Se actualizó también `assets/favicon.svg` y `meta theme-color`. |

### Estructura resultante

```text
#inicio → 01 sobre-mi → 02 competencias → 03 proyectos
        → 04 formacion → 05 experiencia → 06 contacto
        → #apendice (analisis, marca, documentos, referencias)
```

### Documentos actualizados en esta iteración

- `index.html`, `assets/css/styles.css`, `assets/favicon.svg`: sitio y sistema visual.
- `docs/04_GUIA_FICHA_PRACTICA.md`: nuevo; ficha transcrita, checklist y reflexión.
- `docs/01_INSTRUCCIONES_POPE.md`: tabla de correspondencia con los nuevos anclas.
- `docs/MATRIZ_EVALUACION.md`: evidencias, checklist de la ficha y riesgo de los proyectos sin rellenar.
- `docs/GUION_EXPOSICION.md`: anclas y guion del bloque de formación/experiencia y proyectos.
- `README.md`: estructura del sitio, inventario y pendientes.
- `assets/js/main.js`: sin cambios; siguen bastando el menú móvil y la copia de email.

### Verificación de esta iteración

- [x] Los siete enlaces del menú apuntan a IDs existentes (`sobre-mi`, `competencias`, `proyectos`, `formacion`, `experiencia`, `contacto`, `apendice`).
- [x] Los seis apartados de la ficha aparecen antes del apéndice y con su numeración.
- [x] Cada tarjeta de proyecto contiene los seis campos que pide la ficha y un espacio para captura.
- [x] `competencias` tiene 8 técnicas y 4 personales; el guion y la matriz reflejan “2 proyectos”.
- [x] No queda teléfono en `#contacto` ni anclas antiguas (`#perfil`, `#trayectoria`) en los documentos de apoyo.
- [x] Contraste del texto principal sobre marfil y de la terracota oscura sobre el fondo claro revisado; `focus-visible`, `skip-link`, `aria-expanded` y `prefers-reduced-motion` se mantienen.
- [ ] **Pendiente del usuario:** rellenar los huecos de `#proyectos`, testimonios, servicio comunitario, cursos y certificaciones; revisar ortografía y enlaces antes de exponer.
- [ ] El usuario revisa y crea los commits; después se hace `push` y se configura Pages.

---

## 12. Iteración 5 · plantilla vacía y nuevo estilo (25/11/2026)

El usuario indicó que el diseño anterior no le convencía y que el problema era **cómo estaba hecho**, no solo la paleta. También pidió **quitar la información** y dejar solo la estructura con huecos para rellenar. Se descarta, por tanto, la versión de tarjetas de la iteración 4.

### Decisión de estilo

| Antes | Ahora |
| --- | --- |
| Tarjetas redondeadas tipo bento, sombras, iconos SVG, 18 px y DM Sans | **Dossier editorial**: capítulos numerados con regla fina, tipografía serif del sistema, índice fijo, líneas para escribir y sin adornos |
| Datos reales ya redactados | **Plantilla vacía**: todo entre corchetes `[…]` o sobre una línea es un hueco pendiente |
| Marfil / pizarra / terracota | **Papel hueso `#f3efe6` / tinta grafito `#1d2426` / acento mostaza `#7d550f`**; se eliminan las fuentes externas |
| Menú con seis enlaces + CTA | Índice `00–06` + apéndice, desplegable en móvil |
| “Copiar email” en JavaScript | JavaScript reducido a abrir/cerrar el índice |

### Estructura actual de `index.html`

```text
#portada      00 · Nombre, titulación, puesto y frase
#sobre-mi     01 · Presentación, objetivo, ubicación, idiomas y logro
#competencias 02 · Técnicas, personales, autodidactas y evidencias
#proyectos    03 · Dos fichas: qué es, problema, tecnologías, mi parte, dificultad, solución y enlace
#formacion    04 · Dos bloques de estudios + cursos, certificaciones e idiomas
#experiencia  05 · Dos bloques de experiencia con resultados
#contacto     06 · Email, GitHub, LinkedIn, CV y teléfono opcional
#apendice     A1 DAFO/CAME · A2 Marca · A3 Documentos · A4 Referencias
```

Se conservan los seis apartados mínimos de la ficha de práctica y el apéndice con DAFO/CAME, pero ahora como **capítulos en blanco**. La rúbrica sigue teniendo cabida: 6 líneas por cuadrante DAFO y 6 por bloque CAME, con espacio para explicar cada elemento.

### Cambios en archivos

- `index.html`: reescrito como plantilla; se eliminaron todos los datos personales, enlaces externos y ejemplos.
- `assets/css/styles.css`: reescrito con el sistema visual de dossier; sin `border-radius`, `box-shadow` ni librerías.
- `assets/js/main.js`: solo el índice móvil.
- `assets/favicon.svg`: nueva paleta y letra “P” de portafolio.
- `README.md`, `docs/01_INSTRUCCIONES_POPE.md`, `docs/04_GUIA_FICHA_PRACTICA.md`, `docs/MATRIZ_EVALUACION.md` y `docs/GUION_EXPOSICION.md`: actualizados al estado de plantilla y al nuevo ancla `#portada`.

### Verificación

- [x] No queda información personal en `index.html`: solo etiquetas e instrucciones entre corchetes.
- [x] Dos fichas de proyecto con los siete campos visibles (los seis de la ficha + enlace) y espacio de captura.
- [x] Seis capítulos antes del apéndice, más el índice `00–06`.
- [x] Sin fuentes externas ni scripts de terceros.
- [ ] El usuario elige si mantiene este estilo o prueba otra variante; aún no se han rellenado los huecos.
- [ ] El usuario revisa y crea los commits; después se hace `push` y se configura Pages.

---

## 13. Iteración 6 · estilo minimalista suizo (25/11/2026)

El usuario descartó el dossier editorial y pidió expresamente la variante suiza que se le ofreció como opción. Se mantiene la **plantilla vacía** y la estructura de capítulos; cambia solo el sistema visual.

| Iteración 5 (descartada) | Iteración 6 (actual) |
| --- | --- |
| Dossier editorial, serif, papel hueso y mostaza | **Minimalismo suizo**: sans, rejilla de 12 columnas, blanco roto `#f7f7f4`, negro `#111318` y rojo `#b3261e` |
| Números de capítulo gigantes en mostaza | Números en cuadrado rojo de 42 px |
| Líneas finas y dobles reglas | Reglas gruesas de 4–10 px y módulos cuadrados |
| Serif del sistema | Helvetica / Arial mayúsculas, titulares `clamp(3.6rem, 10vw, 9rem)` |

`index.html` no se tocó: la estructura y los huecos son los mismos. Se reescribieron `assets/css/styles.css` y `assets/favicon.svg`, y se ajustaron `README.md`, `docs/01_INSTRUCCIONES_POPE.md` y `docs/MATRIZ_EVALUACION.md` para describir el nuevo estilo.

### Verificación

- [x] Plantilla sigue vacía: ningún dato personal en `index.html`; 129 líneas y 2 huecos de nombre de proyecto.
- [x] Rejilla de 12 columnas en portada y capítulos; una columna en móvil. Sin desbordamiento horizontal a 800 px (`scrollWidth` 785).
- [x] Un solo color de acento. Se ajustó `--blank` de `#666c71` a `#62686d` para que el texto de “Espacio para captura o demo” llegue a 4,70:1 sobre el gris de la captura.
- [x] Consola sin errores; Lighthouse: accesibilidad 1,00 / buenas prácticas 1,00 / SEO 1,00. Índice de 8 enlaces y toggle móvil comprobados.
- [x] El usuario prefiere este estilo suizo; se acepta como base definitiva.
- [ ] El usuario revisa y crea los commits; después se hace `push` y se configura Pages.

---

## 14. Iteración 7 · retoques finales dentro del estilo suizo (25/11/2026)

El usuario confirmó que el minimalismo suizo le gusta más, pero preguntó si hacía falta “un poco más de diseño”. La respuesta fue **sí, pero solo en detalles funcionales**: no se cambia la estructura, la paleta ni el carácter de la plantilla.

| Retoque | Por qué | Dónde |
| --- | --- | --- |
| Cuadrado rojo `00` en la portada | Da continuidad con los capítulos `01`–`06` y cierra el sistema de numeración | `index.html` + `.portada .numero` |
| Sección activa en el índice | Al desplazarse, el enlace correspondiente se marca con `aria-current="location"` y un cuadrado rojo; ayuda a orientarse durante la exposición sin añadir ruido | `assets/js/main.js` (`IntersectionObserver`) y `.indice a[aria-current]` |
| `text-wrap: balance` en titulares y `orphans/widows: 3` | Evita líneas huérfanas y rótulos desequilibrados; es invisible pero se nota al imprimir o en pantallas estrechas | `assets/css/styles.css` |
| `scroll-padding-top: 60px` | Los anclares no quedan tapados por la barra fija | `assets/css/styles.css` |

No se añadieron tarjetas, sombras, iconos ni fuentes nuevas. Sigue siendo una plantilla vacía: los únicos textos nuevos son el `00` decorativo (`aria-hidden`) y el estado del índice.

### Verificación

- [x] El `00` es decorativo y no entra en el árbol de accesibilidad.
- [x] `aria-current` se coloca en un solo enlace a la vez: al cargar marca `00 · Portada` y al desplazarse a `#experiencia` marca `05 · Experiencia`.
- [x] Consola sin errores; Lighthouse sigue en 1,00 / 1,00 / 1,00.
- [x] Sin desbordamiento horizontal y con 129 líneas en blanco intactas.
- [ ] El usuario rellena los huecos y hace los commits / `push`.

---

## 15. Iteración 8 · contenido del capítulo 00 (25/11/2026)

El usuario entregó los datos de identidad profesional y pidió revisar expresamente que **no se sobreponga nada** en la portada (UX/UI).

| Campo | Valor escrito |
| --- | --- |
| Nombre y apellidos | Jhonatan Stiven Albarracin Agudelo |
| Titulación | Técnico Superior en Desarrollo de Aplicaciones Web |
| Puesto al que aspiras | Desarrollador de software junior |
| Frase profesional | Ingeniería como base, DAW como especialización. |
| Fecha | Diciembre 2026 |

La fecha se interpreta como **el mes de la exposición**, no como la fecha actual ni la de creación del repositorio. Si la defensa se adelanta o se retrasa, hay que cambiar solo ese campo.

### Revisión de maquetación

Se comprobó la portada en tres escenarios: una columna a 800 px, dos columnas simulando escritorio y una columna estrecha simulando 343 px de contenido.

- Columnas escritorio: separación de **24 px** entre el bloque del título y el de campos; sin solape.
- Una columna: separación vertical de **24 px** entre título y campos; sin solape.
- Cada etiqueta (`dt`) mantiene **12 px** de distancia con su valor (`dd`); ningún texto se sale de su contenedor.
- La titulación y la frase profesional pasan a dos líneas en el escenario de escritorio sin invadir la etiqueta ni el campo siguiente: el borde inferior de `.linea` crece con el contenido.

### Verificación

- [x] Capítulo 00 rellenado; el resto de la plantilla sigue con huecos.
- [x] Sin solapes en portada en los tres escenarios probados.
- [x] Sin desbordamiento horizontal (`scrollWidth` 785 < `innerWidth` 800).
- [x] La fecha queda como `Diciembre 2026`, pendiente de confirmación del usuario si la exposición cambia.
- [ ] El usuario rellena los capítulos 01–06 y el apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 16. Iteración 9 · ficha de identidad con diseño (25/11/2026)

El usuario indicó que los datos del capítulo 00 “parecen sin diseño, no se ven” y que **en pantalla completa se rompe el diseño**. Se revisaron dos causas reales:

1. El titular `PORTAFOLIO` desbordaba su columna de 7/12 a 1200 px: con `10vw` llegaba a 120 px y necesitaba 773 px en un hueco de 653 px.
2. Los valores eran gris cursiva sobre blanco con una línea fina: casi no se distinguían del resto de la plantilla.

### Solución aplicada

| Antes | Ahora |
| --- | --- |
| `clamp(3.6rem, 10vw, 9rem)`, desbordamiento de 120 px a 1200 px | `clamp(3.6rem, 9vw, 6rem)`: 96 px como máximo, cabe en 653 px sin desbordar |
| Campos sobre blanco, valores gris cursiva y línea inferior | **Ficha negra** con barra superior roja de 8 px; etiquetas blancas al 72 % y valores blancos, negrita y 1,12 rem, sin cursiva ni línea |
| Borde izquierdo fino en escritorio | Bloque con fondo propio y separación neta de 24 px respecto al título |
| CSS sin versión en el `<link>` | `styles.css?v=10` para evitar que el navegador sirva una copia antigua tras el cambio |

La ficha mantiene el sistema suizo: Negro `#111318`, rojo `#b3261e`, sin esquinas redondeadas, sin sombras y sin fuentes nuevas. En impresión se fuerza a blanco y negro para no gastar tinta.

### Verificación

- [x] A 1200 px simulados: titular 653/653 px, sin desbordamiento; separación de 24 px con la ficha.
- [x] A 800 px y a 343 px simulados: sin solapes; la etiqueta conserva 8 px de separación con su valor.
- [x] La titulación y la frase profesional pasan a dos líneas sin invadir otros campos.
- [x] Valores en blanco sobre negro: contraste máximo; Lighthouse 1,00 / 1,00 / 1,00 y consola limpia.
- [ ] El usuario rellena los capítulos 01–06 y el apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 17. Iteración 10 · limpieza de texto de plantilla al completar el capítulo 00 (25/11/2026)

El usuario pidió estar pendiente de que, al completar un apartado, **desaparezca el texto que solo servía para indicar cómo rellenarlo**. Se aplica ahora al capítulo 00, que ya está terminado.

### Textos retirados del capítulo 00 y de la interfaz

| Antes | Estado |
| --- | --- |
| `Plantilla para rellenar con tu información real.` (bajo el H1) | Eliminado |
| `Sustituye los textos entre corchetes y escribe sobre las líneas…` | Eliminado |
| `/ plantilla de trabajo` en la barra superior | Sustituido por `/ portafolio personal` |
| `Plantilla de portafolio · completa los campos antes de exponer` en el pie | Sustituido por `Portafolio personal · Diciembre 2026` |
| `<title>Plantilla · Portafolio personal</title>` | Sustituido por el nombre completo del usuario |
| `description` y `og:*` que hablaban de “campos preparados para rellenar” | Reescritos como descripción real del portafolio |
| `theme-color` con el hueso del diseño descartado (`#f3efe6`) | Corregido al blanco roto suizo (`#f7f7f4`) |

### Compromiso de limpieza para los siguientes apartados

Cuando se complete cada sección, hay que retirar estos textos de apoyo y dejar solo el contenido:

| Apartado | Texto a retirar cuando se complete |
| --- | --- |
| `01 · Sobre mí` | `Consejo: aquí solo resumen. Las pruebas van en los capítulos 02 y 03.` y los corchetes `[…]` |
| `02 · Competencias` | `mínimo 4`, `mínimo 3` y las instrucciones de evidencia |
| `03 · Proyectos` | `Completa los seis campos de cada ficha`, `Espacio para captura o demo` y los comentarios `rellenar con un proyecto real` |
| `04 · Formación` | Corchetes de títulos, centros, cursos y certificaciones |
| `05 · Experiencia` | `(opcional)` y las instrucciones entre corchetes |
| `06 · Contacto` | `[correo@ejemplo.com]`, `[Enlace a tu perfil]` y `(opcional)` si se publica el teléfono |
| `A · Apéndice` | `Los seis capítulos anteriores son el mínimo que pide la ficha…` y todas las líneas `[Fortaleza 1 + por qué]`, `[Acción 1]`, etc. |
| Global | Cualquier `[texto entre corchetes]` y la palabra “plantilla” en títulos, metaetiquetas o navegación |

Mientras un apartado siga vacío, sus instrucciones se conservan porque ayudan a rellenarlo. En cuanto tenga contenido real, se eliminan en la misma iteración.

### Verificación

- [x] Capítulo 00 sin texto de “rellena / sustituye / plantilla”.
- [x] Título del navegador, barra y pie ya no dicen “plantilla”.
- [x] `theme-color` coincide con el fondo suizo.
- [x] Sin anclas rotas ni archivos locales ausentes tras el cambio.
- [ ] El usuario rellena los capítulos 02–06 y el apéndice; se aplica la tabla de limpieza anterior.
- [ ] El usuario hace los commits / `push`.

---

## 18. Iteración 11 · capítulo 01 completado (25/11/2026)

El usuario eligió el objetivo A, entregó su propia presentación para pulir y preguntó si su logro era válido. **Sí, sirve**: es verificable, cuantificable y encaja con la rúbrica (“resultados verificables”).

### Texto final escrito

| Campo | Contenido |
| --- | --- |
| Presentación | Soy Jhonatan, desarrollador de software junior con formación en DAW y graduado en ingeniería de sistemas y computación. Disfruto resolviendo problemas concretos con código. Estoy en Gijón y busco mi siguiente proyecto profesional. |
| Objetivo | Busco seguir mejorando mis habilidades como desarrollador de software para crecer como profesional y aportar soluciones claras y mantenibles en un entorno de trabajo real. |
| Ubicación | Gijón, Asturias, España |
| Idiomas | Español nativo e inglés B2 |
| Logro destacado | Obtuve el título de ingeniero en sistemas y computación en Colombia con el diploma de estudiante distinguido y una nota final de 4,0/5,0. |

### Correcciones aplicadas

- `profecional` → `profesional` en la versión elegida por el usuario.
- `ingenieria` → `ingeniería`, `computacion` → `computación`, `gradue` → `Obtuve` para evitar la redundancia de “me gradué… graduado”.
- `4.0/5.0` → `4,0/5,0` (coma decimal en español).
- Se evita repetir “en Colombia” dos veces: la presentación dice el título y el logro aporta el país, el diploma y la nota.

### Limpieza

Se retira `Consejo: aquí solo resumen. Las pruebas van en los capítulos 02 y 03.` y todos los corchetes del capítulo 01, según el compromiso de la iteración 10. Se marcan como completados el checklist de `docs/04_GUIA_FICHA_PRACTICA.md` y `docs/MATRIZ_EVALUACION.md`.

### Verificación

- [x] Capítulo 01 sin corchetes ni texto de instrucción.
- [x] El logro es verificable: título, distinción y nota; sin cifras inventadas.
- [x] Sin solapes: los textos largos de presentación y objetivo se ajustan a dos/tres líneas dentro de su columna.
- [ ] El usuario rellena los capítulos 02–06 y el apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 19. Iteración 12 · ficha clara en el capítulo 01 (25/11/2026)

Al usuario le gustó la ficha negra del capítulo 00, pero pidió **la misma idea en versión clara** para ir alternando claro/oscuro, porque en el capítulo 01 “no se ve el texto y aquí sí hay bastante”.

| Capítulo | Tratamiento | Motivo |
| --- | --- | --- |
| `00 · Portada` | Ficha **negra**, barra roja, valores blancos | Identidad: impacto visual |
| `01 · Sobre mí` | Ficha **clara**, borde negro, barra roja, valores negros | Texto largo: máxima legibilidad y ritmo alterno |

### Cambios aplicados

- `<dl class="campos panel-claro">` en `#sobre-mi`.
- `.panel-claro`: fondo blanco, borde negro de 2 px, barra superior roja de 8 px y padding de 28/30 px.
- Valores en **negro, negrita, 1,08 rem y altura de línea 1,4**, sin cursiva ni línea inferior: se eliminó el gris `--blank` que hacía que el texto “no se viera”.
- `Presentación`, `Objetivo` y `Logro destacado` ocupan las **12 columnas** de la ficha (`.campo.ancho`); `Ubicación` e `Idiomas` van a media anchura.
- En móvil, todos los campos pasan a una columna.
- Se sube la versión del CSS a `styles.css?v=11` para forzar la recarga y evitar la caché del navegador.

Sigue siendo minimalismo suizo: mismos colores, sin esquinas redondeadas, sombras ni fuentes nuevas.

### Verificación

- [x] Contraste del texto principal: negro sobre blanco, sin avisos en Lighthouse.
- [x] Los tres textos largos usan todo el ancho disponible y no se solapan con las etiquetas.
- [x] Ficha 00 oscura y ficha 01 clara: alternancia conseguida sin cambiar la estructura.
- [x] El capítulo 02 vuelve a ficha oscura; se aplicó el mismo sistema al rellenarlo (iteración 13).
- [ ] El usuario hace los commits / `push`.

---

## 20. Iteración 13 · capítulo 02 completado con ficha oscura (25/11/2026)

El usuario entregó las 5 técnicas y las 4 personales, y pidió explícitamente **pulirlas para que pasen los filtros de las IAS** que usan para aceptar un perfil: “si falta agrega, si sobra quita”.

### Criterio aplicado

Se conservan solo competencias que el usuario dijo explícitamente, y se añaden **sinónimos y términos técnicos estándar** que un ATS/IA busca, sin inventar experiencia:

| Usuario escribió | Texto final en el sitio | Términos ATS añadidos |
| --- | --- | --- |
| `HTML5 y CSS3: maquetación adaptable con Flexbox y Grid` | `HTML5 y CSS3: maquetación responsive con Flexbox y CSS Grid` | `responsive`, `CSS Grid` |
| `JavaScript: DOM, eventos` | `JavaScript: manipulación del DOM y gestión de eventos` | `manipulación del DOM`, `gestión de eventos` |
| `Java paradigma de objetos (todo el primer año)` | `Java: programación orientada a objetos (POO/OOP) durante el primer curso` | `programación orientada a objetos`, `POO/OOP` |
| `SQL con MySQL/PostgreSQL: consultas, JOIN y diseño básico` | `SQL con MySQL y PostgreSQL: consultas, JOIN y diseño básico de bases de datos` | `bases de datos`, separación de motores |
| `Git y GitHub: commits, ramas y pull requests` | `Git y GitHub: control de versiones, commits, ramas y pull requests` | `control de versiones` |
| `Resolución de problemas: descomponer un error y probar hipótesis` | `Resolución de problemas: análisis y depuración (debugging) de errores mediante hipótesis y pruebas` | `análisis`, `depuración`, `debugging` |
| `Resiliensia` | `Resiliencia: perseverancia ante errores y cambios, manteniendo el foco en la entrega` | corrección ortográfica; `entrega` |
| `me adapto según las necesidades` | `Adaptabilidad: ajuste de prioridades y enfoque según las necesidades del equipo` | `adaptabilidad`, `prioridades` |
| `Trabajo en equipo: compartir avances y aceptar revisiones de código (metodología SCRUM)` | `Trabajo en equipo y colaboración: avances compartidos, revisiones de código (code review) y metodología Scrum` | `colaboración`, `code review`, `Scrum` |

**No se añadieron** React, Docker, Node.js, Spring Boot ni certificaciones: el usuario no las declaró y no se pueden justificar.

### Autodidactas y evidencia

Se aplican los tres ejemplos propuestos en la iteración anterior, pulidos con el mismo criterio:

- `Aprendizaje autónomo: consulto la documentación oficial y practico con proyectos pequeños antes de aplicar una tecnología nueva`
- `Práctica continua: resuelvo ejercicios de programación y publico las soluciones en GitHub`
- `Pensamiento crítico: comparo soluciones alternativas y justifico cuál conviene según el contexto`

Evidencia de técnicas y de personales redactadas sin inventar proyectos concretos: remiten al capítulo 03, que aún está pendiente.

### Diseño y limpieza

- `<div class="grupos panel-oscuro">`: ficha negra con barra roja, igual que la 00; secuencia **negro → blanco → negro**.
- Texto en blanco, negrita, 0,98 rem y altura de línea 1,35; sin cursiva ni línea inferior.
- Retirados `mínimo 4`, `mínimo 3`, los cinco corchetes de técnicas, los cuatro de personales, los tres de autodidactas y los dos de evidencia.
- La descripción ya no dice “Solo incluye lo que puedas justificar” (instrucción), sino “Conocimientos técnicos, habilidades personales y aprendizaje autónomo”.
- Regla de impresión extendida a `.panel-oscuro` para no imprimir fondo negro.
- CSS servido como `styles.css?v=12` para evitar caché.
- Checklists de `docs/04_GUIA_FICHA_PRACTICA.md` y `docs/MATRIZ_EVALUACION.md` marcados; `README.md` actualizado.

### Verificación

- [x] 5 técnicas, 4 personales, 3 autodidactas y 2 evidencias; cero corchetes en el capítulo 02.
- [x] Sin palabras de instrucción (`mínimo`, `Consejo`, `rellenar`) en el capítulo 02.
- [x] Ficha oscura `rgb(17, 19, 24)` con barra superior roja de 8 px; texto en blanco puro.
- [x] A 800 px: columnas de 204 px, sin desbordamiento horizontal (785 < 800) y sin solapes.
- [x] A 343 px simulados: una columna de 303 px, sin desbordes en los 12 elementos de lista ni en las evidencias.
- [x] Consola sin errores; Lighthouse 1,00 / 1,00 / 1,00.
- [ ] Confirmar con el usuario los tres ejemplos autodidactas y las dos líneas de evidencia.
- [x] El usuario aporta la imagen del diploma y se publica en el capítulo 01 (iteración 15).
- [ ] El usuario rellena los capítulos 03–06 y el apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 21. Iteración 14 · corrección del solape del titular a pantalla completa (25/11/2026)

El usuario avisó de que `02 · Competencias` se superponía con la ficha en pantalla completa. Se reprodujo en un viewport real de **1920 × 1080** con una página de medida temporal (ya eliminada).

### Diagnóstico

| Elemento | Antes (1920 px) |
| --- | --- |
| `.capitulo h2` | `clamp(1.8rem, 3vw, 2.8rem)` → **44,8 px**, `line-height: 0,95` → 42,56 px |
| Cabecera | 3 columnas → **282 px** |
| `MIS COMPETENCIAS` | Se partía en dos líneas; cada glifo mide ~63 px y las líneas se solapaban **21 px** |

La colisión no estaba en la ficha oscura en sí, sino en el **titular de la cabecera**, que se partía y se montaba sobre sí mismo justo al lado de la ficha.

### Corrección

- `.capitulo-cabecera` pasa de **3 a 4 columnas** y `.capitulo-cuerpo` de **9 a 8**; la rejilla sigue siendo de 12 columnas.
- `.capitulo h2` → `clamp(1.6rem, 2.4vw, 2.1rem)` con `line-height: 1.45`.
- A 1920 px el titular mide **356 px dentro de 384 px** y cabe en una línea. A 1000 px mide 272 px dentro de 291 px.
- La altura de línea 1.45 evita también el solape del único título que sigue partiéndose en dos líneas (`Evidencia y proceso`: 2 px de separación entre líneas).
- CSS servido como `styles.css?v=14`.

### Verificación

- [x] 1920 × 1080: `h2lines=1`, `overlaps=none`, `overflow=none`, sin desbordamiento horizontal.
- [x] 1000 px: `h2lines=1`, `overlaps=none`, `overflow=none`.
- [x] 800 px: una columna, titular en una línea, sin solapes.
- [x] 343 px simulados: una columna, cero elementos con desbordamiento.
- [x] Ficha oscura y textos del capítulo 02 intactos; consola sin errores; Lighthouse 1,00 / 1,00 / 1,00.
- [ ] El usuario rellena los capítulos 03–06 y el apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 22. Iteración 15 · evidencia visual del logro en el capítulo 01 (25/11/2026)

El usuario aportó `diplomaDistinguido.jpg` y pidió una sección propia **debajo de la ficha 01**, fácil de ver.

### Cambios aplicados

- Copia del archivo a `assets/img/diplomaDistinguido.jpg` (802 × 620 px, 49 KB; no hace falta optimización).
- Nuevo `<figure class="evidencia-logro">` dentro de `#sobre-mi`, justo después del `<dl class="campos panel-claro">`.
- La imagen se muestra con borde, `alt` descriptivo, `width`/`height` para evitar salto de layout y un enlace al archivo completo (`target="_blank"`, `rel="noopener"`) para ampliarla con un clic.
- Pie: `Diploma de estudiante distinguido · Ingeniería en sistemas y computación · 4,0/5,0`.
- Bloque con barra roja y borde negro, coherente con la ficha 01; sin sombras ni esquinas redondeadas.
- En móvil se elimina el tope de altura para que la imagen use todo el ancho; en impresión se fuerza a blanco y negro.
- CSS servido como `styles.css?v=15`.

### Verificación

- [x] Separación de **24 px** entre la ficha 01 y la nueva sección; sin solapes.
- [x] A 800 px: imagen renderizada a 667 × 516 px dentro de un bloque de 721 px; cabe entera.
- [x] Simulando 1920 px: imagen a 673 × 520 px dentro de 792 px; fácil de ver a pantalla completa.
- [x] A 343 px: imagen a 297 × 230 px, sin desbordamiento horizontal.
- [x] Imagen cargada (`naturalWidth=802`), consola sin errores y Lighthouse 1,00 / 1,00 / 1,00.
- [ ] Revisar que el diploma no muestre datos privados (DNI, correo personal, dirección) antes de la exposición pública.
- [ ] El usuario rellena los capítulos 03–06 y el apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 23. Iteración 16 · CV corregido publicado y capítulo 06 completado (28/11/2026)

El usuario entregó `cv-JhonatanAlbarracin.pdf` (diseño Canva) como **CV definitivo corregido**: ya no contiene la entrada ficticia de TechSolutions. Sobre la duda de los datos personales se comprobó el PDF original de la ficha: la frase «No publiques datos personales innecesarios» está en el **PASO 5 · Incorpora tus datos de contacto** y se aplica solo al apartado de contacto. Por decisión del usuario no se crea una versión pública alternativa del CV.

| Cambio | Detalle |
| --- | --- |
| CV corregido | Se sustituyó `docs/CV_Jhonatan_Albarracin.pdf` por el PDF entregado, conservando el nombre para no romper enlaces. `docs/CV_Jhonatan_Albarracin_CORREGIDO.md` sigue siendo la versión en texto. |
| Capítulo 06 | Rellenado con email profesional, GitHub, LinkedIn y enlace al CV. **Sin teléfono en la web**, según el paso 5 de la ficha; el teléfono sigue en el PDF para el proceso de selección. |
| Apéndice A3 | Los seis huecos de «Documentos» se sustituyeron por enlaces reales: CV, guía de la ficha, guion, proceso, matriz y presentación (`docs/presentaci%C3%B3n.pdf`). |
| CSS | Regla `.campos a, .documentos a` para que los enlaces rellenos no se lean como huecos en cursiva gris; `styles.css?v=16`. |
| Documentación | Checklists de `04_GUIA_FICHA_PRACTICA.md` y `MATRIZ_EVALUACION.md` actualizados; `README.md` y la tabla de correspondencia dejan de decir que el PDF contiene un dato ficticio. |

### Verificación

- [x] 24 enlaces del `index.html` revisados: 0 anclas rotas y 0 archivos locales ausentes.
- [x] No aparece el teléfono en `index.html`; en `#contacto` solo hay datos profesionales.
- [x] El PDF sustituido es el corregido y conserva su ruta, así que los enlaces antiguos siguen funcionando.
- [x] Quedan 94 huecos entre corchetes, todos en los capítulos 03–05 y el apéndice.
- [ ] El usuario rellena los capítulos 03–05 y el apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 24. Iteración 17 · competencias pulidas y evidencia de las prácticas (28/11/2026)

El usuario editó el capítulo 02 por su cuenta (Navicat, capacidad de aprendizaje, evidencia de prácticas) y pidió repasar esos cambios. Precisó que en PETI hizo **módulos y funcionalidades internas de plataformas**, sin capturas mostrables, y que de las prácticas solo conserva la **carta de recomendación**.

| Cambio | Detalle |
| --- | --- |
| Técnicas | Añadidas `Python`, `.NET / ASP.NET con C#` y `Odoo y XML` desde el CV corregido; Navicat se dejó como herramienta de gestión de BD, no como concepto SQL; `JavaScript (básico)` para igualar el nivel del CV. |
| Personales | `Resolución de problemas y pensamiento analítico` para incluir el término literal del CV sin añadir una competencia nueva. |
| Autodidactas | «Capacidad de aprendizaje y Aprendizaje autónomo» se unificó en una sola frase con ambos términos y sin mayúscula redundante. |
| Evidencia de técnicas | «Código y capturas en el capítulo 03» se cambió por «se detallarán en el capítulo 03», porque ese capítulo aún está vacío; se añadió enlace al GitHub público. Se distingue lo académico de lo interno de empresa. |
| Evidencia de personales | Reformulada con datos reales: PETI (02/2024–08/2024), stack desconocido, módulos internos entregados. La **carta de recomendación** se declara como evidencia verificable y se explica que no hay capturas por ser código interno. |
| Apéndice A4 | Nuevo campo «Carta de recomendación» para que la evidencia citada en el capítulo 02 aparezca también en el apéndice. |

### Verificación

- [x] Ortografía corregida: «académicos», «tenía», «adapté», «situación», «saqué».
- [x] Las 8 técnicas y 4 personales + 3 autodidactas siguen siendo verificables contra `CV_Jhonatan_Albarracin_CORREGIDO.md`.
- [x] No se inventa ninguna captura, repositorio de empresa ni testimonio.
- [ ] El usuario rellena los capítulos 03–05 y el resto del apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 25. Iteración 18 · capítulo 01 alineado con el CV (29/11/2026)

Tras revisar los capítulos acabados, el usuario pidió aplicar la propuesta de presentación y objetivo y aclarar la titulación. Confirmó que empezó el Grado Superior en DAW en 2025 y que **2027 es la fecha prevista de fin**, todavía no cumplida.

| Cambio | Detalle |
| --- | --- |
| Portada | `Técnico Superior en Desarrollo de Aplicaciones Web (en curso)`. Se deliberadamente no añadir `06/2027` aquí para que no se lea como título ya obtenido; las fechas `09/2025 – 06/2027 (fin previsto)` se reservan para `#formacion`. |
| Meta descripción | Añadido `(en curso)` para que el fragmento de búsqueda coincida con la portada. |
| Presentación | Incluye los 6 meses en PETI, la ingeniería terminada, el DAW en curso y el stack real (Python, .NET/ASP.NET, JavaScript, MySQL/PostgreSQL, Odoo) con foco backend/fullstack. |
| Objetivo | Sustituido el texto genérico por un objetivo junior concreto en backend/fullstack y crecimiento hacia una multinacional, coincidente con el perfil del CV. |
| Documentos | Los archivos de estado que decían «5 técnicas» pasan a «8 técnicas» (`README.md`, `04_GUIA_FICHA_PRACTICA.md`, `MATRIZ_EVALUACION.md`). Las menciones históricas de `PROCESO.md` se conservan. |

### Verificación

- [x] Los datos nuevos del capítulo 01 figuran en `CV_Jhonatan_Albarracin_CORREGIDO.md` y en `presentación.pdf`; no se inventa experiencia ni fecha de graduación cumplida.
- [x] `index.html` mantiene 0 teléfonos y los enlaces siguen sin roturas.
- [ ] Revisar el JPG del diploma antes de exponer para comprobar que no muestra datos privados.
- [ ] El usuario rellena los capítulos 03–05 y el resto del apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 26. Iteración 19 · capítulo 03 completado con dos proyectos reales (29/11/2026)

El usuario preguntó qué proyectos podían entrar. Se consultaron las API públicas de GitHub de `jhonatan-albarracin` y `SoloK4tt`, y el contenido de los repositorios candidatos. Eligió la pareja propuesta: **miCita + Formulario de alta de usuario**.

| Proyecto | Fuente verificada | Estado declarado en la web |
| --- | --- | --- |
| miCita | `proyectoDAW`: README, `docs/00-documentoInicio.md`, análisis de 47 KB, estado del arte, notas de privacidad y registro de tutoría. Documento de inicio fechado 12/11/2026, DAW 2.º, curso 2026-27. | En curso: solo documentación; sin capturas ni código de aplicación público todavía. |
| Formulario de alta | `proyectoFormulario`: `index.html` con validaciones en JS, CSS e imagen; Pages activo y demo comprobada cargando. | Terminado, con código y demo pública. |

| Cambio | Detalle |
| --- | --- |
| `#proyectos` | Las dos fichas dejan de ser plantilla. Cada una tiene los seis campos de la ficha más el enlace, con estado explícito (`en curso` / `terminado`) en la etiqueta. |
| Honestidad | En miCita se distingue lo documentado de lo pendiente: Spring Boot y el despliegue figuraban como los ámbitos menos trabajados en el documento original, y en la web se dice que se reforzarán durante el proyecto; la solución se marca «en curso». No se inventa ninguna captura. |
| Demos | El formulario enlaza repo y demo de GitHub Pages (URL comprobada). Se descartaron `triqui-acs`, `Flask-MongoDB-CRUD` y `Prometeo` por ser de 2024, anteriores al ciclo y —en el juego— retirados por el usuario; `Gimnasio` es Java de 1.º y `dwec-exercises` solo contiene un README. |
| CSS | `.captura a` entra en la regla de enlaces rellenos y `styles.css?v=17` para que el enlace de la demo no salga en mayúsculas grises de marcador de posición. |
| Documentos | Checklist de proyectos marcado en `04_GUIA_FICHA_PRACTICA.md` y `MATRIZ_EVALUACION.md`; `README.md` y `GUION_EXPOSICION.md` actualizados con los dos proyectos reales y sin la referencia a «tres repositorios». |

### Verificación

- [x] Las siete URL nuevas (2 repos, 1 demo, enlaces internos) se comprobaron: la demo del formulario carga y los repos existen.
- [x] Los quince campos de las dos fichas contienen datos reales verificados en GitHub; cero huecos en `#proyectos`.
- [x] Los códigos 0612–0615 se acompañan de sus nombres oficiales (BOE) para que un evaluador ajeno al ciclo los entienda.
- [x] Sustituido «sin captura todavía» por una maqueta conceptual debidamente etiquetada (iteración 20).
- [ ] El usuario rellena los capítulos 04–05 y el resto del apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 27. Iteración 20 · maqueta conceptual para miCita (29/11/2026)

El usuario generó con ChatGPT una maqueta de la interfaz de miCita y pidió una revisión visual. El modelo de texto no pudo ver el PNG, así que se cambió temporalmente a un modelo con visión (`nemotron-3.5-super-vl-free`) para inspeccionarlo. La revisión confirmó que el texto en español («miCita», «Mañana», «Tarde», «Disponible», «Reservar», días y horas) está escrito correctamente y que no hay fotos, personas, sombras, degradados, 3D ni esquinas redondeadas. El fondo medido es RGB(248, 248, 243), prácticamente el `#f7f7f4` de la plantilla.

| Cambio | Detalle |
| --- | --- |
| Imagen | `assets/img/micita-mockup.jpg`: original de 1672×941 y 1,2 MB reducido a 1200×675 y 79 KB (JPEG q88, remuestreo bicúbico). |
| Honestidad | La ficha 01 sustituye «sin captura todavía» por la maqueta con `figcaption` «Maqueta conceptual; la aplicación está en desarrollo» y enlace a tamaño completo. No se presenta como captura real. |
| CSS | `.captura img { width: 100%; height: auto; }` y estilo propio para `figcaption`; el ancho de la ficha da unos 300 px de alto en escritorio, frente a los 150 px que hacían ilegible la composición. `styles.css?v=18`. |
| Documentos | `README.md` y `GUION_EXPOSICION.md` actualizados: la maqueta se menciona como conceptual, nunca como evidencia de la aplicación terminada. |

### Verificación

- [x] La imagen optimizada existe y pesa 79 KB; el original se conserva fuera del repositorio.
- [x] `check-links.js`: 30 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [x] El `alt` y el `figcaption` identifican la imagen como maqueta, no como captura.
- [ ] El usuario rellena los capítulos 04–05 y el resto del apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 28. Iteración 21 · captura real del proyecto 02 (29/11/2026)

El usuario aportó una captura del otro proyecto. Se revisó con el modelo con visión: es una página real funcionando, titulada «Crea una Nueva Cuenta», con los campos Nombre, Apellido, (Segundo Apellido), Fecha de nacimiento (`dd/mm/aaaa`), Correo Electrónico, Nueva Contraseña y Repite la Contraseña, el botón «Crear cuenta», el enlace «Volver» y la columna «Bienvenido». El icono nativo del calendario y los bordes de los `<input>` confirman que es una captura de la demo, no un diseño. Todos los campos están vacíos: no hay nombres, correos, teléfonos ni direcciones reales que ocultar.

| Cambio | Detalle |
| --- | --- |
| Imagen | `assets/img/formulario-alta.jpg`: PNG original de 2544×1585 y 323 KB reducido a 1200×748 y 54 KB (JPEG q92, remuestreo bicúbico). |
| Ficha 02 | El enlace suelto se sustituye por la captura con `alt` descriptivo y un `figcaption` que la identifica como «Captura real de la demo terminada» y conserva el enlace a GitHub Pages. |
| CSS | Sin reglas nuevas: se reutilizan `.captura img` y `.captura figcaption` de la iteración 20. `styles.css?v=19` para forzar la recarga. |
| Documentos | `README.md` y `GUION_EXPOSICION.md` distinguen la maqueta conceptual de miCita de la captura real del formulario. |

### Verificación

- [x] La captura existe, pesa 54 KB y no muestra datos personales.
- [x] `check-links.js`: 30 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [x] El `alt` describe el formulario y el `figcaption` no lo presenta como evidencia de miCita.
- [ ] El usuario rellena los capítulos 04–05 y el resto del apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 29. Iteración 22 · capítulo 04 completado (29/11/2026)

El usuario aportó los datos de sus estudios y un certificado en PDF. Ante la duda entre 08/2018 y 06/2018 para el inicio de la ingeniería, confirmó que se mantiene **06/2018**, la fecha del CV corregido. El repositorio `SoutaGeuberth/E-Fly` se comprobó por API: existe, es público, está escrito en Python/HTML/CSS (proyecto Django con `manage.py` y la app `todo`), tiene `has_pages: false` y no tiene home page, así que encaja con «solo está el código, sin demo».

| Campo | Contenido escrito |
| --- | --- |
| Estudios 01 | Grado Superior en Desarrollo de Aplicaciones Web, CIFP La Laboral (Gijón), 09/2025 – 06/2027 (fin previsto, en curso). Proyecto relevante: miCita, con enlace a la documentación ya publicada. |
| Estudios 02 | Ingeniería de Sistemas y Computación, Universidad Tecnológica de Pereira, 06/2018 – 12/2024. Detalle: promedio 4,0/5,0 y Diploma de Estudiante Distinguido (la mención ya figuraba en el CV, no se inventa otra). Proyecto relevante: E-Fly, con enlace al código y aviso explícito de que no hay demo pública. |
| Cursos complementarios | Módulo presencial de Habilidades para la Vida, «APRENDER ES MI MAYOR PODER», de Prosperidad Social / Jóvenes en Acción; 8 semanas y 24 horas, finalizado el 04/11/2022. Se enumeran las competencias del certificado. |
| Certificaciones | Se nombra el certificado y se enlaza la copia en `docs/Certificado_Habilidades_Para_La_Vida.pdf`. El usuario fue avisado de que el PDF original contiene su número de documento y confirmó expresamente que quería publicarlo completo. El modelo con visión no pudo leer el PDF por su codificación de glifos; se renderizó con la API `Windows.Data.Pdf` y se transcribió la imagen resultante. |
| Idiomas | Español nativo e inglés B2, coherente con la portada y el CV. Queda pendiente el nombre del centro emisor si el usuario quiere añadirlo. |

### Verificación

- [x] Las dos fichas de estudios y los tres campos extra ya no tienen huecos; los huecos totales bajan de 70 a 67.
- [x] `check-links.js`: 32 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [x] El usuario autorizó publicar el certificado original completo con su número de documento; queda registrado en esta iteración.
- [ ] El usuario rellena el capítulo 05 y el resto del apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 30. Iteración 23 · miniatura del certificado como enlace (29/11/2026)

El usuario pidió que «el link sea la propia imagen» en vez de un texto suelto. Se renderizó el PDF con `Windows.Data.Pdf` (2000×1418) y se generó `assets/img/certificado-preview.jpg` a 360×255 y 11 KB. En el campo «Certificaciones» de `#formacion`, la miniatura es ahora el `<a>` que abre el PDF; el `alt` lo describe y el `aria-label` indica que se abre el documento.

| Cambio | Detalle |
| --- | --- |
| HTML | El enlace de texto «Ver certificado (PDF) ↗» se sustituye por `<a class="cert-preview">` con la imagen dentro, apuntando al mismo PDF. |
| CSS | `.cert-preview` limita el ancho a 240 px, añade borde y resalta en hover; `styles.css?v=20`. |
| Imagen | La miniatura muestra el certificado original, incluido el número de documento, según la autorización del usuario registrada en la iteración 22. |

### Verificación

- [x] `check-links.js`: 33 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [x] La miniatura pesa 11 KB y sus dimensiones declaradas coinciden con el archivo.
- [ ] El usuario rellena el capítulo 05 y el resto del apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 31. Iteración 24 · sin duplicar el curso en «Certificaciones» (29/11/2026)

El usuario señaló que, si «Cursos complementarios» y «Certificaciones» son cosas distintas, no debía repetirse en ambas la descripción del curso. Se elimina la frase «Certificado de participación en ese módulo, emitido por Prosperidad Social y Jóvenes en Acción el 04/11/2022» del campo «Certificaciones»: ahora ese campo contiene solo la miniatura enlazada al PDF. El texto del curso vive únicamente en «Cursos complementarios»; en «Certificaciones» solo queda el `alt` necesario para que la imagen sea accesible.

### Verificación

- [x] `check-links.js`: 33 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario rellena el capítulo 05 y el resto del apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 32. Iteración 25 · una sola entrada para el curso y su certificado (29/11/2026)

El usuario precisó su duda: no era solo que el texto estuviera repetido, sino por qué la misma actividad valía como «curso complementario» **y** como «certificación». Se le aclaró que un curso puede existir sin certificación y una certificación puede no ser un curso, pero en este caso el módulo sí tiene certificado: la solución limpia es contarlo una vez y usar el certificado como prueba. La miniatura enlazada al PDF se movió al final del campo «Cursos complementarios» y se eliminó por completo la fila «Certificaciones». Cuando el usuario aporte el centro del inglés B2, ese título podrá ocupar una entrada de certificación realmente distinta.

### Verificación

- [x] `check-links.js`: 33 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario rellena el capítulo 05 y el resto del apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 33. Iteración 26 · certificación de inglés B2 (29/11/2026)

El usuario aportó `Adobe Scan 29 nov 2026.pdf`. Se renderizó con `Windows.Data.Pdf` (2500×3504) y se transcribió con visión: *Certificate of Academic Knowledge in English*, nivel «B2 initial for young learners», emitido por el Centro Colombo Americano (Pereira–Cartago) el 18/10/2017 a nombre de Jhonatan Stiven Albarracín Agudelo. El PDF incluye el número de documento 1.004.678.998; se publica completo por la misma autorización que el usuario dio al certificado anterior, y queda registrado aquí. Se creó `assets/img/ingles-b2-preview.jpg` (360×505, 40 KB) y se reintrodujo el campo «Certificaciones» con **este título**, distinto del curso de habilidades, más la miniatura como enlace al PDF. «Idiomas» sigue indicando solo español nativo e inglés B2.

| Archivo | Contenido |
| --- | --- |
| `docs/Certificado_Ingles_B2.pdf` | Original, 209 KB. Contiene el número de documento. |
| `assets/img/ingles-b2-preview.jpg` | Miniatura que abre el PDF; `alt` y `aria-label` descriptivos. |
| `index.html` | Campo «Certificaciones» con centro, nivel y fecha; se reutiliza `.cert-preview`. |

### Verificación

- [x] `check-links.js`: sin enlaces rotos y sin teléfonos en `index.html`.
- [x] El certificado del curso sigue únicamente en «Cursos complementarios».
- [ ] El usuario rellena el capítulo 05 y el resto del apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 34. Iteración 27 · el título de inglés vive en «Idiomas» (29/11/2026)

El usuario señaló que para el nivel de inglés ya existe la sección «Idiomas», así que volver a crear una fila «Certificaciones» repetía el dato. Se elimina esa fila y se integran el centro, el nombre del título, la fecha y la miniatura enlazada al final de «Idiomas». El capítulo 04 queda con tres campos: «Cursos complementarios» (curso + su certificado), «Idiomas» (nivel + título que lo acredita) y las dos fichas de estudios. No hay campo «Certificaciones» porque no queda ninguna certificación distinta que listar.

### Verificación

- [x] `check-links.js`: 34 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [x] `index.html` ya no contiene el texto «Certificaciones».
- [ ] El usuario rellena el capítulo 05 y el resto del apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 35. Iteración 28 · capítulo 05 completado (29/11/2026)

El usuario aportó `Documento de Jhonatan S..pdf`: una carta de PETI Soluciones Productivas SAS que certifica prácticas profesionales en el área de Desarrollo de Software del 26/02/2024 al 25/08/2024, firmada por Paulo Cesar Velazquez Velasquez (representante legal). Se renderizó con `Windows.Data.Pdf` y se transcribió con visión. El documento no indica cargo ni funciones; el puesto de «Desarrollador de software junior» sale del CV corregido y de LinkedIn, y las tareas del CV. Se escribe esa distinción en el propio campo «Resultado» para no atribuir al certificado datos que no contiene. Se elimina la tarjeta «Experiencia 02 (opcional)» porque no hay una segunda experiencia verificada.

El PDF contiene la cédula del usuario, la dirección y dos teléfonos de la empresa, su correo y su NIT, además de una firma manuscrita. El usuario fue avisado y eligió publicarlo completo; véase la iteración 29.

| Campo | Contenido escrito |
| --- | --- |
| Puesto | Desarrollador de software junior · prácticas profesionales |
| Empresa o proyecto | PETI Soluciones Productivas SAS · Pereira, Colombia |
| Fechas | 26/02/2024 – 25/08/2024 (fechas exactas del certificado; el CV decía 02/2024 – 08/2024) |
| Funciones | Python, .NET y JavaScript; MySQL/PostgreSQL; migraciones; Odoo con XML; ASP.NET en C#; Git/GitHub (del CV). |
| Resultado | Aplicación real de bases de datos, control de versiones y Odoo; conexión con el interés backend/fullstack del capítulo 01 y aclaración de la fuente de cada dato. |

### Verificación

- [x] `check-links.js`: 34 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [x] Los huecos del POPE bajan de 67 a 59; el capítulo 05 ya no tiene corchetes.
- [x] Decisión sobre el certificado de PETI: publicarlo completo (iteración 29).
- [ ] El usuario rellena el resto del apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 36. Iteración 29 · certificado de PETI publicado (29/11/2026)

Se preguntó al usuario si quería publicar la carta de PETI. Se le avisó de que contiene su cédula, la dirección de la empresa, dos teléfonos, el correo `gerencia@peti.com.co`, el NIT 901.076.860-2 y una firma manuscrita; eligió **publicarla completa**. Se copió a `docs/Certificado_PETI_Practicas.pdf` (99 KB) y se generó `assets/img/peti-practicas-preview.jpg` (360×466, 19 KB) desde el render de 2500×3235. La miniatura es el enlace al PDF dentro del campo «Resultado» de `#experiencia`, con `alt` y `aria-label` descriptivos y reutilizando `.cert-preview`.

### Verificación

- [x] `check-links.js`: sin enlaces rotos y sin teléfonos en `index.html` (el `check-links.js` solo detecta el patrón del teléfono del usuario en la web; los teléfonos de la empresa están dentro del PDF).
- [x] `README.md` documenta el PDF y la miniatura, con aviso de los datos que contiene.
- [ ] El usuario rellena el resto del apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 37. Iteración 30 · patrón claro/oscuro en los capítulos 03–06 (29/11/2026)

El usuario pidió que se quitara «Si no la tienes, usa proyectos académicos.» de la descripción del capítulo 05 y que se continuara la alternancia negro/blanco de los capítulos 00–02: pidió arreglar el 03 y pasar el 04 a negro. Se aplica el patrón completo —03 claro, 04 oscuro, 05 claro, 06 oscuro— con dos clases nuevas en `.capitulo-cuerpo`: `.cuerpo-claro` y `.cuerpo-oscuro`. La regla oscura cubre fichas, cuadros, capturas, `dt`, `linea`, enlaces, reglas y miniaturas; la barra roja y los `eyebrow` rojos se conservan. Se añaden excepciones de impresión para que todo salga en blanco y negro. Hoja de estilos a `v=21`.

### Verificación

- [x] La frase «Si no la tienes, usa proyectos académicos.» ya no aparece en `index.html`.
- [x] `README.md` describe la alternancia 00–06.
- [x] Revisión visual final en el navegador: fondos blanco/negro/blanco/negro en 03–06, texto legible y barras rojas visibles.
- [ ] El usuario rellena el resto del apéndice.
- [ ] El usuario hace los commits / `push`.

---

## 38. Iteración 31 · apéndice A1: DAFO + CAME (29/11/2026)

El usuario pidió quitar «Solo datos profesionales. Evita información personal innecesaria.» de la descripción de `#contacto` (la sustituye por «Email, GitHub, LinkedIn y CV.») y empezar el apéndice A por **A1**. Se rellenan los cuatro cuadrantes DAFO y los cuatro bloques CAME con **seis elementos explicados cada uno**, como exige el nivel máximo de la rúbrica (0,5 puntos). Todo se apoya en datos ya verificados en el sitio y en el CV: ingeniería + DAW, prácticas en PETI, dos proyectos públicos, promedio 4,0/5,0, inglés B2, certificados, repositorios de prácticas, maqueta etiquetada, fechas 06/2018 y riesgo de los PDF con documento. No se introduce ninguna empresa, herramienta ni logro nuevo.

| Bloque | Criterio usado |
| --- | --- |
| Fortalezas | Formación combinada, experiencia real, proyectos verificables, logro académico, idiomas y portafolio con enlaces revisados. |
| Debilidades | DAW en curso, miCita sin implementar, JavaScript básico, una sola experiencia, título de ingeniería aún sin validar y prácticas sin explicar. |
| Oportunidades | GitHub Pages, repositorios públicos, documentación de miCita, objetivo profesional, certificados enlazados y prácticas convertibles en fichas. |
| Amenazas | Competencia junior, fechas desincronizadas, título aún no terminado, maqueta confundible, PDF con datos y autoría de E-Fly. |
| CAME | Seis acciones por bloque derivadas de los cuadrantes anteriores. |

### Verificación

- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [x] Los huecos del POPE bajan de 59 a 11; quedan A2, A3 y A4.
- [x] `MATRIZ_EVALUACION.md` actualizada: DAFO/CAME marcado como ✔.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 39. Iteración 32 · debilidad sobre la validación del título (29/11/2026)

El usuario pidió sustituir en «Debilidades» la frase «E-Fly no tiene demo pública, solo código en otra cuenta: no sirve como muestra completa y propia» por una referencia a la validación pendiente del título de ingeniería. La primera redacción decía «Todavía no he validado el título de ingeniería: es un trámite que tengo pendiente y en el que aún no me he puesto»; el usuario pidió disimularla. Se probó «La validación formal del título de ingeniería está aún pendiente: todavía no puedo presentarlo como credencial cerrada», que no le convenció, y se eligió finalmente «El título de ingeniería requiere validación formal; todavía no está completada». Es la opción más neutral: afirma el hecho sin exponer que el trámite no se ha iniciado. E-Fly sigue mencionado en «Proyecto relevante» de Estudios 02, en «Amenazas» y en una acción de «Adaptar»: el usuario no pidió cambiar esas referencias y siguen siendo correctas porque describen la autoría del repositorio, no la falta de demo.

### Verificación

- [x] La frase anterior ya no aparece en `index.html`; la nueva, más discreta, está en el quinto elemento de «Debilidades».
- [ ] El usuario decide si quiere añadir una acción CAME sobre iniciar la validación del título.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 40. Iteración 33 · dos oportunidades reescritas (30/11/2026)

El usuario pidió pulir el segundo elemento de «Oportunidades»: en vez de nombrar solo `proyectoDAW` y `proyectoFormulario`, prefiere hablar de los «distintos proyectos públicos subidos a GitHub». Además preguntó qué significaba «Diploma, inglés B2 y certificados ya están enlazados: no hace falta pedirlos por correo para acreditarlos» y si se refería a los capítulos 05 y 06. Se aclaró que las pruebas clicables están en el 01 (diploma), el 04 (B2 y certificado de Habilidades), el 05 (certificado de PETI) y el CV en el 06, y que la frase quería decir que se pueden consultar sin solicitar copias por email. Se reescribe como «Diploma, títulos y certificados se consultan directamente en el portafolio (capítulos 01, 04 y 05), sin pedir copias por correo» para evitar la confusión.

### Verificación

- [x] `check-links.js`: sin enlaces rotos y sin teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 41. Iteración 34 · el DAFO habla de la persona, no del sitio (30/11/2026)

El usuario preguntó si el DAFO era sobre el POPE o sobre él y por qué las referencias a los capítulos 05 y 06 resultaban confusas. Se le aclaró que el análisis evalúa su empleabilidad: el portafolio es el escaparate donde se demuestra, no el objeto analizado; el propio guion de exposición ya habla de «la combinación de ingeniería y DAW» y de «proyectos aún sin cerrar», es decir, de la persona. Las seis oportunidades se reescriben para que el sujeto sea él: «me da una vía», «tengo en GitHub», «me permite», «contar con… me permite», «amplían el material que puedo mostrar». Desaparece la enumeración de capítulos y la descripción de enlaces del sitio.

### Verificación

- [x] Las seis líneas de «Oportunidades» empiezan o se centran en el usuario, no en el funcionamiento de la web.
- [x] `check-links.js`: sin enlaces rotos y sin teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 42. Iteración 35 · el DAFO es sobre lo mío expuesto aquí (30/11/2026)

El usuario matizó la iteración 34: no se trata de él en abstracto ni del sitio como objeto, sino de **su perfil tal como queda expuesto en el POPE**. Se reescriben las seis oportunidades para que cada una parta de una evidencia concreta que aparece en la web y vuelva a él como sujeto: «Publicar aquí esta evidencia me permite…», «Los proyectos que muestro aquí… me permiten…», «La documentación de miCita que dejo aquí…», «El objetivo de multinacional que aparece en mi perfil…», «El diploma, el inglés B2 y los certificados expuestos aquí…» y «Las prácticas… que tengo en repositorios amplían lo que puedo mostrar…». Desaparecen las referencias a capítulos y la descripción de funciones del sitio; se conserva el «aquí / expuesto aquí / mi perfil» para dejar claro que el análisis se apoya en lo que el portafolio muestra.

### Verificación

- [x] Las seis oportunidades siguen siendo seis, tienen «yo / aquí / mi perfil» como eje y no enumeran capítulos.
- [x] `check-links.js`: sin enlaces rotos y sin teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 43. Iteración 36 · amenaza de fechas sin el detalle interno (30/11/2026)

El usuario cuestionó la amenaza «Desincronizar fechas entre CV y web (como pasó con 06/2018 y 08/2018) resta credibilidad». Se le explicó que el riesgo es real —si el CV y el portafolio muestran fechas distintas, quien lee duda de lo expuesto— pero que el paréntesis con `06/2018` y `08/2018` era un detalle de nuestro proceso de corrección y no debía publicarse. Se reescribe como «Si el CV y este portafolio muestran fechas distintas, se debilita la credibilidad de lo que expongo aquí», manteniendo el foco en su perfil expuesto sin revelar el historial de edición.

### Verificación

- [x] `08/2018` ya no aparece en `index.html`; la fecha vigente sigue siendo `06/2018` en el CV y en la web.
- [x] `check-links.js`: sin enlaces rotos y sin teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 44. Iteración 37 · matizar la amenaza sobre el número de documento (30/11/2026)

El usuario preguntó si había algún problema con mostrar su cédula de Colombia en los PDF y cómo se sabe entonces que es él. Se le explicó que no es un error ni una prohibición: el número es un dato personal que refuerza la identificación, pero al publicarse queda expuesto a quien descargue el archivo. La identidad del certificado se apoya sobre todo en el nombre, el emisor, la fecha y la firma; el número de documento es un identificador adicional que él ya autorizó publicar. **No se cambia la decisión de publicar los tres PDF completos.** Se reescribe la amenaza como «Mostrar mi número de documento en los certificados ayuda a identificarme, pero deja un dato personal expuesto a quien descarga el PDF», eliminando el tono de advertencia «conviene revisarlos antes de compartirlos».

### Verificación

- [x] La amenaza sigue siendo una de las seis y ya no aconseja ocultar ni revisar los PDF.
- [x] `check-links.js`: sin enlaces rotos y sin teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 45. Iteración 38 · PDF redactados por el usuario, publicados tal cual (30/11/2026)

El usuario preparó manualmente `Certificado_Habilidades_Para_La_Vida_redacted.pdf`, `Certificado_Ingles_B2_redacted.pdf` y `Certificado_PETI_Practicas_redacted.pdf`. Se renderizó cada uno y se revisó con visión: en los tres la cédula `1.004.678.998` está cubierta y el contenido esencial sigue legible. Se le informó de lo que quedaba expuesto —números de libro/folio/certificado en el inglés; NIT, dirección, teléfonos, correo, firma y nombre del representante en PETI— y eligió **publicar tal cual**, sin que yo añada más tapones.

Se quitaron del repositorio los tres PDF originales (las copias completas siguen en `C:\Users\jhonatan\Documents\certificados_originales_POPE`) para que no se sirvan desde GitHub Pages. Los enlaces de `index.html` pasan a los archivos `_redacted.pdf`, los `aria-label` dicen «versión pública» y las miniaturas se regeneraron desde los renders de esos mismos PDF. La amenaza del DAFO se ajusta: la cédula ya no aparece y el original queda disponible en privado. `README.md` documenta qué sigue visible en cada archivo.

### Verificación

- [x] Tres PDF `_redacted.pdf` enlazados; los originales ya no están en `docs/`.
- [x] Miniaturas regeneradas desde las versiones publicadas.
- [x] Búsqueda de bytes: los PDF publicados no contienen `1004678998`, `gerencia@peti.com.co`, teléfonos, NIT ni `Paulo Cesar`.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 46. Iteración 39 · diploma público redactado por el usuario (30/11/2026)

El usuario añadió `docs/diploma_estudiante_distinguido_redacted.pdf` y dos copias del diploma original con nombres automáticos (`1735267313005.pdf` y `1735267313005 (1).pdf`). La revisión visual confirmó que la versión redactada tapa solo el número `1004678998` y deja legibles el nombre, «Estudiante Distinguido», el promedio 4,0, la Universidad Tecnológica de Pereira y la fecha 17/12/2024; las firmas visibles son de las autoridades, no del estudiante. Los dos archivos `1735267313005*` son el original sin tapar, con la cédula expuesta.

Se respaldaron esos dos originales en `C:\Users\jhonatan\Documents\certificados_originales_POPE` con nombres descriptivos y se quitaron de `docs/` para que no se sirvan desde GitHub Pages. Se regeneró `assets/img/diplomaDistinguido.jpg` (802×567) desde el PDF redactado, porque la imagen anterior mostraba el documento. El capítulo 01 muestra esa vista previa y abre el PDF redactado; se ajustaron `alt` y `aria-label`. `README.md` documenta el cambio y la ubicación de los originales.

### Verificación

- [x] El diploma redactado se ve legible y sin cédula; el JPG anterior sí la mostraba.
- [x] Los dos PDF originales del diploma ya no están en el repositorio, pero sí en la carpeta de respaldo.
- [x] Búsqueda de bytes: el diploma publicado no contiene `1004678998`.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 47. Iteración 40 · amenaza coherente con el aviso al compartir originales (30/11/2026)

El usuario señaló que la quinta amenaza («La cédula ya no aparece en los certificados publicados; si alguien necesita el original, lo tengo guardado fuera de la web para entregarlo en privado») no encajaba con la acción de Adaptar «Mantener los PDF con datos sensibles solo donde están autorizados y avisar al compartirlos»: hablaba de entregar el original en privado sin mencionar el aviso. Se reescribe como «Compartir un original con datos sensibles sin avisar de su contenido puede exponer la cédula que ya no aparece en la web», para que la amenaza y la acción digan lo mismo. No cambian los PDF ni sus enlaces.

### Verificación

- [x] La amenaza sigue siendo una de las seis y ya no contradice la acción de Adaptar.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 48. Iteración 41 · otra redacción para la amenaza de los originales (30/11/2026)

El usuario pidió cambiar de nuevo la quinta amenaza y buscar otra formulación. Se sustituye por «Si se comparte el PDF original en vez de la versión pública, se divulgan datos personales que ya no están en el portafolio». Así el riesgo se plantea como el envío del archivo equivocado, sin repetir la acción de Adaptar ni nombrar la cédula. Los PDF y los enlaces siguen intactos.

### Verificación

- [x] La amenaza sigue siendo una de las seis y no repite literalmente la acción de Adaptar.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 49. Iteración 42 · amenaza de otra índole para el quinto lugar (30/11/2026)

El usuario volvió a pedir otra opción. Como el cuidado de los PDF con datos sensibles ya está recogido en la acción de Adaptar, se libera ese quinto lugar y se ocupa con un riesgo distinto del perfil, basado en el CV: «Un nivel básico de JavaScript puede notarse en pruebas técnicas, aunque el resto del stack esté más consolidado». No se inventa nada: el propio CV marca JavaScript como básico y la acción de Corregir ya prevé practicarlo. No cambian los PDF ni los enlaces.

### Verificación

- [x] La amenaza es distinta de las otras cinco y no duplica la acción de Adaptar.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 50. Iteración 43 · otra acción de Corregir (30/11/2026)

El usuario pidió cambiar «Convertir las prácticas de Flask/MongoDB y Node.js/Socket.IO en fichas explicadas». Se sustituye por «Tramitar la validación formal del título de ingeniería y reflejar en CV y web solo el estado ya acreditado», que responde a la debilidad «El título de ingeniería requiere validación formal; todavía no está completada» y no duplica las otras cinco acciones de Corregir. No cambian los PDF ni los enlaces.

### Verificación

- [x] Las seis acciones de Corregir siguen siendo distintas entre sí.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 51. Iteración 44 · precisar de quién son los datos sensibles (30/11/2026)

El usuario aclaró que el dato sensible es su documento, no el de la empresa. Se cambia la cuarta acción de Adaptar, que decía «Mantener los PDF con datos sensibles solo donde están autorizados y avisar al compartirlos», por «Conservar los originales con mi cédula solo en la carpeta autorizada y avisar antes de compartirlos». Así se nombra el dato concreto y se evita tratar como sensibles los datos de contacto del emisor que aparecen en las versiones públicas. No cambian los PDF ni los enlaces.

### Verificación

- [x] La acción ya no dice «datos sensibles» de forma ambigua.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 52. Iteración 45 · otra acción de Adaptar (30/11/2026)

El usuario pidió cambiar «Responder según pregunten código o resultado, como prevé el guion de exposición». Se sustituye por «Aclarar que la multinacional es una meta y no un puesto ya conseguido cuando pregunten por el objetivo», que recoge lo que el guion ya indica para el turno de preguntas y no duplica las otras cinco acciones de Adaptar. No cambian los PDF ni los enlaces.

### Verificación

- [x] Las seis acciones de Adaptar siguen siendo distintas entre sí.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 53. Iteración 46 · otra acción de Adaptar sin hablar de documentos (30/11/2026)

El usuario pidió cambiar «Conservar los originales con mi cédula solo en la carpeta autorizada y avisar antes de compartirlos». Se sustituye por «Redactar el resumen en inglés cuando la oferta lo pida, apoyándome en el B2 que acredito en el portafolio», que usa una evidencia real del perfil y no duplica las otras cinco acciones de Adaptar. Desaparece del CAME toda referencia a los originales; la decisión sobre los PDF sigue documentada en `README.md` y `PROCESO.md`. No cambian los PDF ni los enlaces.

### Verificación

- [x] Las seis acciones de Adaptar siguen siendo distintas entre sí.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 54. Iteración 47 · quitar la aclaración redundante del objetivo (30/11/2026)

El usuario señaló que la web ya presenta la multinacional como «objetivo», así que la acción «Aclarar que la multinacional es una meta y no un puesto ya conseguido cuando pregunten por el objetivo» era redundante. Se sustituye por «Separar la ingeniería terminada del DAW en curso al hablar de formación, sin presentar ambos como títulos cerrados», basada en las fechas reales del perfil (ingeniería hasta 12/2024; DAW en curso hasta 06/2027) y distinta de las otras cinco acciones de Adaptar. No cambian los PDF ni los enlaces.

### Verificación

- [x] Las seis acciones de Adaptar siguen siendo distintas entre sí.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 55. Iteración 48 · otra acción de Adaptar (30/11/2026)

El usuario pidió cambiar también «Separar la ingeniería terminada del DAW en curso al hablar de formación, sin presentar ambos como títulos cerrados». Se sustituye por «Explicar el promedio 4,0 y el diploma de Estudiante Distinguido como logro académico, no como experiencia profesional», que usa una evidencia real del capítulo 01 y no duplica las otras cinco acciones de Adaptar. No cambian los PDF ni los enlaces.

### Verificación

- [x] Las seis acciones de Adaptar siguen siendo distintas entre sí.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 56. Iteración 49 · otra acción de Adaptar (30/11/2026)

El usuario pidió cambiar de nuevo la sexta acción de Adaptar. Se sustituye por «Destacar backend o frontend según lo que pida la oferta, usando solo tecnologías que aparecen en mi CV y portafolio», para adaptar el énfasis del resumen sin inventar experiencia ni repetir la revisión de fechas. No cambian los PDF ni los enlaces.

### Verificación

- [x] Las seis acciones de Adaptar siguen siendo distintas entre sí.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 57. Iteración 50 · quitar el guion de Mantener (30/11/2026)

Tras aclarar que el guion de exposición no es una entrega exigida, el usuario pidió quitarlo de la sexta acción de Mantener. «Mantener coherentes CV, web y guion de exposición» pasa a ser «Mantener coherentes CV y web». El guion sigue existiendo como documento de apoyo en `docs/`, pero ya no aparece en la matriz CAME. No cambian los PDF ni los enlaces.

### Verificación

- [x] Ninguna de las seis acciones de Mantener menciona el guion.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 58. Iteración 51 · quitar de Explotar una acción ya cumplida (30/11/2026)

El usuario señaló que «Enlazar la documentación de miCita para mostrar análisis y diseño» ya está hecho en la ficha del proyecto. Se sustituye por «Destacar el promedio 4,0 y el diploma de Estudiante Distinguido en candidaturas que valoren el rendimiento académico», que usa evidencia real del capítulo 01 y no duplica las otras cinco acciones de Explotar. No cambian los PDF ni los enlaces.

### Verificación

- [x] Las seis acciones de Explotar siguen siendo distintas entre sí.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 59. Iteración 52 · tres acciones nuevas en Explotar (30/11/2026)

El usuario pidió cambiar otras tres acciones de Explotar. Se sustituyen por:

| Anterior | Nueva |
| --- | --- |
| Destacar el promedio 4,0 y el diploma de Estudiante Distinguido en candidaturas que valoren el rendimiento académico. | Usar la carta de recomendación de PETI para acreditar adaptabilidad y trabajo en equipo en entrevistas. |
| Presentar el formulario con demo como la muestra terminada. | Emplear la matriz de evaluación para justificar cada criterio del portafolio en la defensa oral. |
| Publicar nuevas fichas a partir de las prácticas con Flask y Node.js. | Mostrar el historial de iteraciones del portafolio como prueba de trabajo continuo y documentado. |

Las tres se apoyan en evidencia ya enlazada en el portafolio (carta en `#referencias`, matriz y `PROCESO.md` en `#documentos`) y no duplican las otras acciones de Explotar. No cambian los PDF ni los enlaces.

### Verificación

- [x] Las seis acciones de Explotar siguen siendo distintas entre sí.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 60. Iteración 53 · dos acciones nuevas en Explotar (30/11/2026)

El usuario pidió cambiar «Emplear la matriz de evaluación para justificar cada criterio del portafolio en la defensa oral» y «Mostrar el historial de iteraciones del portafolio como prueba de trabajo continuo y documentado». Se sustituyen por «Usar el análisis del estado del arte de miCita para argumentar decisiones técnicas en entrevistas» y «Aportar el certificado de Habilidades para la Vida como evidencia de competencias transversales en procesos de selección». Ambas usan evidencia real ya presente en el portafolio y no duplican las otras cuatro acciones de Explotar. No cambian los PDF ni los enlaces.

### Verificación

- [x] Las seis acciones de Explotar siguen siendo distintas entre sí.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 61. Iteración 54 · A2 separado en marca y plan, y rellenado (30/11/2026)

El usuario pidió separar el lema y los pilares del plan de 90 días, porque los siete campos estaban en un solo bloque y no se distinguían dos partes. A2 queda con dos subtítulos: «Lema y pilares» (lema + tres pilares) y «Plan a 90 días» (tres bloques). Se rellenan los siete campos con datos reales: lema ya usado en el guion; pilares de criterio, evidencia y constancia; y un plan con una tarea por bloque —JavaScript, cierre del primer módulo de miCita y validación del título—. Se elimina la entrevista simulada en inglés que se había colado en el borrador y no correspondía a la acción del CAME. `MATRIZ_EVALUACION.md` marca A2 como completo.

### Verificación

- [x] A2 tiene dos bloques separados y siete campos sin corchetes.
- [x] El plan de 90 días tiene una tarea por bloque y las tres salen del CAME.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 62. Iteración 55 · redacción del título y revisión de esta bitácora (01/12/2026)

El usuario señaló que «anotar en CV y web solo el estado ya acreditado» no se entendía. Se sustituye en A2 y en la acción de Corregir del CAME por «Iniciar el trámite de validación del título de ingeniería», que dice lo mismo sin la parte confusa.

En la misma revisión se corrige esta bitácora: la ruta del repositorio, el comando de prueba local, la afirmación sobre el CV publicado, el estado del `push` y la lista de pendientes. La lista anterior saltaba el número 3 e incluía tareas ya hechas (diploma) o resueltas (teléfono en la web), y daba A3 por pendiente cuando ya tiene sus seis enlaces.

### Verificación

- [x] El texto del título es idéntico en A2 y en el CAME.
- [x] La lista de pendientes no repite tareas hechas ni salta números.
- [x] Secciones 0–62 e iteraciones 2–55 sin saltos.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 63. Iteración 56 · A1 con DAFO en blanco y CAME en negro (01/12/2026)

El usuario pidió arreglar el CSS del apéndice: el DAFO debía quedar sobre fondo blanco y el CAME sobre fondo negro. Hasta ahora A1 era una sección con el fondo de la página y todas sus líneas en gris cursiva, como si siguieran vacías.

| Cambio | Detalle |
| --- | --- |
| DAFO | Los cuatro cuadrantes se envuelven en `.cuerpo-claro`: fondo blanco, borde negro y barra roja superior, igual que los capítulos claros. |
| CAME | La matriz se envuelve en `.cuerpo-oscuro`: fondo `#111318`, texto blanco y barra roja superior. Los dos bloques quedan separados por 32 px. |
| Texto relleno | Dentro del DAFO, `.linea` deja de ser gris cursiva: pasa a color de tinta y estilo normal, con regla gris suave. Así se lee como dato y no como hueco. El CAME ya lo hacía por la regla general del panel oscuro. |
| Cabecera del CAME | El subtítulo «Matriz CAME» pierde la regla superior porque ya abre el panel. |
| Caché | La hoja pasa a `?v=22`. |

La regla nueva está limitada a `#analisis`, de modo que los capítulos 03 y 05 conservan su estilo de líneas. El comportamiento en móvil y en impresión no cambia: los paneles ya tenían sus reglas responsive y `@media print`, y la comprobación no detecta desbordamiento horizontal.

### Verificación

- [x] DAFO con fondo blanco y CAME con fondo `#111318`, separados 32 px.
- [x] Cuatro cuadrantes en cada bloque y 24 líneas de DAFO legibles en tinta, sin cursiva.
- [x] Sin desbordamiento horizontal en la vista de escritorio.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 64. Iteración 57 · legibilidad del texto largo (01/12/2026)

El usuario dudó de que la tipografía fuese cómoda con la cantidad de texto que hay. La medición confirmó el problema, sobre todo en el CAME: a cuatro columnas, cada tarjeta quedaba en 183 px, el texto en 139 px y una frase de 79 caracteres ocupaba **siete líneas**. Además, las listas estaban a 15,2 px y las descripciones a 14,7 px, por debajo de los 17 px del cuerpo.

| Ajuste | Antes | Ahora |
| --- | --- | --- |
| Bloques CAME | 4 columnas (~139 px de texto) | **2×2** (~321 px de texto); la misma frase pasa de 7 a 3 líneas |
| Listas y fichas | 15,2 px, interlineado 1,5 | **16 px**, interlineado 1,55, sin `letter-spacing` negativo |
| Descripciones | 14,7 px, 30 caracteres | **15,2 px**, 34 caracteres, interlineado 1,55 |
| Separación entre elementos | 10 px | 12 px |
| Saltos de línea | — | `text-wrap: pretty` en listas y descripciones |

No se cambia la familia tipográfica: sigue la pila Helvetica/Arial del estilo suizo. Tampoco se toca el texto de A2 y A4, que conserva su aspecto de ficha; si se quiere, el siguiente paso sería llevar esos datos rellenos al mismo tratamiento que el DAFO.

### Verificación

- [x] CAME en 2×2: tarjetas de 365 px en escritorio y frases de 3 líneas.
- [x] Listas a 16 px con interlineado de 24,8 px.
- [x] Sin desbordamiento horizontal y con el mismo orden en móvil (una columna).
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 65. Iteración 58 · A2 con los datos en tinta (01/12/2026)

El usuario pidió aplicar en A2 el mismo tratamiento de texto que en el DAFO. Los siete campos de marca personal estaban rellenos, pero seguían en gris cursiva y parecían una plantilla sin completar.

| Ajuste | Detalle |
| --- | --- |
| Texto | `#marca .linea` pasa a color de tinta y estilo normal; se mantiene la regla inferior, ahora en gris suave. |
| Alcance | Solo A2. A4 conserva la cursiva gris en los cuatro huecos que siguen entre corchetes. |
| Caché | La hoja pasa a `?v=24`. |

A2 sigue sobre el fondo de la página, sin panel propio. Si más adelante se quiere que toda la serie de apéndices alterne paneles (A2 claro, A3 oscuro, A4 claro), es un cambio aparte.

### Verificación

- [x] Los siete campos de A2 se leen en tinta y sin cursiva.
- [x] Los cuatro huecos de A4 siguen marcados en gris cursiva.
- [x] Sin desbordamiento horizontal.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 66. Iteración 59 · A2 en blanco y A3 en negro (01/12/2026)

El usuario fijó la alternancia del apéndice: A2 sobre panel blanco y A3 sobre panel negro. Se aplican las clases de panel directamente al `.capitulo-cuerpo`, como ya hacían los capítulos 03–06, en lugar de añadir cajas anidadas.

| Sección | Cambio |
| --- | --- |
| A2 · Marca personal | `.cuerpo-claro`: fondo blanco, borde negro y barra roja superior. El primer subtítulo («Lema y pilares») pierde la regla superior para no duplicar la barra del panel. |
| A3 · Documentos | `.cuerpo-oscuro`: fondo `#111318`, texto y enlaces en blanco y reglas tenues. |
| Caché | La hoja pasa a `?v=25`. |

A4 sigue sobre el fondo de la página porque todavía tiene cuatro huecos. Cuando se complete, le correspondería el panel blanco para cerrar la alternancia A2 blanco → A3 negro → A4 blanco.

### Verificación

- [x] A2 con fondo `#ffffff` y A3 con fondo `#111318`.
- [x] Enlaces de A3 en blanco y legibles sobre el panel negro.
- [x] El primer subtítulo de A2 no duplica la barra roja.
- [x] Sin desbordamiento horizontal.
- [x] `check-links.js`: 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 67. Iteración 60 · A3 solo con los PDFs referenciados (01/12/2026)

El usuario pidió que A3 · Documentos mostrara únicamente los PDF que ya se enlazan en el portafolio, sin los archivos Markdown de apoyo.

| Antes | Ahora |
| --- | --- |
| CV, guía de la ficha, guion, proceso, matriz y presentación. | CV, presentación, diploma, certificado de Habilidades para la Vida, certificado de inglés B2 y certificado de prácticas en PETI. |

La descripción del capítulo pasa a «PDFs enlazados en el portafolio: CV, presentación, diploma y certificados». Los seis enlaces abren en pestaña nueva con `rel="noopener"`. Se actualiza `docs/GUION_EXPOSICION.md` para que no afirme que la web muestra los archivos Markdown; estos siguen existiendo en `docs/` como documentación de apoyo. No se toca el CSS ni la caché.

### Verificación

- [x] Los seis PDF de A3 existen y son los mismos que se enlazan desde los capítulos 01, 04, 05, 06 y la propia A3.
- [x] 35 enlaces, 26 anclas, 0 rotos, 0 archivos ausentes y 0 teléfonos en `index.html`.
- [x] El guion ya describe solo los PDF de A3.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 68. Iteración 61 · A4 sobre panel blanco (01/12/2026)

El usuario pidió la «tarjeta blanca» para A4. Se añade `cuerpo-claro` al `.capitulo-cuerpo` de `#referencias`, con lo que el apéndice cierra la alternancia A2 blanco → A3 negro → A4 blanco. No se toca el CSS: la clase ya existía y solo se aplica aquí.

A4 sigue teniendo cuatro huecos entre corchetes, por lo que sus líneas conservan la cursiva gris de plantilla. La carta de recomendación de PETI también mantiene ese tratamiento hasta que se decida el formato definitivo del apartado.

### Verificación

- [x] `#referencias .capitulo-cuerpo` usa `cuerpo-claro`: fondo blanco, borde negro y barra roja superior.
- [x] Sin desbordamiento horizontal y sin cambios en móvil ni en impresión.
- [x] 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre los correos de referencias y el testimonio para A4.
- [ ] El usuario hace los commits / `push`.

---

## 69. Iteración 62 · referencias nominales en A4 (01/12/2026)

El usuario pidió nombrar a las dos referencias que ya figuran en el CV y en el guion. Se sustituyen los dos corchetes por:

| Campo | Contenido |
| --- | --- |
| Referencia 01 | Guillermo Roberto Solarte Martínez — Profesor, Universidad Tecnológica de Pereira (Colombia). |
| Referencia 02 | Johan Fernando Acuña Pérez — Desarrollador junior en PETI (2024), compañero de equipo. |

No se publican los correos en la web; siguen en el CV. La carta de recomendación de PETI ya estaba rellena. Para que los tres campos reales no se lean como huecos, se añade la clase `linea-dato` y la regla `#referencias .linea-dato`, con tinta y estilo normal. El testimonio y el servicio comunitario siguen en cursiva gris hasta tener contenido real. La hoja pasa a `?v=26`.

### Verificación

- [x] A4 pasa de cuatro huecos a dos: testimonio y servicio comunitario.
- [x] Las tres líneas rellenas se leen en tinta y sin cursiva; los dos huecos conservan el aspecto de plantilla.
- [x] 35 enlaces, 26 anclas, 0 rotos, 0 archivos ausentes y 0 teléfonos en `index.html`.
- [ ] El usuario decide sobre el testimonio y el servicio comunitario.
- [ ] El usuario hace los commits / `push`.

---

## 70. Iteración 63 · A4 cerrado y CSS simplificado (01/12/2026)

El usuario pidió quitar testimonio y servicio comunitario y arreglar el CSS de A4. Al no haber frase autorizada ni voluntariado documentado, se eliminan ambos campos en lugar de dejar huecos visibles. A4 queda con tres datos reales: dos referencias y la carta de recomendación de PETI.

| Antes | Ahora |
| --- | --- |
| Cinco campos: dos referencias, testimonio, carta y servicio comunitario. | Tres campos: dos referencias y carta. |
| Clase `linea-dato` en tres líneas para diferenciarlas de los huecos. | Regla `#referencias .linea` para todo el apartado; se elimina `linea-dato`. |
| Descripción «Contactos, testimonios y servicio comunitario». | Descripción «Referencias y carta de recomendación». |

La hoja pasa a `?v=27`. Se actualizan `README.md`, `docs/MATRIZ_EVALUACION.md` y `docs/01_INSTRUCCIONES_POPE.md` para reflejar que el POPE está completo y que esos dos materiales opcionales no se incluyen.

### Verificación

- [x] Cero corchetes en `index.html`; A4 solo muestra datos reales.
- [x] Las tres líneas de A4 se leen en tinta y sin cursiva, sobre panel blanco.
- [x] 35 enlaces, 26 anclas, 0 rotos, 0 archivos ausentes y 0 teléfonos.
- [ ] El usuario revisa ortografía y enlaces antes de exponer.
- [ ] El usuario hace los commits / `push`.

---

## 71. Iteración 64 · A4 sin texto gris (01/12/2026)

El usuario notó que en A4 seguía habiendo texto gris. La medición en navegador confirmó que los valores (`dd`) ya estaban en `rgb(17, 19, 24)`, pero seguían en `rgb(80, 86, 91)` la etiqueta «Apéndice», la descripción del capítulo y las etiquetas de campo (`dt`). Se añade una regla para `#referencias .eyebrow`, `#referencias .descripcion` y `#referencias .campo dt` con `var(--ink)`. La jerarquía se mantiene por tamaño y peso, no por color. La hoja pasa a `?v=28`.

### Verificación

- [x] Ningún texto de A4 calcula `rgb(80, 86, 91)`; los visibles usan `rgb(17, 19, 24)`, salvo el número sobre fondo rojo.
- [x] Los tres valores de A4 siguen en tinta y sin cursiva.
- [x] 35 enlaces, 26 anclas, 0 rotos y 0 teléfonos.
- [ ] El usuario revisa ortografía y enlaces antes de exponer.
- [ ] El usuario hace los commits / `push`.

---

## 72. Iteración 65 · visor de PDFs e imágenes sin salir del portafolio (01/12/2026)

El usuario pidió que «los pdf o imágenes solo se abran en vista previa en un zoom y que dando click afuera del documento volvamos al POPE como tal sin salirnos de la página». Se añade un `<dialog>` con un lienzo, controles de zoom y un botón de cierre. Los enlaces locales a `.pdf`, `.jpg`, `.png`, `.webp`, `.gif` y `.svg` se interceptan con `preventDefault()`, y las imágenes sueltas de `assets/img/` también se vuelven ampliables con clic o `Enter`/`Espacio`. Las miniaturas que están dentro de un enlace PDF abren el PDF, no la miniatura; las capturas sin enlace abren la imagen.

| Elemento | Comportamiento |
| --- | --- |
| PDF | Se abre en un `<iframe>` dentro del diálogo; el visor del navegador aporta sus propios controles. |
| Imagen | Se abre en un `<img>` centrado, sin salir de la página. |
| Zoom | Botones `−`, `100 %` y `+` con niveles 100/125/150/200 %. |
| Cierre | Clic en el fondo del diálogo, botón «Cerrar ×» o `Esc`; se vacía el contenido al cerrar para liberar el PDF. |
| Exclusiones | Siguen abriendo normalmente los enlaces `#`, `mailto:`, GitHub, la demo, LinkedIn y los `.md` de apoyo. Con `Ctrl`/`⌘` + clic se conserva la apertura en pestaña nueva. |

El estilo del visor usa la misma paleta (fondo oscuro, marco blanco, barra roja y botones negros), oculta en impresión y respeta `prefers-reduced-motion`. La hoja pasa a `styles.css?v=29` y el script a `main.js?v=3`. Se actualizan `README.md` y `docs/MATRIZ_EVALUACION.md` para documentar el visor.

### Verificación

- [x] Clic en el CV de A3: diálogo abierto, `iframe` con `docs/CV_Jhonatan_Albarracin.pdf`, título «CV en PDF» y zoom inicial 100 %.
- [x] Botón `+`: etiqueta 125 % y variable `--visor-zoom: 1.25`.
- [x] Clic en el fondo: diálogo cerrado y contenido vaciado.
- [x] Clic en la maqueta de miCita: imagen en el visor con título «Maqueta de miCita»; «Cerrar ×» la retira.
- [x] Clic en la miniatura del diploma: se abre el PDF redactado, no el JPG.
- [x] Consola del navegador sin errores.
- [x] 35 enlaces, 0 rotos, 0 archivos ausentes, 0 corchetes y 0 teléfonos en `index.html`.
- [x] El usuario comprobó el visor en GitHub Pages tras el `push` (02/12/2026).
- [x] El usuario hizo el commit y el `push` (01/12/2026).

---

## 73. Iteración 66 · revisión del pull y ajustes del visor (02/12/2026)

El usuario hizo `git pull` y pidió revisar lo que llegó. El repositorio quedó en `main` = `origin/main` = `e8c843c`, sin conflictos y sin cambios locales antes de esta revisión. El pull trajo dos commits propios: `17e25ea` (A1 y A2) y `e8c843c` (A4, visor de PDFs/imágenes y actualización de la documentación).

### Revisión

| Comprobación | Resultado |
| --- | --- |
| Estado del repositorio | `main` y `origin/main` en `e8c843c`; 0 delante, 0 detrás; sin conflictos. |
| Enlaces y anclas | 35 enlaces, 31 anclas, 0 rotos, 0 archivos ausentes, 0 teléfonos y 0 corchetes. |
| HTML | 31 `id` únicos, 14 referencias ARIA con destino, 6 imágenes con `alt`, sin saltos de encabezado. |
| Bitácora | Llegaba a 73 secciones (0–72) y 64 iteraciones (2–65), sin saltos. |
| A4 | Dos referencias y el apartado de carta de PETI; panel blanco, texto en tinta, sin correos ni testimonio. |
| Visor en producción (`?v=29`) | PDF en `iframe`, imagen, zoom 100 → 150 → 100, cierre por fondo y `Esc`, foco devuelto al enlace, contenido vaciado y consola limpia. |
| Visor en local (`?v=30`, `main.js?v=4`) | Mismo recorrido, más apertura de imagen con `Enter`, `overscroll-behavior: contain` y sin desbordamiento horizontal. |

### Ajustes

1. El cierre del diálogo comprueba que ya está cerrado antes de vaciar el contenido, para no borrarlo si el evento se dispara durante una reapertura.
2. El lienzo del visor usa `overscroll-behavior: contain` para que la rueda no arrastre la página de fondo.
3. Se suben las versiones a `styles.css?v=30` y `main.js?v=4` para que el cambio llegue a quien ya tenía la hoja y el script anteriores.
4. Se elimina una cabecera de tabla duplicada en `docs/01_INSTRUCCIONES_POPE.md`.
5. Se actualizan el estado del `push` y la lista de pendientes de esta bitácora, y la nota de README sobre los huecos entre corchetes.
6. El botón del visor se muestra como «Cerrar ×», igual que en la documentación.

### Decisiones que quedan en manos del usuario

- Confirmar que Guillermo Roberto Solarte y Johan Fernando Acuña aceptan aparecer con nombre y cargo en la web.
- Decidir si sus correos se publican también en A4; hoy solo están en el CV PDF.
- Aclarar el alcance de «Carta de recomendación»: el apartado dice que está disponible para entregas y entrevistas, pero no hay un PDF de carta enlazado.
- Probar el visor en un móvil real y en Firefox; en Chrome ya se comprobó.

### Verificación

- [x] `main` = `origin/main`, sin conflictos.
- [x] 0 corchetes, 0 teléfonos y 0 enlaces rotos.
- [x] Visor probado en Chrome contra GitHub Pages y contra el servidor local.
- [x] Consola sin errores y sin desbordamiento horizontal.
- [ ] El usuario revisa estos ajustes, hace el commit y el `push`.

---

## 74. Iteración 67 · correcciones objetivas de la auditoría (02/12/2026)

Se aplican los arreglos que no dependen de datos nuevos: nombres de documentos, textos meta, enlace del pie, guion, repositorio de miCita y PDF de presentación. El DAFO, E-Fly y el plan de visibilidad quedan a la espera de la decisión del usuario.

### Cambios

1. «Carta de recomendación» pasa a «certificado de prácticas» en el capítulo 02, A1 y A4; el PDF de PETI dice literalmente «Certificado de experiencia».
2. Se eliminan las descripciones meta de 03, A1 y apéndice, y el enlace «Guía de la ficha» del pie.
3. El guion deja de anunciarse como plantilla vacía; la guía de la ficha deja de hablar de líneas preparadas y marca la revisión final como hecha.
4. El repositorio de miCita pierde las notas de plantilla en `00-documentoInicio.md` y `01-analisis.md`.
5. El PDF `docs/presentación.pdf` pasa de «Soy titulado en DAW (Gijón, 2027)» a «Estoy cursando… (Gijón, fin previsto 2027)». Se reconstruye con la misma tipografía Aptos incrustada, mismo tamaño de página y mismo orden de párrafos; se comprueba que el texto extraído conserva el resto del contenido.
6. Se sustituye «revisiones de código (code review) y metodología Scrum» por «revisión conjunta del trabajo», porque Scrum y code review no aparecen en el CV ni en el certificado de PETI.
7. A2 añade un bloque «Visibilidad» con LinkedIn, GitHub, CV y candidaturas; la difusión se ajusta en la iteración 68.
8. Se actualizan README y MATRIZ_EVALUACION para hablar de certificado de prácticas.

### Verificación

- [x] El PDF de presentación se abre, tiene una página y el texto extraído dice «Estoy cursando».
- [x] No quedan «carta de recomendación», «Guía de la ficha», «Apartados de apoyo», «Más de cinco elementos», «Cada ficha resume» ni «plantilla vacía» en el sitio y la documentación.
- [x] Los cambios de HTML conservan la estructura y los estilos existentes.
- [ ] El usuario revisa el DAFO, E-Fly y el plan de visibilidad antes del commit.

---

## 75. Iteración 68 · DAFO, CAME, A2 y talento360 (02/12/2026)

Se cierran las decisiones de contenido que quedaban abiertas en la iteración anterior.

### Cambios

1. Las seis «Oportunidades» del DAFO pasan a ser factores externos: Formación en Empresa (FE) del ciclo, portales de empleo, trabajo remoto, ofertas que piden inglés, homologación del título y programas de empleo joven.
2. El bloque «A · Adaptar» pasa a «A · Afrontar» y sus seis acciones responden una a una a esas oportunidades.
3. La acción de Corregir que hablaba de iniciar la validación del título se sustituye por explicar en el portafolio las prácticas de Flask/MongoDB y Node.js/Socket.IO, para no duplicar la homologación de Afrontar.
4. E-Fly se retira del «Proyecto relevante» de Ingeniería y de las amenazas. En su lugar queda talento360, con ASP.NET/C#, Odoo, Python y XML, enlazado al certificado de prácticas de PETI.
5. A2 reescribe «Cómo uso las herramientas» en primera persona: LinkedIn para publicar certificados y seguir empresas; GitHub para subir progreso y proyectos; CV adaptado al puesto; portafolio como carta de presentación. Se retira el bloque «Dónde lo comparto» porque el portafolio aún no se comparte en todos esos canales.
6. El plan de 90 días y el pilar de evidencia pasan también a primera persona.
7. Se actualizan `MATRIZ_EVALUACION.md` (tres bloques en A2) y `GUION_EXPOSICION.md` (Afrontar en lugar de Adaptar).

### Verificación

- [x] El DAFO conserva 6 elementos por cuadrante y el CAME 6 acciones por bloque.
- [x] No quedan referencias a E-Fly en `index.html`.
- [x] talento360 enlaza al certificado de PETI y no afirma que el código sea público.
- [x] A2 no usa «Titular y extracto» ni frases impersonales en Visibilidad.
- [x] Enlaces y anclas del sitio sin roturas.

---

## 76. Iteración 69 — Amenazas del DAFO (02/12/2026)

Se cierra el cuadrante que quedaba pendiente: las Amenazas dejan de ser riesgos internos y pasan a ser factores del mercado.

### Cambios

1. Las seis «Amenazas» pasan a ser externas: competencia en vacantes junior, pruebas técnicas eliminatorias de JavaScript, inglés avanzado o certificado reciente, código público y demo funcional, titulación oficial española u homologada y filtros de palabras clave (ATS).
2. Salen de Amenazas las que eran debilidades internas: fechas distintas entre CV y web, maqueta de miCita, JavaScript básico y código interno de talento360.
3. Se retira la amenaza del DAW terminado. La titulación en curso ya figura en Debilidades y su respuesta no puede ser «terminar el DAW», porque el ciclo es el contexto de la propia ficha.
4. El resto del DAFO no se toca. El CAME queda pendiente de reordenar sobre las amenazas nuevas.

### Verificación

- [x] El DAFO conserva 6 elementos por cuadrante.
- [x] Las seis amenazas son externas y no repiten debilidades.
- [x] No queda ninguna amenaza que se responda con «terminar el DAW».
- [x] El CAME se reordena sobre las amenazas nuevas en la iteración 70.

---

## 77. Iteración 70 — Matriz CAME sobre el DAFO nuevo (02/12/2026)

El CAME se reordena para responder al DAFO ya cerrado, con una acción por cada elemento.

### Cambios

1. C · Corregir responde a las seis debilidades: no esperar al DAW y presentar la ingeniería como formación terminada pendiente de homologación, terminar miCita, practicar JavaScript, buscar una segunda colaboración, iniciar la homologación y explicar Flask/MongoDB y Node.js/Socket.IO.
2. A · Afrontar responde a las seis amenazas: competencia junior, pruebas técnicas de JavaScript, inglés avanzado o certificado reciente, demo funcional pública, titulación oficial y filtros ATS.
3. M · Mantener responde a las seis fortalezas: el relato ingeniería/DAW, el certificado de PETI, los dos proyectos, el diploma, los certificados de idioma y el portafolio.
4. E · Explotar responde a las seis oportunidades: FE, portales, trabajo remoto, ofertas con inglés, homologación y programas de empleo joven.
5. Se retiran las acciones que hablaban del sitio y no del perfil: etiquetar la maqueta, revisar enlaces, difundir el portafolio y publicar commits.
6. La homologación se reparte en tres momentos distintos: iniciar el trámite (Corregir), optar mientras tanto a empresas que aceptan título extranjero (Afrontar) y usar el título homologado (Explotar).
7. Se elimina «terminar el DAW» como acción. El ciclo es el contexto de la ficha, no una tarea pendiente.

### Verificación

- [x] Cada bloque del CAME tiene seis acciones y siguen el orden de su cuadrante.
- [x] Ninguna acción depende de esperar a 2027.
- [x] No quedan acciones centradas en la web en lugar del perfil.
- [x] El DAFO y el CAME conservan 6 elementos por bloque.

---

## 78. Iteración 71 — Inglés, evidencia y cierre del CAME (02/12/2026)

Se rematan los puntos que quedaban abiertos en la revisión del CAME.

### Cambios

1. La amenaza del inglés pasa de «avanzado o certificado reciente» a «algunas ofertas piden C1; la mayoría solo pide B2 acreditado».
2. La oportunidad 4 se ajusta al mismo criterio: la mayoría de las ofertas técnicas pide B2.
3. Afrontar 3 cambia «renovar el B2» por «valorar preparar el C1», que es lo que responde a la amenaza.
4. Explotar 4 presenta el B2 con su fecha en las ofertas de nivel intermedio.
5. Mantener 6 deja de hablar de enlaces: «Mantener el portafolio actualizado y coherente con el CV».
6. El idioma se matiza en la portada y en la fortaleza 5: «B2 (certificado en 2017)».
7. El pilar 02 de A2 y la frase de «Portafolio» pasan de «cada afirmación» a «cada competencia y cada proyecto».

### Verificación

- [x] El DAFO y el CAME siguen con 6 elementos por bloque.
- [x] La cadena del inglés (oportunidad, amenaza, Afrontar y Explotar) ya no se contradice.
- [x] No quedan acciones centradas en la web.
- [x] El sitio enlaza el certificado de inglés de 2017.
