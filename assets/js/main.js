/* Índice móvil, sección activa y visor de PDFs/imágenes sin salir del portafolio. */
(function () {
  "use strict";

  /* ---------- Índice móvil ---------- */
  const toggle = document.querySelector(".indice-toggle");
  const index = document.getElementById("indice");

  if (toggle && index) {
    toggle.addEventListener("click", function () {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.textContent = open ? "Índice +" : "Índice −";
      index.classList.toggle("is-open", !open);
    });

    const links = Array.from(index.querySelectorAll("a"));

    links.forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Índice +";
        index.classList.remove("is-open");
      });
    });

    /* ---------- Sección activa en el índice ---------- */
    const targets = links
      .map(function (link) {
        return { link: link, section: document.querySelector(link.getAttribute("href")) };
      })
      .filter(function (item) { return item.section; });

    if (targets.length && "IntersectionObserver" in window) {
      function markActive(section) {
        targets.forEach(function (item) {
          if (item.section === section) {
            item.link.setAttribute("aria-current", "location");
          } else {
            item.link.removeAttribute("aria-current");
          }
        });
      }

      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) markActive(entry.target);
        });
      }, { rootMargin: "-60px 0px -70% 0px", threshold: 0 });

      targets.forEach(function (item) { observer.observe(item.section); });
    }
  }

  /* ---------- Visor de PDFs e imágenes ---------- */
  const dialog = document.getElementById("visor");
  if (!dialog || typeof dialog.showModal !== "function") return;

  const contenido = document.getElementById("visor-contenido");
  const lienzo = document.getElementById("visor-lienzo");
  const titulo = document.getElementById("visor-titulo");
  const cerrar = document.getElementById("visor-cerrar");
  const ayuda = dialog.querySelector(".visor-ayuda");
  const etiquetaZoom = dialog.querySelector(".visor-zoom");
  const niveles = [1, 1.25, 1.5, 2];
  let indiceZoom = 0;

  const nombres = {
    "CV_Jhonatan_Albarracin.pdf": "CV en PDF",
    "presentación.pdf": "Presentación de la exposición",
    "diploma_estudiante_distinguido_redacted.pdf": "Diploma de Estudiante Distinguido",
    "Certificado_Habilidades_Para_La_Vida_redacted.pdf": "Certificado de Habilidades para la Vida",
    "Certificado_Ingles_B2_redacted.pdf": "Certificado de inglés B2",
    "Certificado_PETI_Practicas_redacted.pdf": "Certificado de prácticas en PETI",
    "diplomaDistinguido.jpg": "Diploma de estudiante distinguido",
    "micita-mockup.jpg": "Maqueta de miCita",
    "formulario-alta.jpg": "Formulario de alta de usuario",
    "certificado-preview.jpg": "Certificado de Habilidades para la Vida",
    "ingles-b2-preview.jpg": "Certificado de inglés B2",
    "peti-practicas-preview.jpg": "Certificado de prácticas en PETI"
  };

  function nombreArchivo(href) {
    const limpio = href.split("?")[0].split("#")[0];
    const base = limpio.split("/").pop();
    try { return decodeURIComponent(base); } catch (e) { return base; }
  }

  function nombreDe(href, enlace) {
    const archivo = nombreArchivo(href);
    if (nombres[archivo]) return nombres[archivo];
    if (enlace) {
      const texto = enlace.textContent.replace(/\s+/g, " ").trim();
      if (texto) return texto;
      const aria = enlace.getAttribute("aria-label");
      if (aria) return aria.replace(/^Abrir (la versión pública de |)/i, "");
    }
    return archivo;
  }

  function esLocal(href) {
    return !/^(?:https?:|mailto:|#)/i.test(href);
  }

  function esPdf(href) {
    return esLocal(href) && /\.pdf(?:[?#]|$)/i.test(href);
  }

  function esImagen(href) {
    return esLocal(href) && /\.(?:jpe?g|png|webp|gif|svg)(?:[?#]|$)/i.test(href);
  }

  function aplicarZoom() {
    contenido.style.setProperty("--visor-zoom", String(niveles[indiceZoom]));
    etiquetaZoom.textContent = Math.round(niveles[indiceZoom] * 100) + "%";
  }

  function abrir(tipo, src, nombre, alt) {
    contenido.replaceChildren();

    if (tipo === "pdf") {
      const marco = document.createElement("iframe");
      marco.className = "visor-pdf";
      marco.src = src;
      marco.title = nombre;
      marco.setAttribute("allow", "fullscreen");
      contenido.appendChild(marco);
    } else {
      const imagen = document.createElement("img");
      imagen.className = "visor-img";
      imagen.src = src;
      imagen.alt = alt || nombre;
      contenido.appendChild(imagen);
    }

    titulo.textContent = nombre;
    indiceZoom = 0;
    aplicarZoom();
    if (!dialog.open) dialog.showModal();
    cerrar.focus();
  }

  document.querySelectorAll("img").forEach(function (img) {
    const src = img.getAttribute("src") || "";
    if (!/^assets\/img\//.test(src)) return;
    img.setAttribute("data-visor", "");
    if (!img.closest("a")) {
      img.setAttribute("tabindex", "0");
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", "Ampliar imagen: " + (img.alt || "imagen"));
    }
  });

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const enlace = event.target.closest("a");
    if (enlace) {
      const href = enlace.getAttribute("href") || "";
      if (esPdf(href)) {
        event.preventDefault();
        abrir("pdf", href, nombreDe(href, enlace), "");
        return;
      }
      if (esImagen(href)) {
        event.preventDefault();
        const img = enlace.querySelector("img");
        abrir("img", href, nombreDe(href, enlace), img ? img.alt : "");
      }
      return;
    }

    const img = event.target.closest("img[data-visor]");
    if (img) {
      event.preventDefault();
      abrir("img", img.getAttribute("src"), nombreDe(img.getAttribute("src")), img.alt);
    }
  });

  document.addEventListener("keydown", function (event) {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches("img[data-visor][tabindex]")) {
      event.preventDefault();
      const img = event.target;
      abrir("img", img.getAttribute("src"), nombreDe(img.getAttribute("src")), img.alt);
    }
  });

  dialog.querySelectorAll("[data-zoom]").forEach(function (boton) {
    boton.addEventListener("click", function () {
      const paso = boton.getAttribute("data-zoom");
      if (paso === "0") {
        indiceZoom = 0;
      } else {
        indiceZoom = Math.max(0, Math.min(niveles.length - 1, indiceZoom + Number(paso)));
      }
      aplicarZoom();
    });
  });

  function cerrarVisor() {
    if (!dialog.open) return;
    contenido.replaceChildren();
    dialog.close();
  }

  cerrar.addEventListener("click", cerrarVisor);

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog || event.target === lienzo || event.target === ayuda) cerrarVisor();
  });

  dialog.addEventListener("close", function () {
    if (!dialog.open) contenido.replaceChildren();
  });
})();
