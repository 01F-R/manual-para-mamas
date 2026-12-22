import type {
  AllergyGuideItem,
  BabyAgeRange,
  EmergencySign,
  PeruEmergencyContact,
  RecipeItem,
  TipItem,
} from "@/types";
import { getBabyAgeLabel } from "@/lib/pricing";

export const RECIPES_DATA: RecipeItem[] = [
  {
    id: "rec-0-3",
    title: "Guía de lactancia a libre demanda y banco casero seguro",
    ageRange: "0-3",
    ageLabel: "0 a 3 meses",
    prepTime: "5 min",
    category: "Lactancia exclusiva",
    ingredients: [
      "Leche materna o fórmula indicada por tu pediatra (sin agua ni infusiones adicionales)",
      "Envases de vidrio o bolsas libres de BPA esterilizadas",
    ],
    steps: [
      "Lava tus manos con agua y jabón antes de extraer o preparar tomas.",
      "Ofrece pecho a libre demanda observando señales tempranas de hambre (búsqueda, llevarse manitos a la boca).",
      "Si almacenas leche materna, rotula siempre fecha y hora; consérvala refrigerada al fondo (no en la puerta).",
    ],
    nutritionTip:
      "Entre 0 y 6 meses la Organización Mundial de la Salud recomienda lactancia exclusiva; no se requieren jugos ni agüitas.",
  },
  {
    id: "rec-3-6",
    title: "Preparación para la alimentación complementaria (señales de madurez)",
    ageRange: "3-6",
    ageLabel: "3 a 6 meses",
    prepTime: "10 min",
    category: "Transición segura",
    ingredients: [
      "Silla estable con buen soporte de espalda",
      "Cuchara de silicona suave de punta redondeada",
      "Recipiente pequeño libre de BPA",
    ],
    steps: [
      "Hasta cumplir 6 meses mantén leche materna o fórmula exclusiva.",
      "Observa con tu pediatra si ya sostiene bien la cabeza, se sienta con apoyo mínimo y pierde el reflejo de extrusión.",
      "Organiza en tu Calendario IA los controles previos al mes 6 para validar el inicio de sólidos.",
    ],
    nutritionTip:
      "Nunca fuerces sólidos antes de los 6 meses sin indicación pediátrica expresa.",
  },
  {
    id: "rec-6-9-a",
    title: "Puré suave de zapallo loche, papa amarilla y sangrecita",
    ageRange: "6-9",
    ageLabel: "6 a 9 meses",
    prepTime: "20 min",
    category: "Rica en hierro",
    ingredients: [
      "1/2 taza de zapallo loche en cubos",
      "1/2 papa amarilla pelada",
      "2 cucharadas de sangrecita de pollo bien cocida",
      "1 cucharadita de aceite de oliva o vegetal",
    ],
    steps: [
      "Sancocha el zapallo y la papa al vapor o en poca agua hasta que estén muy suaves.",
      "Aplasta con tenedor formando un puré espeso (sin sal ni azúcar).",
      "Integra la sangrecita cocida y triturada junto con el chorrito de aceite al servir tibio.",
    ],
    nutritionTip:
      "La sangrecita aporta hierro hemo de alta absorción, clave en Perú para prevenir anemia infantil desde los 6 meses.",
    allergenNote: "Libre de alérgenos frecuentes. Introduce un alimento nuevo a la vez por 2 a 3 días.",
  },
  {
    id: "rec-6-9-b",
    title: "Papilla tibia de camote naranja y palta cremosa",
    ageRange: "6-9",
    ageLabel: "6 a 9 meses",
    prepTime: "15 min",
    category: "Energía saludable",
    ingredients: [
      "1/2 camote naranja pequeño",
      "2 cucharadas de palta fuerte madura",
      "1 cucharadita de leche materna o agua hervida tibia (para ajustar textura)",
    ],
    steps: [
      "Cocina el camote al vapor hasta que ceda fácilmente al tenedor.",
      "Chanca el camote y mezcla con la palta fresca recién aplastada.",
      "Verifica la temperatura en el dorso de tu muñeca antes de ofrecer.",
    ],
    nutritionTip:
      "Grasas saludables de la palta ayudan al desarrollo cerebral y facilitan la digestión.",
  },
  {
    id: "rec-9-12",
    title: "Guisito machacado de quinua, pollo deshilachado y zanahoria",
    ageRange: "9-12",
    ageLabel: "9 a 12 meses",
    prepTime: "25 min",
    category: "Texturas progresivas",
    ingredients: [
      "3 cucharadas de quinua blanca bien lavada",
      "30 g de pechuga de pollo sancochada sin piel",
      "1/3 de zanahoria rallada o picada fina",
      "1 pizca de orégano seco (sin sal)",
    ],
    steps: [
      "Lava la quinua bajo el caño frotando suavemente hasta que no salga espuma.",
      "Cocina la quinua junto con la zanahoria hasta que el grano abra por completo.",
      "Agrega el pollo finamente picado o deshilachado para estimular la masticación.",
    ],
    nutritionTip:
      "Entre los 9 y 12 meses el bebé pasa de purés lisos a texturas aplastadas y picados blandos.",
  },
  {
    id: "rec-12-18",
    title: "Tortilla blanda de avena, plátano de seda y huevo bien cocido",
    ageRange: "12-18",
    ageLabel: "12 a 18 meses",
    prepTime: "12 min",
    category: "Desayuno / Lonchera",
    ingredients: [
      "1 huevo entero fresco",
      "1/2 plátano de seda maduro aplastado",
      "2 cucharadas de avena en hojuelas finas",
      "Gotitas de aceite para la sartén antiadherente",
    ],
    steps: [
      "Bate bien el huevo con el plátano aplastado y la avena.",
      "Cocina en sartén a fuego bajo tapado 3 minutos por lado hasta cuajar completamente.",
      "Corta en tiras del tamaño de un dedo para que practique comer solo.",
    ],
    nutritionTip:
      "Aporta colina, energía y fibra sin necesidad de azúcar añadida.",
    allergenNote: "Contiene huevo (alérgeno común). Ofrecer solo si ya fue tolerado previamente.",
  },
  {
    id: "rec-18-24",
    title: "Bolitas suaves de camote, ajonjolí tostado y pollo",
    ageRange: "18-24",
    ageLabel: "18 a 24 meses",
    prepTime: "20 min",
    category: "Snack autónomo",
    ingredients: [
      "1 taza de puré espeso de camote o papa amarilla",
      "2 cucharadas de pollo deshilachado muy fino",
      "1 cucharadita de pasta o ajonjolí molido",
    ],
    steps: [
      "Mezcla el puré tibio con el pollo y el ajonjolí molido.",
      "Forma bolitas pequeñas y aplástalas ligeramente en medallones suaves.",
      "Dora brevemente en sartén o airfryer y sirve tibio.",
    ],
    nutritionTip:
      "A los 18-24 meses puedes compartir la mesa familiar reduciendo sal, frituras y azúcares.",
    allergenNote: "Contiene sésamo/ajonjolí. Evitar si hay antecedente alérgico sin evaluación médica.",
  },
];

export const CONSEJOS_DATA: TipItem[] = [
  {
    id: "tip-1",
    title: "Cómo preparar tus 3 preguntas clave antes del pediatra",
    ageRange: "todas",
    category: "Organización",
    summary:
      "Llegar a consulta con notas claras evita olvidar dudas importantes cuando el bebé llora o se inquieta.",
    bullets: [
      "Anota cambios de sueño, pañales o apetito con fecha exacta.",
      "Toma foto si aparece un sarpullido pasajero para mostrarla en consulta.",
      "Usa el Calendario IA para pasar las indicaciones médicas a recordatorios semanales.",
    ],
  },
  {
    id: "tip-2",
    title: "Sueño seguro del lactante (0 a 12 meses)",
    ageRange: "0-3",
    category: "Prevención",
    summary:
      "Pequeños hábitos nocturnos reducen riesgos mientras toda la familia descansa mejor.",
    bullets: [
      "Acuesta siempre a tu bebé boca arriba sobre un colchón firme.",
      "Mantén la cuna despejada: sin almohadas, peluches ni frazadas sueltas.",
      "Evita el sobreabrigo; revisa su pecho o nuca para saber si tiene calor.",
    ],
  },
  {
    id: "tip-3",
    title: "Cuidar tu salud mental como mamá joven",
    ageRange: "todas",
    category: "Bienestar emocional",
    summary:
      "Pedir ayuda y conversar con otras mamás de tu edad reduce la sensación de aislamiento.",
    bullets: [
      "Date al menos 20 minutos diarios de pausa mientras alguien de confianza apoya.",
      "Participa en la Comunidad o en un Café entre mamás sin temor a ser juzgada.",
      "Si sientes tristeza persistente o agotamiento extremo, conversa con un profesional de salud.",
    ],
  },
  {
    id: "tip-4",
    title: "Regla de los 3 días al probar alimentos nuevos",
    ageRange: "6-9",
    category: "Alimentación segura",
    summary:
      "Introducir alimentos de forma ordenada te ayuda a identificar tolerancia y posibles alergias.",
    bullets: [
      "Ofrece el alimento nuevo durante la mañana o almuerzo para observar reacciones de día.",
      "No mezcles dos alérgenos nuevos (ej. huevo y pescado) el mismo día.",
      "Registra cualquier roncha, vómito o hinchazón y consulta con tu pediatra.",
    ],
  },
];

export const EMERGENCY_TRAFFIC_LIGHT: EmergencySign[] = [
  {
    id: "sem-rojo",
    level: "rojo",
    levelLabel: "ROJO · Emergencia inmediata",
    title: "Acude a Emergencias o llama al SAMU (106) / Bomberos (116) de inmediato",
    symptoms: [
      "Dificultad para respirar (se le hunden las costillas, aleteo nasal o respira muy rápido)",
      "Coloración azulada o morada en labios, lengua o uñas",
      "Hinchazón súbita de labios, párpados o lengua tras comer o tomar algo",
      "Convulsiones, pérdida de conciencia o bebé que no despierta con estímulos",
      "Fiebre mayor a 38 °C en bebés menores de 3 meses",
    ],
    action: "No esperes ni uses remedios caseros. Llama al 106 (SAMU) o acude al establecimiento de salud más cercano.",
  },
  {
    id: "sem-ambar",
    level: "ambar",
    levelLabel: "ÁMBAR · Evaluación médica prioritaria (hoy)",
    title: "Contacta a tu pediatra o acude a consulta el mismo día",
    symptoms: [
      "Fiebre persistente en bebés mayores de 3 meses que no baja o supera 24–48 h",
      "Vómitos repetidos o diarrea abundante con pocos pañales mojados",
      "Llanto inconsolable o irritabilidad marcada fuera de lo habitual",
      "Ronchas nuevas en la piel sin dificultad respiratoria",
    ],
    action: "Comunícate con tu pediatra o llama a la Línea 113 Salud (MINSA) para orientación médica oficial.",
  },
  {
    id: "sem-verde",
    level: "verde",
    levelLabel: "VERDE · Seguimiento en casa y control",
    title: "Observación tranquila y registro para tu próximo control",
    symptoms: [
      "Bebé activo, sonríe o responde bien, come y moja pañales con normalidad",
      "Congestión nasal leve sin fiebre ni esfuerzo al respirar",
      "Dudas cotidianas de rutina, horarios o introducción gradual de recetas",
    ],
    action: "Anota tus observaciones en el Calendario IA o pregunta al Asistente de orientación para ordenar tus dudas.",
  },
];

export const COMMON_ALLERGIES: AllergyGuideItem[] = [
  {
    id: "alg-huevo",
    allergen: "Huevo (clara y yema)",
    whenToIntroduce: "Desde los 6 meses, siempre bien cocido (nunca crudo ni tibio).",
    watchFor: "Ronchas alrededor de la boca, enrojecimiento generalizado o vómitos dentro de las primeras 2 horas.",
    emergencyAction: "Suspende el alimento, lava suavemente la carita y consulta con pediatría; si hay hinchazón o ahogo, ve a emergencias.",
  },
  {
    id: "alg-leche",
    allergen: "Proteína de leche de vaca (APLV)",
    whenToIntroduce: "Leche entera líquida recién desde los 12 meses (derivados suaves como yogur natural según pediatra).",
    watchFor: "Cólicos intensos, deposiciones con moco o hilos de sangre, eccema o ronchas.",
    emergencyAction: "Registra los síntomas con foto y consulta al pediatra antes de retirar o cambiar fórmulas.",
  },
  {
    id: "alg-mani",
    allergen: "Maní y frutos secos",
    whenToIntroduce: "Solo en pasta muy diluida o polvo fino (nunca enteros por riesgo de atragantamiento).",
    watchFor: "Urticaria, tos repentina, hinchazón facial o decaimiento.",
    emergencyAction: "Si hay signos respiratorios o hinchazón de labios, llama inmediatamente al SAMU 106.",
  },
  {
    id: "alg-pescado",
    allergen: "Pescado y mariscos",
    whenToIntroduce: "Pescado fresco bien cocido y desmenuzado verificando ausencia total de espinas (desde 6–9 meses).",
    watchFor: "Picazón, enrojecimiento o vómitos tras la ingesta.",
    emergencyAction: "Evalúa gravedad con el semáforo de alarma y acude a atención médica.",
  },
];

export const PERU_EMERGENCY_CONTACTS: PeruEmergencyContact[] = [
  {
    id: "pe-samu",
    name: "SAMU (Ambulancia MINSA)",
    number: "106",
    description: "Atención médica de urgencias y emergencias prehospitalarias gratuita.",
    available: "24 horas · Todo Lima y regiones con cobertura",
  },
  {
    id: "pe-bomberos",
    name: "Bomberos Voluntarios del Perú",
    number: "116",
    description: "Emergencias médicas, rescates, atragantamientos graves e incendios.",
    available: "24 horas · Línea gratuita nacional",
  },
  {
    id: "pe-113",
    name: "Línea 113 Salud (MINSA)",
    number: "113",
    description: "Orientación médica telefónica gratuita en pediatría, nutrición y salud mental.",
    available: "24 horas · Opción 3 orientación médica",
  },
  {
    id: "pe-pnp",
    name: "Policía Nacional del Perú",
    number: "105",
    description: "Emergencias de seguridad ciudadana y apoyo inmediato.",
    available: "24 horas · Línea gratuita nacional",
  },
];

function extractExplicitAgeFromQuestion(
  q: string
): { range: BabyAgeRange; label: string } | null {
  const monthsMatch = q.match(/\b(\d{1,2})\s*(mes|meses)\b/i);
  if (monthsMatch) {
    const months = Number(monthsMatch[1]);
    const label = `${months} ${months === 1 ? "mes" : "meses"}`;
    if (months <= 3) return { range: "0-3", label };
    if (months < 6) return { range: "3-6", label };
    if (months < 9) return { range: "6-9", label };
    if (months < 12) return { range: "9-12", label };
    if (months < 18) return { range: "12-18", label };
    return { range: "18-24", label };
  }

  const yearsMatch = q.match(/\b(1|2)\s*(año|años)\b/i);
  if (yearsMatch) {
    const years = Number(yearsMatch[1]);
    const label = `${years} ${years === 1 ? "año" : "años"}`;
    return { range: years === 1 ? "12-18" : "18-24", label };
  }

  return null;
}

function isOffTopicQuestion(q: string): boolean {
  const offTopicPatterns = [
    /qu[eé]\s+d[ií]a\s+es/,
    /qu[eé]\s+hora\s+es/,
    /\b(clima|pron[oó]stico|lluvia|temperatura\s+de\s+hoy)\b/,
    /\b(f[uú]tbol|partido|gol|mundial|champions|alianza|universitario)\b/,
    /\b(bitcoin|cripto|d[oó]lar|bolsa\s+de\s+valores)\b/,
    /\b(capital\s+de|presidente|elecciones|congreso)\b/,
    /\b(chiste|pel[ií]cula|netflix|videojuego|canci[oó]n)\b/,
    /cu[aá]nto\s+es\s+\d+/,
  ];

  const hasMaternityContext =
    /\b(beb[eé]|bebe|hij[oa]|mam[aá]|mama|leche|lactancia|papilla|pediatra|pañal|siesta|sueño|fiebre|vacuna|alergia|comida|receta|mes|meses|año|años|control|consulta)\b/.test(
      q
    );

  if (hasMaternityContext) return false;
  return offTopicPatterns.some((pattern) => pattern.test(q));
}

export function generateContextualAiReply(
  question: string,
  profileAgeRange: BabyAgeRange
): { reply: string; countsTowardLimit: boolean } {
  const q = question.toLowerCase();

  if (isOffTopicQuestion(q)) {
    return {
      reply:
        "Soy tu asistente orientativo de Manual para Mamás y solo puedo ayudarte con temas de maternidad, cuidado infantil, nutrición, rutinas de sueño o preparación de preguntas para tu pediatra. Esta consulta no se descontó de tu límite diario.",
      countsTowardLimit: false,
    };
  }

  const explicitAge = extractExplicitAgeFromQuestion(q);
  const effectiveRange = explicitAge ? explicitAge.range : profileAgeRange;
  const ageText = explicitAge
    ? explicitAge.label
    : getBabyAgeLabel(profileAgeRange);

  if (
    q.includes("fiebre") ||
    q.includes("ahogo") ||
    q.includes("respira") ||
    q.includes("convulsi") ||
    q.includes("sangre") ||
    q.includes("hinchaz")
  ) {
    return {
      reply: `Entiendo tu preocupación (${ageText}). Como asistente orientativo, no realizo diagnósticos médicos. Si tu bebé presenta fiebre alta (especialmente si es menor de 3 meses), dificultad para respirar, hinchazón o decaimiento marcado, acude de inmediato a Emergencias o llama gratis al SAMU 106 / Bomberos 116. Para orientarte mejor en una consulta segura, revisa la pestaña "Consejos y Emergencias".`,
      countsTowardLimit: true,
    };
  }

  if (
    q.includes("papilla") ||
    q.includes("comer") ||
    q.includes("receta") ||
    q.includes("comida") ||
    q.includes("alergia") ||
    q.includes("huevo") ||
    q.includes("alimenta") ||
    q.includes("sólido") ||
    q.includes("solido")
  ) {
    if (effectiveRange === "0-3" || effectiveRange === "3-6") {
      return {
        reply: `Para la etapa de ${ageText}, la recomendación general es mantener lactancia materna o fórmula exclusiva hasta los 6 meses cumplidos (salvo indicación directa de tu pediatra). Puedes ir preparando tus preguntas de alimentación para el control del 6.º mes y guardar esa cita en tu Calendario IA.`,
        countsTowardLimit: true,
      };
    }
    return {
      reply: `Para un bebé de ${ageText}, es ideal ofrecer alimentos naturales sin sal ni azúcar añadida, priorizando hierro (como sangrecita, hígado o menestras bien tamizadas) y probando un alimento nuevo por vez. Te recomiendo revisar la pestaña "Recetas" y validar cualquier sospecha de alergia con tu pediatra.`,
      countsTowardLimit: true,
    };
  }

  if (
    q.includes("sueño") ||
    q.includes("dormir") ||
    q.includes("despierta") ||
    q.includes("siesta") ||
    q.includes("rutina")
  ) {
    return {
      reply: `En la etapa de ${ageText}, los despertares y cambios de rutina son frecuentes. Ayuda mucho mantener señales predecibles antes de dormir (luz tenue, baño tibio, voz suave) y recordar las pautas de sueño seguro (boca arriba y cuna despejada). Si quieres ordenar los horarios de siestas y comidas de la semana, puedes usar el "Calendario IA".`,
      countsTowardLimit: true,
    };
  }

  return {
    reply: `Gracias por tu consulta para la etapa de ${ageText}. Para aprovechar mejor tu próximo control pediátrico, te sugiero anotar: 1) desde cuándo notas este cambio, 2) cómo están su apetito y pañales, y 3) tus 2 dudas principales. Recuerda que esta orientación no reemplaza una consulta médica ni modifica indicaciones profesionales.`,
    countsTowardLimit: true,
  };
}
