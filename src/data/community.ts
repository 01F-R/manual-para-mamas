import type { ForumPost } from "@/types";

export const WHATSAPP_OFFICIAL_CHANNEL = {
  title: "Canal oficial de WhatsApp",
  description:
    "Canal de difusión para anunciar reuniones: fecha, día, hora y lugar. Los teléfonos de las participantes no se muestran entre sí.",
  url: "#canal-whatsapp-oficial",
};

export const INITIAL_FORUM_POSTS: ForumPost[] = [
  {
    id: "post-1",
    authorName: "Mariana P.",
    authorGroup: "Primeras experiencias",
    timeAgo: "Hace 20 min",
    category: "Conversación",
    title: "¿Cómo se organizan cuando tienen muchas dudas?",
    content:
      "Estoy empezando a ordenar mis preguntas para conversarlas en el siguiente control. ¿Tienen algún método que les funcione?",
    likes: 14,
    likedByMe: false,
    comments: [
      {
        id: "c-101",
        authorName: "Valeria S.",
        timeAgo: "Hace 12 min",
        content:
          "Yo anoto todo en notas del celular durante la semana y luego lo ordeno con el Calendario IA antes de ir al pediatra.",
      },
      {
        id: "c-102",
        authorName: "Camila T.",
        timeAgo: "Hace 5 min",
        content:
          "Llevar 3 preguntas clave por escrito me quitó muchísimo estrés en la consulta.",
      },
    ],
  },
  {
    id: "post-2",
    authorName: "Andrea R.",
    authorGroup: "Apoyo entre mamás",
    timeAgo: "Hace 1 h",
    category: "Conversación",
    title: "Pequeños logros de esta semana ♡",
    content:
      "Hoy me di un momento para mí y quería compartirlo. A veces también necesitamos recordar que nuestro bienestar importa.",
    likes: 28,
    likedByMe: false,
    comments: [
      {
        id: "c-201",
        authorName: "Lucía M.",
        timeAgo: "Hace 40 min",
        content:
          "¡Qué necesario! Nos vemos en el próximo Café entre mamás para seguir recargando energía.",
      },
    ],
  },
  {
    id: "post-3",
    authorName: "Equipo Manual para Mamás",
    authorGroup: "Moderación",
    timeAgo: "Hoy",
    category: "Moderación",
    title: "Recordatorio de convivencia",
    content:
      "Compartimos experiencias, no diagnósticos. Para decisiones sobre la salud de tu bebé, consulta siempre con un profesional.",
    likes: 41,
    likedByMe: false,
    comments: [],
  },
  {
    id: "post-4",
    authorName: "Sofía G.",
    authorGroup: "Mamás 6 a 9 meses",
    timeAgo: "Hace 3 h",
    category: "Consejo",
    title: "Inicio de papillas con quinua y zapallo loche",
    content:
      "Mi bebé de 7 meses aceptó súper bien el puré tibio de zapallo con un poquito de quinua lavada y bien cocida. ¿Qué combinaciones probaron ustedes?",
    likes: 19,
    likedByMe: false,
    comments: [
      {
        id: "c-401",
        authorName: "Elena V.",
        timeAgo: "Hace 2 h",
        content:
          "Camote amarillo aplastado con palta nos funcionó genial en esa etapa.",
      },
    ],
  },
];
