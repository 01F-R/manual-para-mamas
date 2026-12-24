import type { ForumPost } from "@/types";

export const WHATSAPP_OFFICIAL_CHANNEL = {
  title: "Canal oficial de WhatsApp",
  description:
    "Canal de difusión para anunciar reuniones: fecha, día, hora y lugar. Los teléfonos de las participantes nunca se exponen entre sí.",
  url: "#canal-whatsapp-oficial",
};

export const INITIAL_FORUM_POSTS: ForumPost[] = [
  {
    id: "post-1",
    authorName: "Mariana P.",
    authorGroup: "Mamás que trabajan · 25–40 años",
    timeAgo: "Hace 20 min",
    category: "Conversación",
    title: "¿Cómo reducen la carga mental entre el trabajo y el pediatra?",
    content:
      "Entre reuniones de oficina y llevar la casa sola, siento que la cabeza no descansa. Estoy centralizando dudas y controles en un solo lugar antes de cada cita. ¿Qué rutina les funciona?",
    likes: 18,
    likedByMe: false,
    comments: [
      {
        id: "c-101",
        authorName: "Valeria S.",
        timeAgo: "Hace 12 min",
        content:
          "Yo dejo los pendientes de la semana en el Calendario IA el domingo por la noche; me ahorra muchísimo tiempo mental.",
      },
      {
        id: "c-102",
        authorName: "Camila T.",
        timeAgo: "Hace 5 min",
        content:
          "Llevar máximo 3 preguntas clave basadas en guías oficiales hace que la consulta sea súper puntual y tranquila.",
      },
    ],
  },
  {
    id: "post-2",
    authorName: "Andrea R.",
    authorGroup: "Red de mamás independientes",
    timeAgo: "Hace 1 h",
    category: "Conversación",
    title: "Separar una mañana al mes para mí cambió mi semana ♡",
    content:
      "Como mamá soltera profesional a veces postergo mi descanso por completo. Ir al último brunch me permitió conversar con mujeres en mi misma etapa y recargar energía.",
    likes: 34,
    likedByMe: false,
    comments: [
      {
        id: "c-201",
        authorName: "Lucía M.",
        timeAgo: "Hace 40 min",
        content:
          "Totalmente. Nos vemos en el próximo Meeting con especialistas para seguir resolviendo dudas con respaldo real.",
      },
    ],
  },
  {
    id: "post-3",
    authorName: "Equipo Manual para Mamás",
    authorGroup: "Moderación y privacidad",
    timeAgo: "Hoy",
    category: "Moderación",
    title: "Recordatorio de convivencia y protección de datos",
    content:
      "Compartimos experiencias, no diagnósticos ni dosis. Evita publicar datos sensibles de tu bebé, teléfonos o direcciones. Para decisiones clínicas, consulta siempre a tu pediatra.",
    likes: 47,
    likedByMe: false,
    comments: [],
  },
  {
    id: "post-4",
    authorName: "Sofía G.",
    authorGroup: "Nutrición 6 a 9 meses",
    timeAgo: "Hace 3 h",
    category: "Consejo",
    title: "Organizar papillas con hierro (sangrecita y zapallo loche) para la semana",
    content:
      "Trabajo en horario completo y me ayuda dejar listas las bases sin sal ni azúcar el domingo, siguiendo las guías INS/MINSA. ¿Qué combinaciones prácticas recomiendan?",
    likes: 23,
    likedByMe: false,
    comments: [
      {
        id: "c-401",
        authorName: "Elena V.",
        timeAgo: "Hace 2 h",
        content:
          "Camote naranja con palta fuerte nos resuelve los almuerzos rápidos en minutos.",
      },
    ],
  },
];
