/**
 * TODO EL TEXTO Y LAS IMÁGENES DE LA WEB VIVEN AQUÍ.
 * Puedes editar cualquier frase de este archivo sin tocar el resto del código.
 */

// Fotos reales de la organización (emprende-beige.vercel.app/galeria),
// empaquetadas como assets locales para que Vite las optimice y les dé cache-busting.
import fotoInicio from "./assets/galeria/inicio.webp";
import fotoDesayuno from "./assets/galeria/4.webp";
import fotoHabanaCumbre from "./assets/galeria/habanareunion.webp";
import fotoHabanaCumbre2 from "./assets/galeria/habanareunion2.webp";
import fotoMasAllaDelExito from "./assets/galeria/1.webp";
import fotoReunionEmpresarios from "./assets/galeria/2.webp";
import fotoLausanneMentoria from "./assets/galeria/3.webp";
import fotoLausanneEvento from "./assets/galeria/5.webp";

/** Construye una URL de Unsplash optimizada (formato y tamaño automáticos). */
const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const site = {
  nombre: "Emprendiendo para el Reino",
  siglas: "EPR",
  email: "info@emprendiendoparareino.org",
  lugar: "Cuba y el mundo",
  versiculo: {
    texto:
      "Yo he venido para que tengan vida, y la tengan en abundancia.",
    cita: "Juan 10:10",
  },
};

export const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre Nosotros", href: "#sobre-nosotros" },
  { label: "Cómo Ayudamos", href: "#como-trabajamos" },
  { label: "Programas", href: "#programas" },
  { label: "Impacto en Cuba", href: "#impacto" },
  { label: "Valores", href: "#valores" },
  { label: "Eventos", href: "#eventos" },
  { label: "Únete", href: "#unete" },
  { label: "Donaciones", href: "#donaciones" },
];

/* -------------------------------------------------------------------------- */
/*                                    HERO                                    */
/* -------------------------------------------------------------------------- */

export const hero = {
  eyebrow: ["Emprendiendo", "para el", "Reino"],
  descripcion: {
    desktop: [
      "Fe, emprendimiento e impacto social",
      "para servir con excelencia,",
      "integridad y visión del Reino.",
    ],
    mobile: [
      "Fe, emprendimiento e",
      "impacto social para servir",
      "con excelencia, integridad",
      "y visión del Reino.",
    ],
  },
  titulo: ["Empresarios", "cristianos"],
  subtitulo: "transformando vidas en Cuba y el mundo",
  parrafo:
    "Una comunidad que equipa, conecta y moviliza a empresarios cristianos para servir con excelencia, integridad y visión del Reino.",
  ctaPrimario: { label: "Quiero unirme", href: "#unete" },
  ctaSecundario: { label: "Quiero donar", href: "#donaciones" },
  panel: {
    titulo: "Una red con propósito",
    texto: ["Empresarios y emprendedores", "cristianos unidos por la misión"],
    datos: [
      { label: "Alcance", valor: "Cuba y el mundo" },
      { label: "Enfoque", valor: "Fe · Empresa · Servicio" },
    ],
    boton: { label: "Conocer la misión", href: "#mision" },
  },
  imagen: fotoInicio,
  scroll: "Desliza para explorar",
};

/* -------------------------------------------------------------------------- */
/*                               SOBRE NOSOTROS                               */
/* -------------------------------------------------------------------------- */

export const sobreNosotros = {
  seccion: "02",
  etiqueta: "Sobre Nosotros",
  titulo: {
    linea1: "Un llamado a actuar",
    linea2: "con propósito.",
  },
  parrafos: [
    "Emprendiendo para el Reino es una comunidad global de empresarios y emprendedores cristianos unidos por una misma convicción: el trabajo también puede ser misión.",
    "Los negocios no solo generan ingresos. También abren puertas, sostienen ministerios, crean oportunidades y traen esperanza. Por eso conectamos personas con visión, fe y capacidad de servir, para impulsar proyectos que fortalezcan a la iglesia local, acompañen a comunidades vulnerables y desarrollen liderazgo con principios bíblicos.",
  ],
  motivos: {
    titulo: "Lo que nos mueve",
    items: [
      "Fe aplicada a la vida real",
      "Excelencia en cada proyecto",
      "Servicio a la iglesia y a la comunidad",
      "Colaboración entre empresarios del Reino",
      "Impacto social sostenible",
    ],
  },
  imagen: fotoDesayuno,
  imagenAlt: "Desayuno de empresarios cristianos de la comunidad",
  pieIzquierda: "El trabajo también puede ser misión",
  pieDerecha: "Emprendiendo para el Reino © 2026",
};

/* -------------------------------------------------------------------------- */
/*                              LA REALIDAD EN CUBA                           */
/* -------------------------------------------------------------------------- */

export const realidadCuba = {
  seccion: "03",
  etiqueta: "La realidad en Cuba",
  titulo: "Por qué esta misión es urgente",
  parrafos: [
    "En Cuba, muchas familias y comunidades enfrentan limitaciones diarias que afectan el trabajo, el acceso a oportunidades y la estabilidad de los proyectos. La escasez, los apagones, la conectividad limitada y las dificultades económicas hacen que emprender sea más complejo, pero también más necesario.",
    "En medio de esa realidad, la iglesia y los emprendedores cristianos necesitan apoyo, formación, redes de colaboración y recursos para seguir avanzando. Nuestra misión es servir precisamente ahí: donde la necesidad es grande y la esperanza tiene que ser más fuerte.",
  ],
  destacado:
    "Aquí tu aporte no se queda en un gesto. Se convierte en herramientas, formación, ayuda y transformación real.",
  imagen: fotoHabanaCumbre,
  imagenAlt: "Cumbre Mundial de Liderazgo en La Habana, Cuba",
  datos: [
    { valor: "Escasez", label: "de recursos y materiales" },
    { valor: "Apagones", label: "que frenan la producción" },
    { valor: "Conexión", label: "limitada e intermitente" },
  ],
};

/* -------------------------------------------------------------------------- */
/*                         MISIÓN · VISIÓN · PROPÓSITO                        */
/* -------------------------------------------------------------------------- */

export const proposito = {
  seccion: "04",
  etiqueta: "Nuestra identidad",
  titulo: "Misión, visión y propósito",
  bloques: [
    {
      clave: "Misión",
      texto:
        "Unir a empresarios cristianos de Cuba y del mundo para fortalecer iglesias locales, desarrollar comunidades de fe e impulsar proyectos de impacto social basados en valores cristianos y principios bíblicos.",
    },
    {
      clave: "Visión",
      texto:
        "Ser una red global de empresarios cristianos reconocida por su integridad, liderazgo e influencia positiva en la sociedad, apoyando la misión de la iglesia y promoviendo innovación, desarrollo y sostenibilidad.",
    },
    {
      clave: "Propósito",
      texto:
        "Ser parte activa de la misión de Dios mediante el emprendimiento como expresión misionera, generando transformación integral en la sociedad.",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*                               CÓMO TRABAJAMOS                              */
/* -------------------------------------------------------------------------- */

export const estrategias = {
  seccion: "05",
  etiqueta: "Cómo trabajamos",
  titulo: "Estrategias clave",
  items: [
    {
      icono: "GraduationCap",
      titulo: "Capacitación Empresarial",
      texto:
        "Programas de formación práctica y de alto valor para empresarios y emprendedores cristianos.",
    },
    {
      icono: "Compass",
      titulo: "Mentoría Estratégica",
      texto:
        "Acompañamiento directo con mentores experimentados para fortalecer decisiones, procesos y crecimiento.",
    },
    {
      icono: "TrendingUp",
      titulo: "Sinergia e Inversión",
      texto:
        "Conexión entre emprendedores, empresarios e inversionistas que desean impulsar proyectos con propósito.",
    },
    {
      icono: "Globe",
      titulo: "Ayuda Mutua Global",
      texto:
        "Una red de apoyo entre empresarios cristianos de Cuba y de otros países.",
    },
    {
      icono: "HeartHandshake",
      titulo: "Desarrollo Espiritual",
      texto:
        "Crecimiento en fe, carácter y principios del Reino aplicados al negocio y al servicio.",
    },
    {
      icono: "Network",
      titulo: "Alianzas Estratégicas",
      texto:
        "Encuentros, desayunos, talleres y colaboraciones con líderes e instituciones afines.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*                          TU CAMINO EN LA COMUNIDAD                         */
/* -------------------------------------------------------------------------- */

export const camino = {
  titulo: "Tu camino en la comunidad",
  pasos: [
    {
      step: "Paso 1",
      title: "Conecta",
      content:
        "Únete a la comunidad y comparte tu historia, tu visión de negocio y tu deseo de servir.",
      image: img("photo-1557734864-c78b6dfef1b1", 1400),
    },
    {
      step: "Paso 2",
      title: "Fórmate",
      content:
        "Participa en capacitaciones, mentorías y encuentros con otros empresarios del Reino.",
      image: img("photo-1524178232363-1fb2b075b655", 1400),
    },
    {
      step: "Paso 3",
      title: "Multiplica",
      content:
        "Impulsa proyectos, apoya iglesias y expande la red de impacto en Cuba y el mundo.",
      image: img("photo-1778864875183-9a89ea0ac26f", 1400),
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*                                   VALORES                                  */
/* -------------------------------------------------------------------------- */

export const valores = {
  seccion: "06",
  etiqueta: "Valores",
  titulo: "Nuestra identidad se sostiene sobre estos pilares",
  items: [
    "Fe",
    "Integridad",
    "Excelencia",
    "Colaboración",
    "Lealtad y compromiso",
    "Compasión",
    "Innovación",
    "Responsabilidad social",
    "Servicio",
    "Mayordomía",
  ],
};

/* -------------------------------------------------------------------------- */
/*                                  PROGRAMAS                                 */
/* -------------------------------------------------------------------------- */

export const programas = {
  seccion: "07",
  etiqueta: "Programas",
  titulo: "Lo que ofrecemos",
  items: [
    {
      id: "eventos",
      titulo: "Eventos de capacitación y networking",
      texto:
        "Talleres, seminarios, cumbres y conferencias con contenido bíblico y práctico.",
      imagen: fotoLausanneEvento,
      alt: "Encuentro del Movimiento Lausanne, México",
    },
    {
      id: "proyectos",
      titulo: "Proyectos sociales y misioneros",
      texto:
        "Iniciativas que fortalecen comunidades, apoyan iglesias y generan impacto sostenible.",
      imagen: fotoReunionEmpresarios,
      alt: "Reunión de empresarios cristianos al aire libre",
    },
    {
      id: "plataforma",
      titulo: "Plataforma digital",
      texto:
        "Espacios online para conectar, formar, compartir recursos y expandir el alcance de la misión.",
      imagen: img("photo-1553877522-43269d4ea984", 1200),
      alt: "Personas trabajando con ordenadores portátiles",
    },
    {
      id: "mentoria",
      titulo: "Mentoría y acompañamiento",
      texto:
        "Apoyo a emprendedores y pequeños empresarios que necesitan guía real para avanzar.",
      imagen: fotoLausanneMentoria,
      alt: "Mentoría entre empresarios en el encuentro de Lausanne, México",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*                              IMPACTO EN CUBA                               */
/* -------------------------------------------------------------------------- */

export const impacto = {
  seccion: "08",
  etiqueta: "Impacto en Cuba",
  titulo: {
    inicio: "Dónde queremos hacer",
    fin: "diferencia.",
  },
  tagline: ["No solo hablamos de la misión", "la sostenemos cada día"],
  pills: ["Iglesia local", "Formación", "Comunidad"],
  barra: "Cada donación y cada nuevo miembro amplía esta red de impacto.",
  pie: "Sirviendo donde la necesidad es grande",
  bandaImagen: img("photo-1568322445389-495f4a7d20d4", 2000),
  bandaAlt: "El Capitolio de La Habana al atardecer",
  areas: [
    {
      nombre: "Fortalecimiento de iglesias locales",
      imagen: img("photo-1570786032462-2efc3ca8fccd", 1200),
      alt: "Congregación con las manos levantadas en adoración",
    },
    {
      nombre: "Formación de emprendedores cristianos",
      imagen: img("photo-1646579886135-068c73800308", 1200),
      alt: "Formador dando una clase a un grupo de alumnos",
    },
    {
      nombre: "Apoyo a líderes, pastores y plantadores",
      imagen: img("photo-1603719916327-8c86ba5bebba", 1200),
      alt: "Encuentro comunitario con muchos asistentes reunidos",
    },
    {
      nombre: "Desarrollo de proyectos comunitarios",
      imagen: img("photo-1760992003987-efc5259bcfbf", 1200),
      alt: "Vecinos conversando en un mercado comunitario",
    },
    {
      nombre: "Red de ayuda entre Cuba y el mundo",
      imagen: fotoHabanaCumbre2,
      alt: "Cumbre Mundial de Liderazgo en La Habana, Cuba",
    },
    {
      nombre: "Recursos para educación y crecimiento",
      imagen: img("photo-1522071820081-009f0129c71c", 1200),
      alt: "Grupo de personas estudiando juntas con ordenadores",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*                                    ÚNETE                                   */
/* -------------------------------------------------------------------------- */

export const unete = {
  seccion: "09",
  etiqueta: "Únete",
  titulo: "Suma tu vida, tu experiencia o tu empresa a esta misión",
  parrafo:
    "Si eres empresario, emprendedor, líder o alguien que quiere servir con propósito, este es tu lugar. No buscamos espectadores: buscamos personas dispuestas a construir, aportar y multiplicar impacto.",
  ctaPrimario: { label: "Unirme a la comunidad", href: "#formulario" },
  ctaSecundario: { label: "Conocer programas", href: "#programas" },
  imagen: fotoMasAllaDelExito,
  imagenAlt: "Empresarios cristianos compartiendo en el encuentro Más Allá del Éxito",
  formulario: {
    titulo: "Formulario de contacto",
    nota: "Te responderemos al correo que nos dejes.",
    campos: {
      nombre: "Nombre completo",
      lugar: "País / Ciudad",
      email: "Correo electrónico",
      telefono: "Teléfono",
      interes: "¿Quieres unirte, donar o colaborar como mentor?",
      mensaje: "Mensaje",
    },
    opciones: [
      "Quiero unirme a la comunidad",
      "Quiero donar",
      "Quiero colaborar como mentor",
      "Quiero proponer una alianza",
    ],
    boton: "Enviar solicitud",
    exito:
      "¡Gracias! Hemos abierto tu correo con la solicitud lista para enviar. Si no se abrió, escríbenos a",
  },
};

/* -------------------------------------------------------------------------- */
/*                                 DONACIONES                                 */
/* -------------------------------------------------------------------------- */

export const donaciones = {
  seccion: "10",
  etiqueta: "Donaciones",
  titulo: "Tu donación sostiene esta misión",
  parrafo:
    "Tu apoyo ayuda a financiar formación, eventos, recursos digitales, proyectos sociales y acompañamiento para emprendedores y comunidades en Cuba.",
  subtitulo: "Tu aporte puede convertirse en:",
  items: [
    "Capacitación para nuevos líderes",
    "Apoyo a proyectos misioneros",
    "Recursos para eventos y encuentros",
    "Ayuda a comunidades con mayores necesidades",
    "Expansión de la red de empresarios cristianos",
  ],
  ctaPrimario: { label: "Donar ahora", href: "#formulario" },
  ctaSecundario: { label: "Ver formas de apoyo", href: "#formas-de-apoyo" },
  imagen: img("photo-1586726370832-3440a511e479", 1200),
  imagenAlt: "Dos manos que se acercan para ayudarse",
  otrasFormas: {
    titulo: "Otras formas de apoyo",
    items: [
      { icono: "Landmark", label: "Transferencia bancaria" },
      { icono: "Wallet", label: "PayPal" },
      { icono: "CalendarDays", label: "Patrocinio de eventos" },
      { icono: "Handshake", label: "Alianzas estratégicas" },
      { icono: "Users", label: "Mentoría voluntaria" },
    ],
  },
} as const;

/* -------------------------------------------------------------------------- */
/*                              CIERRE Y FOOTER                               */
/* -------------------------------------------------------------------------- */

export const cierre = {
  titulo: "Emprendiendo para el Reino es más que una organización",
  subtitulo: "Es una respuesta. Es una red. Es una misión.",
  parrafo:
    "Ayúdanos a formar empresarios cristianos, fortalecer iglesias y llevar esperanza donde más se necesita.",
  boton: { label: "Quiero ser parte", href: "#unete" },
  imagen: img("photo-1438232992991-995b7058bbb3", 2000),
  imagenAlt: "Mano levantada en adoración durante un servicio",
};

export const footer = {
  descripcion:
    "Empresarios y emprendedores cristianos unidos para impactar Cuba y el mundo.",
  columnas: [
    {
      titulo: "Navegación",
      links: navLinks.slice(1, 5),
    },
    {
      titulo: "Participa",
      links: navLinks.slice(5),
    },
  ],
};
