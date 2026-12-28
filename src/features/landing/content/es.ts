import type { LandingContent } from "../types";

export const es: LandingContent = {
  meta: {
    title: "Veinshot | Consultora de software",
    description:
      "Veinshot es una consultora de software. Nos traes un problema y te entregamos la solución funcionando, con precio fijo y por escrito.",
    ogImage: "/og-es.png",
    ogAlt: "Veinshot, consultora de software. Directo a la vena.",
  },
  brand: {
    homeLabel: "Veinshot, inicio",
    tagline: "Consultora de software, 100% remota, en español e inglés.",
    email: {
      label: "hello@veinshot.com",
      href: "mailto:hello@veinshot.com",
    },
  },
  nav: {
    label: "Principal",
    footerLabel: "Pie de página",
    localeLabel: "Idioma",
    skipLabel: "Saltar al contenido",
    items: [
      { label: "Soluciones", href: "#solutions" },
      { label: "Proyectos", href: "#work" },
      { label: "Proceso", href: "#process" },
      { label: "Preguntas", href: "#questions" },
    ],
  },
  cta: { label: "Cuéntanos tu proyecto", href: "#contact" },
  hero: {
    headline: ["Directo", "a la", "vena."],
    lead: "Veinshot es una consultora de software. Nos traes un problema y te entregamos la solución funcionando, con precio fijo y por escrito.",
  },
  solutions: {
    headline: "¿Qué te duele?",
    lead: "Cuatro problemas que resolvemos.",
    items: [
      {
        id: "mvp",
        pain: "Tengo la idea, falta construirla",
        offer: "Un MVP en cuatro a seis semanas",
        description:
          "Un objetivo, un alcance cerrado y una fecha. Terminas con un producto que funciona.",
      },
      {
        id: "product",
        pain: "Necesito el producto completo",
        offer: "Producto web de punta a punta",
        description:
          "Diseñamos y construimos tu producto, desde la arquitectura hasta el despliegue, con el stack que el problema pida.",
      },
      {
        id: "ai",
        pain: "Mi equipo repite todo a mano",
        offer: "IA dentro de tus procesos",
        description:
          "Conectamos modelos de lenguaje a lo que ya usas: agentes, búsqueda sobre tus datos y automatización.",
      },
      {
        id: "rescue",
        pain: "Nadie se atreve a tocar el código",
        offer: "Auditoría y rescate de código",
        description:
          "Revisamos arquitectura, rendimiento y deuda técnica. Recibes un informe y un plan, y podemos ejecutarlo.",
      },
    ],
  },
  work: {
    headline: "Proyectos",
    lead: "Productos propios y proyectos en equipo, cada uno con la etapa en la que está. El siguiente puede ser el tuyo.",
    projects: [
      {
        id: "tcaps",
        name: "Tcaps",
        description: "Convierte fotos y mensajes en una página para regalar, con enlace y QR.",
        stage: "Disponible en tcaps.app",
        href: "https://tcaps.app/es",
        mediaAlt:
          "Un regalo hecho con Tcaps: un proyector ilumina una pantalla con fotos de una playa mientras corre la cinta",
      },
      {
        id: "chatbot",
        name: "Financial Chatbot",
        description:
          "Responde preguntas sobre empresas del NASDAQ y cita el informe anual en el que se basa.",
        stage: "En desarrollo, proyecto de equipo en AnyoneAI",
        mediaAlt:
          "Ilustración: una respuesta del chatbot enlazada con la frase del informe anual que la respalda",
      },
      {
        id: "visa",
        name: "Citas de visa",
        description:
          "Vigila la agenda y adelanta tu cita cuando aparece una fecha que cumple tus condiciones.",
        stage: "En desarrollo, servicio independiente",
        mediaAlt: "Ilustración: una cita pasa de junio a abril",
      },
      {
        id: "novaris",
        name: "Novaris News",
        description:
          "Radio web con dos boletines de noticias al día, narrados por IA y con sus fuentes.",
        stage: "En desarrollo",
        mediaAlt: "Ilustración: dos boletines de audio, a las 8:00 y a las 18:00",
      },
      {
        id: "ruvia",
        name: "Ruvia",
        description:
          "Viajes en moto, con una app para el pasajero y otra para el conductor.",
        stage: "Prototipo",
        mediaAlt: "Ilustración: una moto recorre la ruta de un viaje en el mapa",
      },
    ],
    yours: {
      name: "El tuyo",
      description: "Cuéntanos qué necesitas y te enviamos alcance, plazo y precio.",
    },
    note: "Los dibujos representan proyectos en desarrollo o en prototipo. Citas de visa es un servicio independiente, sin relación con el gobierno de EE. UU.",
    film: { play: "Reproducir video", pause: "Pausar video" },
    months: ["Abril", "Junio"],
  },
  agreement: {
    figure: "100%",
    claim: "del código es tuyo",
    detail:
      "Te quedas con el código y la documentación. Puedes seguir con nosotros, con tu equipo o con otro proveedor.",
    terms: [
      { headline: "1 precio", description: "Fijo y por escrito. Lo conoces antes de empezar." },
      { headline: "Cada semana", description: "Software funcionando que puedes probar." },
      { headline: "1 mes", description: "Soporte incluido después de la entrega." },
    ],
  },
  process: {
    headline: "Proceso",
    steps: [
      {
        name: "Ingreso",
        description:
          "Nos cuentas el problema. Preguntamos por objetivos, restricciones y presupuesto antes de proponer nada.",
      },
      {
        name: "Receta",
        description:
          "Recibes un alcance por escrito: qué se construye, cuánto tarda y cuánto cuesta. Empezamos cuando lo apruebas.",
      },
      {
        name: "Tratamiento",
        description:
          "Trabajamos en ciclos cortos. Cada semana tienes software funcionando que puedes probar.",
      },
      {
        name: "Alta",
        description: "Recibes el código y la documentación. Ahí empieza tu mes de soporte.",
      },
    ],
  },
  questions: {
    headline: "Preguntas",
    lead: "Franccesco Jaimes lidera Veinshot y dirige cada proyecto, desde la primera conversación hasta la entrega. Trabajamos 100% en remoto, en español e inglés.",
    items: [
      {
        question: "¿Cómo cotizan los proyectos?",
        answer:
          "Con un precio fijo para un alcance por escrito. No publicamos tarifas porque el costo depende de lo que haya que construir. Primero hacemos unas preguntas y después recibes una sola cifra.",
      },
      {
        question: "¿Qué pasa si el alcance cambia a mitad del proyecto?",
        answer:
          "Lo acordado se entrega al precio acordado. Las ideas nuevas se definen y se cotizan aparte.",
      },
      {
        question: "¿Trabajan con equipos existentes?",
        answer:
          "Sí. Podemos hacernos cargo de todo o sumarnos a tu equipo, en tu repositorio y con tu proceso.",
      },
      {
        question: "¿Qué pasa después de la entrega?",
        answer:
          "Durante el mes de soporte, si algo que escribimos falla, lo arreglamos. El mantenimiento posterior va en un contrato aparte.",
      },
      {
        question: "¿Hay un tamaño mínimo de proyecto?",
        answer: "No. Un proyecto pequeño también tiene alcance por escrito y precio fijo.",
      },
    ],
  },
  contact: {
    headline: ["Cuéntanos", "dónde duele."],
    lead: "Describe el problema en un correo. Te haremos unas preguntas y recibirás el alcance, el plazo y el precio fijo por escrito.",
    action: {
      label: "Escríbenos un correo",
      href: "mailto:hello@veinshot.com?subject=Tengo%20un%20proyecto",
    },
  },
  notFound: {
    headline: "Línea plana.",
    lead: "Esta página no existe, o no entró en el alcance.",
    action: { label: "Volver al inicio", href: "/es" },
  },
};
