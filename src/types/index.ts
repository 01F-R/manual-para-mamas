export type BabyAgeRange = "0-3" | "3-6" | "6-9" | "9-12" | "12-18" | "18-24";

export interface MomUser {
  id: string;
  name: string;
  email: string;
  babyAgeRange: BabyAgeRange;
  acceptedSafetyCommitment: boolean;
  hasCalendarSubscription: boolean;
  createdAt: string;
}

export type MeetingCategory = "madres" | "especialistas" | "influencer";

export interface MeetingCostBreakdown {
  cateringPerPerson?: number;
  materialsPerPerson?: number;
  paymentFeePerPerson?: number;
  fixedCosts?: number;
  estimatedAttendance?: number;
  projectedCosts?: number;
  projectedRevenue?: number;
  projectedNetResult?: number;
  marginPercent?: number;
  breakEvenTickets?: number;
  cateringNote?: string;
  hasOfficialBreakdown: boolean;
  notes?: string;
}

export interface MeetingEvent {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: MeetingCategory;
  categoryLabel: string;
  pricePerPerson: number;
  childcareAddonPrice: number;
  duration: string;
  format: "Presencial" | "Online / Presencial";
  capacity: string;
  nextDate: string;
  shortDay: string;
  shortMonth: string;
  location: string;
  description: string;
  includes: string[];
  safetyNote: string;
  badge?: string;
  costBreakdown: MeetingCostBreakdown;
}

export interface TicketBooking {
  id: string;
  eventSlug: string;
  eventTitle: string;
  attendeeName: string;
  attendeeEmail: string;
  quantity: number;
  includeChildcare: boolean;
  ticketSubtotal: number;
  childcareTotal: number;
  totalPaid: number;
  paymentMethod: "Yape / Plin" | "Tarjeta";
  bookedAt: string;
  ticketCode: string;
}

export interface ForumComment {
  id: string;
  authorName: string;
  timeAgo: string;
  content: string;
}

export interface ForumPost {
  id: string;
  authorName: string;
  authorGroup: string;
  timeAgo: string;
  category: "Conversación" | "Moderación" | "Consejo";
  title: string;
  content: string;
  likes: number;
  likedByMe?: boolean;
  comments: ForumComment[];
  reported?: boolean;
}

export interface RecipeItem {
  id: string;
  title: string;
  ageRange: BabyAgeRange;
  ageLabel: string;
  prepTime: string;
  category: string;
  ingredients: string[];
  steps: string[];
  nutritionTip: string;
  allergenNote?: string;
}

export interface TipItem {
  id: string;
  title: string;
  ageRange: BabyAgeRange | "todas";
  category: string;
  summary: string;
  bullets: string[];
}

export interface EmergencySign {
  id: string;
  level: "rojo" | "ambar" | "verde";
  levelLabel: string;
  title: string;
  symptoms: string[];
  action: string;
}

export interface AllergyGuideItem {
  id: string;
  allergen: string;
  whenToIntroduce: string;
  watchFor: string;
  emergencyAction: string;
}

export interface PeruEmergencyContact {
  id: string;
  name: string;
  number: string;
  description: string;
  available: string;
}

export type AiTriageLevel =
  | "rojo"
  | "amarillo"
  | "verde"
  | "bloqueado"
  | "offtopic";

export interface AiChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  disclaimerIncluded?: boolean;
  triageLevel?: AiTriageLevel;
  suggestedRecipeTitle?: string;
}

export type CalendarDay = "Lun" | "Mar" | "Mie" | "Jue" | "Vie" | "Sab" | "Dom";

export type CalendarFocusOption =
  | "Recordatorios y horarios"
  | "Indicaciones del especialista"
  | "Rutina de sueño y alimentación";

export interface CalendarBlock {
  id: string;
  day: CalendarDay;
  time: string;
  title: string;
  category:
    | "Comida aprobada"
    | "Rutina"
    | "Especialista"
    | "Recordatorio"
    | "Tiempo libre";
  source: "ejemplo" | "ia";
  completed?: boolean;
}

export interface SafetyPolicy {
  number: string;
  title: string;
  summary: string;
  details: string;
}
