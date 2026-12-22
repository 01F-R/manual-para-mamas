import type { SafetyPolicy } from "@/types";

export const SAFETY_COMMITMENTS = [
  {
    title: "Tu información te pertenece",
    description:
      "Comparte solo lo necesario. Evita publicar documentos, direcciones o teléfonos.",
  },
  {
    title: "Respeto y moderación",
    description:
      "Compartimos experiencias, no diagnósticos. No se permite acoso ni publicidad engañosa.",
  },
  {
    title: "IA con límites claros",
    description:
      "El calendario organiza tus indicaciones, las consultas de IA tienen un límite de tres al día.",
  },
  {
    title: "Puedes reportar contenido",
    description:
      "Podrás reportar publicaciones o perfiles que incumplan las reglas de comunidad.",
  },
];

export const SAFETY_POLICIES_DATA: SafetyPolicy[] = [
  {
    number: "01",
    title: "Privacidad y datos personales",
    summary:
      "Solicitar solo los datos necesarios y explicar cómo se recopilan, usan, conservan y eliminan.",
    details:
      "Nunca publicamos tu teléfono en grupos ni compartimos tus datos personales con otras asistentes sin consentimiento explícito.",
  },
  {
    number: "02",
    title: "Contenido confiable",
    summary:
      "Indicar autoría, fecha de revisión y fuentes. Diferenciar experiencias de información profesional.",
    details:
      "Las recetas y consejos muestran rangos de edad orientativos y distinguen claramente testimonios de comunidad frente a pautas profesionales.",
  },
  {
    number: "03",
    title: "Límites de la IA",
    summary:
      "No diagnostica, prescribe ni reemplaza a profesionales. Consultas limitadas a tres por día.",
    details:
      "El Chat IA (3 consultas diarias gratuitas) y el Calendario IA (5 usos gratuitos, luego S/. 12.90/mes) sirven solo para orientación y organización.",
  },
  {
    number: "04",
    title: "Convivencia y moderación",
    summary:
      "No se permite acoso, discriminación, diagnósticos entre usuarias ni publicidad encubierta.",
    details:
      "Nuestro equipo modera el foro para cuidar un entorno respetuoso entre mamás jóvenes de 15 a 26 años.",
  },
  {
    number: "05",
    title: "Seguridad en encuentros",
    summary:
      "Eventos grupales con anfitrionas identificadas, reglas visibles y canales para reportar incidentes.",
    details:
      "Los meetings presenciales se realizan en locales verificados con aforo controlado y anfitriona responsable durante toda la experiencia.",
  },
  {
    number: "06",
    title: "Cuidado infantil",
    summary:
      "Personal calificado, protocolos de ingreso/salida, registro y consentimiento de madres o tutores.",
    details:
      "El servicio de cuidado de bebés es opcional (precio aparte) y exige que la madre permanezca dentro del local durante todo el encuentro.",
  },
  {
    number: "07",
    title: "Publicidad transparente",
    summary:
      "Identificar patrocinios y enlaces afiliados. La publicidad no condiciona las recomendaciones de salud.",
    details:
      "Cualquier marca auspiciadora en meetings o en nuestro futuro podcast se señala de forma visible y transparente.",
  },
  {
    number: "08",
    title: "Atención de reportes",
    summary:
      "Permitir bloquear y reportar. Definir un proceso de revisión y respuesta por moderación.",
    details:
      "Cada publicación en Comunidad cuenta con un botón directo para reportar contenido inapropiado y activar revisión inmediata.",
  },
];
