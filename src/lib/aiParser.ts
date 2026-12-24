import { RECIPES_DATA } from "@/data/safety";
import type {
  BabyAgeRange,
  CalendarBlock,
  CalendarDay,
  CalendarFocusOption,
} from "@/types";

const DAYS: CalendarDay[] = ["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"];
const TIME_SLOTS = ["08:30", "12:30", "16:30", "19:00"];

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

const WEEKLY_REMINDERS: Array<{
  day: CalendarDay;
  time: string;
  title: string;
  category: CalendarBlock["category"];
}> = [
  { day: "Lun", time: "08:30", title: "Higiene bucal", category: "Rutina" },
  { day: "Mar", time: "16:30", title: "Pausa para hidratarte", category: "Rutina" },
  {
    day: "Mie",
    time: "08:30",
    title: "Anotar dudas para el control CRED",
    category: "Especialista",
  },
  { day: "Jue", time: "19:00", title: "Higiene bucal", category: "Rutina" },
  {
    day: "Vie",
    time: "16:30",
    title: "Revisar insumos para las compras",
    category: "Recordatorio",
  },
  { day: "Sab", time: "08:30", title: "Pausa para hidratarte", category: "Rutina" },
  {
    day: "Dom",
    time: "08:30",
    title: "Planificar compras y batch cooking",
    category: "Rutina",
  },
];

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function detectCategory(
  phrase: string,
  focus: CalendarFocusOption
): CalendarBlock["category"] {
  const lower = normalizeText(phrase);
  if (
    /\b(pediatra|control|cred|vacuna|especialista|consulta)\b/.test(lower) ||
    focus === "Indicaciones del especialista"
  ) {
    return "Especialista";
  }
  if (
    /\b(siest\w*|comida\w*|papilla\w*|pure|aliment\w*|bano|sueno|hidrat\w*|higiene)\b/.test(
      lower
    ) ||
    focus === "Rutina de sueño y alimentación"
  ) {
    return "Rutina";
  }
  if (/\b(descanso|paseo|familia)\b/.test(lower)) {
    return "Tiempo libre";
  }
  return "Recordatorio";
}

function extractTime(phrase: string, fallbackIndex: number): string {
  const match = phrase.match(/\b([01]?\d|2[0-3]):([0-5]\d)\b/);
  if (match) {
    return `${match[1].padStart(2, "0")}:${match[2]}`;
  }
  return TIME_SLOTS[fallbackIndex % TIME_SLOTS.length];
}

function compactTitle(title: string): string {
  const trimmed = title.trim().replace(/\s+/g, " ");
  if (trimmed.length <= 56) return trimmed;

  const words = trimmed.split(" ");
  let compact = "";
  for (const word of words) {
    const next = compact ? `${compact} ${word}` : word;
    if (next.length > 53) break;
    compact = next;
  }
  return compact ? `${compact}…` : `${words[0]}…`;
}

function createBlock(
  id: string,
  day: CalendarDay,
  time: string,
  title: string,
  category: CalendarBlock["category"]
): CalendarBlock {
  return {
    id,
    day,
    time,
    title: compactTitle(title),
    category,
    source: "ia",
  };
}

function hasMealIntent(notes: string): boolean {
  return /\b(comida|comidas|menu|menus|alimentacion|papilla|pure|receta|desayuno|almuerzo|cena)\b/.test(
    normalizeText(notes)
  );
}

function isGenericWeekRequest(notes: string): boolean {
  const normalized = normalizeText(notes.trim());
  return (
    normalized.length <= 45 &&
    (normalized.length === 0 ||
      /\b(semana|organiza|organizar|rutina|planifica|comidas|menu)\b/.test(
        normalized
      ))
  );
}

function getApprovedRecipe(ageRange: BabyAgeRange | undefined, index: number) {
  if (!ageRange || ageRange === "0-3" || ageRange === "3-6") return undefined;
  const recipes = RECIPES_DATA.filter(
    (recipe) => recipe.ageRange === ageRange && recipe.category !== "Transición segura"
  );
  if (recipes.length === 0) return undefined;

  const ironRich = recipes.filter((recipe) => recipe.category === "Rica en hierro");
  const options = [...ironRich, ...recipes.filter((recipe) => !ironRich.includes(recipe))];
  return options[index % options.length];
}

function getDaySegments(
  notes: string
): Array<{ day: CalendarDay; text: string }> {
  const dayPattern =
    /\b(lunes|martes|mares|miercoles|miércoles|jueves|viernes|sabado|sábado|domingo)\b/gi;
  const matches: Array<{ index: number; end: number; day: CalendarDay }> = [];
  let match: RegExpExecArray | null;

  while ((match = dayPattern.exec(notes)) !== null) {
    const normalizedDay = normalizeText(match[1]);
    const day =
      normalizedDay === "lunes"
        ? "Lun"
        : normalizedDay === "martes" || normalizedDay === "mares"
        ? "Mar"
        : normalizedDay === "miercoles"
        ? "Mie"
        : normalizedDay === "jueves"
        ? "Jue"
        : normalizedDay === "viernes"
        ? "Vie"
        : normalizedDay === "sabado"
        ? "Sab"
        : "Dom";
    matches.push({ index: match.index, end: dayPattern.lastIndex, day });
  }

  const segments = matches.map((current, index) => ({
    day: current.day,
    text: notes.slice(current.end, matches[index + 1]?.index ?? notes.length),
  }));
  if (matches.length > 0 && notes.slice(0, matches[0].index).trim()) {
    segments[0].text = `${notes.slice(0, matches[0].index)} ${segments[0].text}`;
  }

  return segments
    .map(({ day, text }) => ({
      day,
      text: text.replace(/^[\s:,-]+|[\s,.-]+$/g, "").trim(),
    }))
    .filter(({ text }) => text.length >= 3);
}

function getUnassignedNotes(notes: string): string[] {
  return notes
    .split(/[\n.;!?]+/)
    .map((line) => line.trim())
    .filter((line) => line.length >= 4);
}

function createWeeklyBlocks(
  ageRange: BabyAgeRange | undefined,
  includeMeals: boolean,
  idPrefix: string
): CalendarBlock[] {
  const blocks = WEEKLY_REMINDERS.map((reminder, index) =>
    createBlock(
      `${idPrefix}-reminder-${index}`,
      reminder.day,
      reminder.time,
      reminder.title,
      reminder.category
    )
  );

  if (includeMeals) {
    DAYS.slice(0, 6).forEach((day, index) => {
      const recipe = getApprovedRecipe(ageRange, index);
      if (recipe) {
        blocks.push(
          createBlock(
            `${idPrefix}-meal-${index}`,
            day,
            "12:30",
            recipe.title,
            "Comida aprobada"
          )
        );
      } else {
        blocks.push(
          createBlock(
            `${idPrefix}-meal-${index}`,
            day,
            "12:30",
            "Seguir pauta de alimentación vigente",
            "Rutina"
          )
        );
      }
    });
  }
  return blocks;
}

export function parseNotesToCalendarBlocks(
  rawNotes: string,
  focus: CalendarFocusOption,
  babyAgeRange?: BabyAgeRange
): CalendarBlock[] {
  const idPrefix = `ia-${Date.now()}`;
  const notes = rawNotes.trim();
  const mealIntent = hasMealIntent(notes);
  const genericWeek = isGenericWeekRequest(notes);
  const blocks = createWeeklyBlocks(
    babyAgeRange,
    mealIntent || genericWeek,
    idPrefix
  );
  const segments = getDaySegments(notes);
  const customBlocks: CalendarBlock[] = [];

  if (segments.length > 0) {
    const dayIndexes = new Map<CalendarDay, number>();
    segments.forEach(({ day, text }) => {
      const eventIndex = dayIndexes.get(day) ?? 0;
      dayIndexes.set(day, eventIndex + 1);
      customBlocks.push(
        createBlock(
          `${idPrefix}-custom-${customBlocks.length}`,
          day,
          extractTime(text, eventIndex),
          text,
          detectCategory(text, focus)
        )
      );
    });
  } else if (!genericWeek) {
    getUnassignedNotes(notes).forEach((text, index) => {
      customBlocks.push(
        createBlock(
          `${idPrefix}-custom-${index}`,
          DAYS[index % DAYS.length],
          extractTime(text, index),
          text,
          detectCategory(text, focus)
        )
      );
    });
  }

  return [...blocks, ...customBlocks];
}
