import type { BabyAgeRange, MeetingEvent } from "@/types";

export const BABY_AGE_OPTIONS: { value: BabyAgeRange; label: string }[] = [
  { value: "0-3", label: "0 a 3 meses" },
  { value: "3-6", label: "3 a 6 meses" },
  { value: "6-9", label: "6 a 9 meses" },
  { value: "9-12", label: "9 a 12 meses" },
  { value: "12-18", label: "12 a 18 meses" },
  { value: "18-24", label: "18 a 24 meses" },
];

export function getBabyAgeLabel(age: BabyAgeRange): string {
  return BABY_AGE_OPTIONS.find((item) => item.value === age)?.label ?? "6 a 9 meses";
}

export function formatPEN(amount: number): string {
  return `S/. ${amount.toFixed(2)}`;
}

export interface TicketCalculation {
  ticketSubtotal: number;
  childcareTotal: number;
  totalPaid: number;
  gatewayFeeTotal: number;
  variableCostTotal: number;
  grossMarginAfterVariable: number;
}

export function calculateTicketTotals(
  event: MeetingEvent,
  quantity: number,
  includeChildcare: boolean
): TicketCalculation {
  const safeQty = Math.max(1, quantity);
  const ticketSubtotal = event.pricePerPerson * safeQty;
  const childcareTotal = includeChildcare ? event.childcareAddonPrice * safeQty : 0;
  const totalPaid = ticketSubtotal + childcareTotal;

  const feePerPerson = event.costBreakdown.paymentFeePerPerson ?? 0;
  const catering = event.costBreakdown.cateringPerPerson ?? 0;
  const materials = event.costBreakdown.materialsPerPerson ?? 0;

  const gatewayFeeTotal = feePerPerson * safeQty;
  const variableCostTotal = (catering + materials + feePerPerson) * safeQty;
  const grossMarginAfterVariable = ticketSubtotal - variableCostTotal;

  return {
    ticketSubtotal,
    childcareTotal,
    totalPaid,
    gatewayFeeTotal,
    variableCostTotal,
    grossMarginAfterVariable,
  };
}
