import type { CalendarBlock, CalendarDay, CalendarFocusOption } from "@/types";

const DAYS: CalendarDay[] = ["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"];

export const INITIAL_CALENDAR_BLOCKS: CalendarBlock[] = [
  {
    id: "ex-1",
    day: "Lun",
    time: "08:00",
    title: "Recordatorio familiar",
    category: "Recordatorio",
    source: "ejemplo",
  },
  {
    id: "ex-2",
    day: "Lun",
    time: "12:00",
    title: "Nota del especialista",
    category: "Especialista",
    source: "ejemplo",
  },
  {
    id: "ex-3",
    day: "Mar",
    time: "09:00",
    title: "Revisar pendientes",
    category: "Recordatorio",
    source: "ejemplo",
  },
  {
    id: "ex-4",
    day: "Mie",
    time: "08:00",
    title: "Registro personal",
    category: "Rutina",
    source: "ejemplo",
  },
  {
    id: "ex-5",
    day: "Jue",
    time: "15:00",
    title: "Preparar consulta",
    category: "Especialista",
    source: "ejemplo",
  },
  {
    id: "ex-6",
    day: "Vie",
    time: "08:00",
    title: "Recordatorio familiar",
    category: "Recordatorio",
    source: "ejemplo",
  },
  {
    id: "ex-7",
    day: "Sab",
    time: "10:00",
    title: "Revisar notas",
    category: "Rutina",
    source: "ejemplo",
  },
  {
    id: "ex-8",
    day: "Dom",
    time: "Libre",
    title: "Tiempo en familia",
    category: "Tiempo libre",
    source: "ejemplo",
  },
];

function detectCategory(
  phrase: string,
  focus: CalendarFocusOption
): CalendarBlock["category"] {
  const lower = phrase.toLowerCase();
  if (
    lower.includes("pediatra") ||
    lower.includes("control") ||
    lower.includes("vacuna") ||
    lower.includes("especialista") ||
    lower.includes("hierro") ||
    focus === "Indicaciones del especialista"
  ) {
    return "Especialista";
  }
  if (
    lower.includes("siesta") ||
    lower.includes("comida") ||
    lower.includes("papilla") ||
    lower.includes("baño") ||
    lower.includes("sueño") ||
    focus === "Rutina de sueño y alimentación"
  ) {
    return "Rutina";
  }
  if (lower.includes("descanso") || lower.includes("paseo") || lower.includes("familia")) {
    return "Tiempo libre";
  }
  return "Recordatorio";
}

function extractTime(phrase: string, fallbackIndex: number): string {
  const match = phrase.match(/\b([01]?\d|2[0-3]):([0-5]\d)\b/);
  if (match) {
    return `${match[1].padStart(2, "0")}:${match[2]}`;
  }
  const defaultHours = ["08:30", "10:30", "13:00", "16:30", "19:00"];
  return defaultHours[fallbackIndex % defaultHours.length];
}

export function parseNotesToCalendarBlocks(
  rawNotes: string,
  focus: CalendarFocusOption
): CalendarBlock[] {
  const cleanedLines = rawNotes
    .split(/[\n.;]+/)
    .map((line) => line.trim())
    .filter((line) => line.length >= 4);

  if (cleanedLines.length === 0) {
    return [
      {
        id: `ia-${Date.now()}-1`,
        day: "Lun",
        time: "09:00",
        title: `Seguimiento: ${focus}`,
        category: "Recordatorio",
        source: "ia",
      },
      {
        id: `ia-${Date.now()}-2`,
        day: "Mie",
        time: "15:00",
        title: "Preparar preguntas para control",
        category: "Especialista",
        source: "ia",
      },
      {
        id: `ia-${Date.now()}-3`,
        day: "Vie",
        time: "10:00",
        title: "Revisar avances de la semana",
        category: "Rutina",
        source: "ia",
      },
    ];
  }

  return cleanedLines.slice(0, 7).map((line, index) => {
    const day = DAYS[index % DAYS.length];
    const compactTitle =
      line.length > 42 ? `${line.slice(0, 39).trim()}...` : line;

    return {
      id: `ia-${Date.now()}-${index}`,
      day,
      time: extractTime(line, index),
      title: compactTitle.charAt(0).toUpperCase() + compactTitle.slice(1),
      category: detectCategory(line, focus),
      source: "ia",
    };
  });
}
