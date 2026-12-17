/* =========================================================================
   CONFIGURACIÓN DE LA LANDING — EDITA SOLO ESTE ARCHIVO
   =========================================================================
   Todo sobre tricología · 18 y 19 de abril de 2027 · Jaldún Salud Capilar
   Todo el contenido de la página se controla desde aquí.
   Cambia textos, fechas, ponentes, etc. y la página se actualiza sola.

   Consejos rápidos:
   - El texto va siempre entre comillas:  "así"
   - Separa los elementos de una lista con comas
   - Para añadir un tema/ponente/FAQ, copia un bloque { ... } y pégalo
   ========================================================================= */

const CONFIG = {

  /* ---------------------------------------------------------------------
     1. DATOS GENERALES / MARCA
     --------------------------------------------------------------------- */
  marca: {
    nombre: "Jaldún Salud Capilar",
    logoTexto: "Jaldún",          // Texto que aparece en la barra superior
    // Si tienes un logo en imagen, pon la ruta aquí (ej: "assets/logo.svg")
    // y se mostrará en lugar del texto. Déjalo "" para usar el texto.
    logoImagen: "assets/logo.svg",
  },

  /* ---------------------------------------------------------------------
     2. SEO Y REDES (metadatos de la pestaña y al compartir el enlace)
     --------------------------------------------------------------------- */
  seo: {
    titulo: "Formación integral sobre tricología aplicada a los centros de imagen personal · Jaldún",
    // Título que se muestra al compartir el enlace (WhatsApp, redes...). Si se deja vacío, usa "titulo".
    tituloCompartir: "Formación integral sobre tricología aplicada a los centros de imagen personal · 18 y 19 de abril de 2027",
    descripcion: "Conoce en profundidad el lenguaje del cuero cabelludo y cómo se manifiestan las anomalías que preocupan a tus cliente/as. 18 y 19 de abril de 2027.",
    // URL pública donde estará la web (para compartir en redes)
    url: "https://eventos.jaldun.com",
    // Imagen que se ve al compartir el enlace en WhatsApp, Instagram, etc.
    imagenCompartir: "assets/og-image.jpg",
    autor: "Jaldún Salud Capilar",
  },

  /* ---------------------------------------------------------------------
     3. HERO (primera pantalla)
     --------------------------------------------------------------------- */
  hero: {
    etiqueta: "",
    titulo: "Conoce en profundidad el lenguaje del cuero cabelludo y cómo se manifiestan las anomalías que preocupan a tus cliente/as",
    // Parte del título que se resalta con el subrayado lavanda (déjalo "" si no quieres)
    resalte: "lenguaje del cuero cabelludo",
    // Parte final del título que se muestra con una tipografía más fina
    ligero: "y cómo se manifiestan las anomalías que preocupan a tus cliente/as",
    subtitulo: "Formación integral sobre tricología aplicada a los centros de imagen personal.",
    // Fecha y hora de inicio para la cuenta atrás (formato AÑO-MES-DÍAThora:min:seg)
    cuentaAtras: "2027-04-18T10:00:00",
    // Datos clave que se muestran como “píldoras” bajo el subtítulo
    // Frase que aparece encima de los días y horarios ("" para ocultarla)
    fraseModalidad: "Elige tu modalidad formativa de 1 o 2 días",
    // Un recuadro por día en la portada (si se vacía, se muestran "fecha" y "hora")
    dias: [
      "Domingo 18 de abril · 10–18h",
      "Lunes 19 de abril · 9–17h",
    ],
    fecha: "18 y 19 de abril, 2027",
    hora: "Dom 10–18h · Lun 9–17h",
    modalidad: "",
    ciudad: "",   // lugar por confirmar
    textoBoton: "Reserva tu plaza",
    textoBotonSecundario: "Ver programa",   // botón secundario. Déjalo "" para ocultarlo.
    // Imagen del banner (lado derecho). Cambia por la tuya en assets/
    imagen: "",   // "" = sin foto, se ve el vídeo de fondo. Antes: "assets/hero-tricoscopia.jpg"
    imagenAlt: "Especialista examinando el cuero cabelludo de una clienta con un tricoscopio conectado a una pantalla",
    imagenPie: "Tricoscopia y tricograma",   // etiqueta sobre la foto ("" para ocultarla)
  },

  /* ---------------------------------------------------------------------
     3b. GALERÍA DE PATOLOGÍAS (fotos + título, justo antes de "Sobre el curso")
     --------------------------------------------------------------------- */
  patologiasGaleria: {
    etiqueta: "",
    titulo: "Identifica las particularidades y alteraciones del cuero cabelludo y el cabello.",
    subtitulo: "",
    // Día y horario de este bloque, debajo de la frase ("" para ocultarlo)
    fecha: "18 de abril de 2027, de 10h a 18h",
    lista: [
      { imagen: "assets/anomalia-descamativos.jpg", titulo: "Procesos descamativos." },
      { imagen: "assets/anomalia-seborreicos.jpg",  titulo: "Procesos seborreicos." },
      { imagen: "assets/anomalia-tallo.jpg",        titulo: "Anomalías del tallo." },
      { imagen: "assets/anomalia-alopecias.jpg",    titulo: "Alopecias." },
    ],
  },

  /* ---------------------------------------------------------------------
     3c. DIAGNÓSTICO CAPILAR (justo después de la galería)
     "ajuste": "contain" muestra la imagen entera; "posicion" elige qué parte se ve
     --------------------------------------------------------------------- */
  diagnostico: {
    etiqueta: "Especialización en exploración capilar",
    titulo: "Diagnóstico Capilar",
    // Día y horario de este bloque, debajo del título ("" para ocultarlo)
    fecha: "19 de abril de 2027, de 9h a 17h",
    lista: [
      { imagen: "assets/diag-protocolo.jpg",   titulo: "Protocolo de actuación en el examen capilar.", alt: "Puntos de muestreo del cabello y detalle de las raíces", ajuste: "contain" },
      { imagen: "assets/hero-tricoscopia.jpg", titulo: "Consulta tricológica.", alt: "Especialista explorando el cuero cabelludo de una clienta" },
      { imagen: "assets/diag-tricograma.jpg",  titulo: "Tricoscopia y tricograma.", alt: "Extracción de cabellos con pinzas para un tricograma" },
      { imagen: "assets/diag-foliculo.jpg",    titulo: "Planificación de la fitoterapia capilar.", alt: "Ilustración de un folículo piloso", posicion: "80% center" },
    ],
  },

  /* ---------------------------------------------------------------------
     4. SOBRE EL CURSO
     --------------------------------------------------------------------- */
  sobreCurso: {
    titulo: "Aprende a leer el cuero cabelludo",
    descripcion: "Una formación para profesionales de centros de imagen personal que quieren reconocer las anomalías del cuero cabelludo y explorarlo con método.",
    bloques: [
      {
        icono: "graduation",
        titulo: "Qué aprenderás",
        texto: "A reconocer las principales anomalías del cuero cabelludo y a realizar un examen capilar con protocolo, tricoscopia y tricograma.",
      },
      {
        icono: "users",
        titulo: "A quién va dirigido",
        texto: "Profesionales de peluquería y estética, que quieran dar un servicio de mayor valor y especializarse en salud capilar.",
      },
      {
        icono: "target",
        titulo: "Qué resultados obtendrás",
        texto: "Más confianza profesional, un servicio diferenciador y una vía real para impulsar el crecimiento de tu centro con la salud capilar.",
      },
    ],
  },

  /* ---------------------------------------------------------------------
     5. PROGRAMA (un bloque por día)
     --------------------------------------------------------------------- */
  programa: {
    titulo: "Programa",
    subtitulo: "Dos días que van de reconocer las anomalías a explorarlas y actuar.",
    dias: [
      {
        dia: "Día 1 · Domingo 18 de abril",
        horario: "10:00h – 18:00h",
        titulo: "Principales anomalías",
        texto: "",
        temas: [
          "Procesos descamativos.",
          "Procesos seborreicos.",
          "Anomalías del tallo.",
          "Alopecias.",
        ],
      },
      {
        dia: "Día 2 · Lunes 19 de abril",
        horario: "9:00h – 17:00h",
        titulo: "Diagnóstico capilar",
        texto: "Especialización en exploración capilar.",
        temas: [
          "Protocolo de actuación en el examen capilar.",
          "Consulta tricológica.",
          "Tricoscopia y tricograma.",
          "Planificación de la fitoterapia capilar.",
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------------
     5b. PACK DE LOS 2 DÍAS
     --------------------------------------------------------------------- */
  pack: {
    etiqueta: "Formación flexible",
    titulo: "Elige tu experiencia formativa",
    subtitulo: "Descubre las posibilidades de esta formación y selecciona la modalidad que mejor se adapte a tus objetivos profesionales.",
    // destacada: true resalta la tarjeta
    opciones: [
      { titulo: "Una jornada",        texto: "Elige el contenido del día 1 o del día 2.", duracion: "1 día" },
      { titulo: "Formación completa", texto: "Accede a las dos jornadas y disfruta de la experiencia formativa completa.", duracion: "2 días", destacada: true },
    ],
    nota: "Selecciona la modalidad que mejor se adapte a tus necesidades.",
  },

  /* ---------------------------------------------------------------------
     5b. VÍDEO DE JALDÚN (en bucle, antes del programa). src "" para ocultarlo
     --------------------------------------------------------------------- */
  videoMarca: {
    etiqueta: "Jaldún en acción",
    titulo: "Así es Jaldún",
    subtitulo: "Tratamientos en cabina y formación junto a profesionales.",
    src: "assets/video-jaldun.mp4?v=43",
    poster: "assets/video-jaldun.jpg?v=43",
    descripcion: "Vídeo de Jaldún: tratamientos en cabina y jornadas de formación",
  },

  /* ---------------------------------------------------------------------
     6. PONENTES
     --------------------------------------------------------------------- */
  ponentes: {
    titulo: "Un referente en salud capilar",
    subtitulo: "",
    // Foto de fondo de la sección ("" para quitarla)
    fondo: "assets/trino-formacion.jpg",
    fondoAlt: "Trino Miravete impartiendo una formación de Jaldún ante un auditorio lleno",
    lista: [
      {
        foto: "",   // "" = ficha sin foto redonda. Antes: "assets/ponente-trino.jpg"
        // Lista de nombres que aparece debajo, dentro de la misma ficha
        equipo: {
          titulo: "Técnicos capilares Jaldún",
          nombres: ["David Martínez", "Silvia Higón", "Ana Riestra", "Alejandro Pardo", "Gema Suárez",
                    "Emerson Hernández", "Amparo Cuquejo", "Ana Gómez", "Belén Rozas"],
        },
        etiqueta: "Director de la formación",
        nombre: "Trino Miravete",
        cargo: "Director Técnico de Jaldún",
        empresa: "",
        bio: "Director Técnico de Jaldún.",
        temas: [
          "Autor de «El cuero cabelludo. Preguntas y respuestas».",
          "Autor de «Tricología en la peluquería».",
        ],
        redes: { linkedin: "", twitter: "", web: "" },
      },
    ],
  },

  /* ---------------------------------------------------------------------
     7. INFORMACIÓN DEL EVENTO (tarjetas con iconos)
     --------------------------------------------------------------------- */
  evento: {
    titulo: "Información del evento",
    subtitulo: "Todo lo que necesitas saber.",
    datos: [
      { icono: "calendar", etiqueta: "Fechas",     valor: "18 y 19 de abril, 2027" },
      { icono: "clock",    etiqueta: "Horario",    valor: "Dom 10–18h · Lun 9–17h" },
      { icono: "pin",      etiqueta: "Lugar",      valor: "Por confirmar" },
      { icono: "scissors", etiqueta: "Dirigido a", valor: "Centros de imagen personal" },
    ],
  },

  /* ---------------------------------------------------------------------
     8b. CONDICIONES DE ACCESO (precios / matrícula)
     --------------------------------------------------------------------- */
  condiciones: null,   // precios por confirmar: la sección queda oculta

  /* ---------------------------------------------------------------------
     10. FORMULARIO
     --------------------------------------------------------------------- */
  formulario: {
    etiqueta: "Inscripción",                 // etiqueta pequeña sobre el título
    titulo: "Reserva tu plaza",
    subtitulo: "Completa el formulario y obtén tu plaza.",
    badge: "",               // pastilla lavanda dentro de la tarjeta
    // Lista de beneficios (con check) — añade o quita los que quieras
    beneficios: [
      "Domingo 18: principales anomalías del cuero cabelludo",
      "Lunes 19: diagnóstico y exploración capilar",
    ],
    etiquetaForm: "Formulario de inscripción", // etiqueta justo antes del formulario

    // --- FORMULARIO EMBEBIDO (iframe) ---
    // Pega en iframeSrc la URL del formulario de esta formación e iframeId su ID.
    // Mientras esté vacío se muestra el texto de "aviso".
    iframeSrc:    "",
    iframeId:     "",
    aviso:        "El formulario de inscripción estará disponible muy pronto.",
  },

  /* ---------------------------------------------------------------------
     11. FOOTER / CONTACTO
     --------------------------------------------------------------------- */
  footer: {
    descripcion: "Tricología aplicada a centros de imagen personal.",
    contacto: "Rafael Moreno",
    email: "jaldun@jaldun.com",
    telefono: "+34 601 18 92 89",
    web: "jaldun.com",
    redes: {
      instagram: "https://www.instagram.com/jaldunsaludcapilar/",
      linkedin: "",
      facebook: "",
      twitter: "",
      youtube: "",
    },
    enlaces: [
      { texto: "Política de privacidad",  url: "https://jaldun.com/politica-de-privacidad/" },
      { texto: "Términos y condiciones",  url: "https://jaldun.com/terminos-y-condiciones/" },
      { texto: "Política de Datos",       url: "https://jaldun.com/politica-de-datos/" },
    ],
    copyright: "Jaldún Salud Capilar. Todos los derechos reservados.",
  },

};
