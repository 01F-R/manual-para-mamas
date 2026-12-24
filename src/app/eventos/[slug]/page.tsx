"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Baby,
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { SafetyGuard } from "@/components/layout/SafetyGuard";
import { useAppContext } from "@/context/AppContext";
import { getEventBySlug } from "@/data/events";
import { calculateTicketTotals, formatPEN } from "@/lib/pricing";
import type { TicketBooking } from "@/types";

export default function EventoDetallePage() {
  const params = useParams<{ slug: string }>();
  const { user, juryMode, bookMeetingTicket } = useAppContext();

  const event = useMemo(() => getEventBySlug(params.slug), [params.slug]);

  const [quantity, setQuantity] = useState(1);
  const [includeChildcare, setIncludeChildcare] = useState(false);
  const [attendeeName, setAttendeeName] = useState(user?.name ?? "");
  const [attendeeEmail, setAttendeeEmail] = useState(user?.email ?? "");
  const [paymentMethod, setPaymentMethod] =
    useState<TicketBooking["paymentMethod"]>("Yape / Plin");
  const [confirmedBooking, setConfirmedBooking] =
    useState<TicketBooking | null>(null);

  if (!event) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-16 text-center">
          <h1 className="text-2xl font-extrabold text-slate-900">
            Experiencia no encontrada
          </h1>
          <Link
            href="/comunidad"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F27D63] px-5 py-2.5 text-xs font-bold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a Comunidad
          </Link>
        </main>
      </div>
    );
  }

  const calc = calculateTicketTotals(event, quantity, includeChildcare);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const booking = bookMeetingTicket({
      event,
      attendeeName: attendeeName.trim() || user?.name || "Laura",
      attendeeEmail:
        attendeeEmail.trim() || user?.email || "laura@manualparamamas.pe",
      quantity,
      includeChildcare,
      paymentMethod,
    });
    setConfirmedBooking(booking);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <SafetyGuard>
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
          <Link
            href="/comunidad"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a Comunidad y experiencias
          </Link>

          {/* Hero del Meeting */}
          <section className="mt-4 rounded-[2rem] border border-rose-100 bg-gradient-to-r from-[#fdeee8] via-[#faf4fc] to-[#eef8f6] p-6 shadow-xs sm:p-9">
            <span className="inline-flex rounded-full bg-white px-3 py-1 text-[11px] font-bold tracking-wider text-rose-700 uppercase shadow-2xs">
              {event.categoryLabel}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              {event.title}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
              {event.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#F27D63]" />
                {event.nextDate} · {event.duration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#F27D63]" />
                {event.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-[#F27D63]" />
                Capacidad: {event.capacity}
              </span>
            </div>
          </section>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Columna izquierda: Qué incluye + Nota de seguridad + Bloque Modo Jurado */}
            <div className="space-y-6 lg:col-span-7">
              <section className="rounded-3xl border border-slate-100 bg-white/95 p-6 shadow-xs">
                <h2 className="text-xl font-extrabold text-slate-900">
                  ¿Qué incluye?
                </h2>
                <ul className="mt-4 space-y-3">
                  {event.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-slate-800">
                  <strong className="font-bold text-amber-900">
                    Protocolo de seguridad:
                  </strong>{" "}
                  {event.safetyNote}
                </div>
              </section>

              {/* BLOQUE EXCLUSIVO MODO JURADO / FINANZAS */}
              {juryMode && (
                <section className="rounded-3xl border-2 border-purple-300 bg-purple-50/90 p-6 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-purple-800 uppercase">
                    <BriefcaseBusiness className="h-4 w-4" />
                    Modo Jurado Hult Prize · Finanzas del Evento
                  </div>
                  <h3 className="mt-1 text-lg font-extrabold text-slate-900">
                    Desglose de comisiones y rentabilidad ({event.title})
                  </h3>

                  {event.costBreakdown.hasOfficialBreakdown ? (
                    <>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl bg-white p-3.5 text-xs">
                          <p className="text-slate-600">
                            Comisión de pasarela por persona
                          </p>
                          <p className="mt-1 text-lg font-extrabold text-purple-800">
                            {formatPEN(event.costBreakdown.paymentFeePerPerson ?? 0)}
                          </p>
                        </div>
                        <div className="rounded-2xl bg-white p-3.5 text-xs">
                          <p className="text-slate-600">
                            Catering + materiales por persona
                          </p>
                          <p className="mt-1 text-lg font-extrabold text-slate-900">
                            {formatPEN(
                              (event.costBreakdown.cateringPerPerson ?? 0) +
                                (event.costBreakdown.materialsPerPerson ?? 0)
                            )}
                          </p>
                        </div>
                        <div className="rounded-2xl bg-white p-3.5 text-xs">
                          <p className="text-slate-600">
                            Local, coordinación / invitada (fijo)
                          </p>
                          <p className="mt-1 text-lg font-extrabold text-slate-900">
                            {formatPEN(event.costBreakdown.fixedCosts ?? 0)}
                          </p>
                        </div>
                        <div className="rounded-2xl bg-emerald-50 p-3.5 text-xs">
                          <p className="text-emerald-800">
                            Excedente proyectado del evento
                          </p>
                          <p className="mt-1 text-lg font-extrabold text-emerald-700">
                            {formatPEN(event.costBreakdown.projectedNetResult ?? 0)}
                          </p>
                          {event.costBreakdown.marginPercent !== undefined && (
                            <p className="mt-0.5 text-[11px] font-bold text-emerald-800">
                              Margen: {event.costBreakdown.marginPercent.toFixed(2)}%
                              {event.costBreakdown.breakEvenTickets
                                ? ` · Punto de equilibrio: ${event.costBreakdown.breakEvenTickets} entradas`
                                : ""}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 rounded-2xl bg-white p-4 text-xs text-slate-700">
                        <p className="font-bold text-slate-900">
                          Desglose financiero oficial (base{" "}
                          {event.costBreakdown.estimatedAttendance ?? 25} asistentes):
                        </p>
                        <p className="mt-1">
                          Ingresos proyectados:{" "}
                          <strong>
                            {formatPEN(event.costBreakdown.projectedRevenue ?? 0)}
                          </strong>{" "}
                          · Costos totales:{" "}
                          <strong>
                            {formatPEN(event.costBreakdown.projectedCosts ?? 0)}
                          </strong>{" "}
                          · Excedente:{" "}
                          <strong className="text-emerald-700">
                            {formatPEN(
                              event.costBreakdown.projectedNetResult ?? 0
                            )}
                          </strong>
                        </p>
                        {event.costBreakdown.cateringNote && (
                          <p className="mt-1.5 rounded-xl bg-amber-50 px-3 py-1.5 text-[11px] font-medium text-amber-900">
                            {event.costBreakdown.cateringNote}
                          </p>
                        )}
                        <p className="mt-1.5 text-purple-800">
                          En esta reserva ({quantity} entrada/s): comisión de
                          pago {formatPEN(calc.gatewayFeeTotal)} · margen tras
                          costos variables{" "}
                          {formatPEN(calc.grossMarginAfterVariable)}.
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="mt-3 rounded-2xl bg-white p-4 text-xs text-slate-700">
                      {event.costBreakdown.notes}
                    </div>
                  )}
                </section>
              )}
            </div>

            {/* Columna derecha: Checkout limpio para la mamá */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-rose-100 bg-white/95 p-6 shadow-sm">
                {confirmedBooking ? (
                  <div className="text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h2 className="mt-4 text-xl font-extrabold text-slate-900">
                      ¡Reserva confirmada!
                    </h2>
                    <p className="mt-1 text-xs text-slate-600">
                      Código de entrada:{" "}
                      <strong className="text-slate-900">
                        {confirmedBooking.ticketCode}
                      </strong>
                    </p>

                    <div className="mt-5 space-y-2 rounded-2xl bg-slate-50 p-4 text-left text-xs text-slate-700">
                      <p>
                        <strong>Experiencia:</strong>{" "}
                        {confirmedBooking.eventTitle}
                      </p>
                      <p>
                        <strong>Asistente:</strong>{" "}
                        {confirmedBooking.attendeeName}
                      </p>
                      <p>
                        <strong>Entradas:</strong> {confirmedBooking.quantity}
                      </p>
                      <p>
                        <strong>Zona de cuidado infantil:</strong>{" "}
                        {confirmedBooking.includeChildcare
                          ? "Sí (incluida)"
                          : "No"}
                      </p>
                      <p>
                        <strong>Total pagado ({confirmedBooking.paymentMethod}):</strong>{" "}
                        <span className="font-extrabold text-slate-900">
                          {formatPEN(confirmedBooking.totalPaid)}
                        </span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setConfirmedBooking(null)}
                      className="mt-5 w-full rounded-full border border-slate-200 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50"
                    >
                      Hacer otra reserva
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCheckout} className="space-y-4">
                    <div>
                      <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                        Entrada por persona
                      </span>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="text-3xl font-extrabold text-slate-900">
                          {formatPEN(event.pricePerPerson)}
                        </span>
                        <span className="text-xs text-slate-600">
                          · {event.format}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-800">
                          Cantidad de entradas
                        </label>
                        <select
                          value={quantity}
                          onChange={(e) => setQuantity(Number(e.target.value))}
                          className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                        >
                          {[1, 2, 3, 4].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "mamá" : "mamás"}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-800">
                          Medio de pago
                        </label>
                        <select
                          value={paymentMethod}
                          onChange={(e) =>
                            setPaymentMethod(
                              e.target.value as TicketBooking["paymentMethod"]
                            )
                          }
                          className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                        >
                          <option value="Yape / Plin">Yape / Plin</option>
                          <option value="Tarjeta">Tarjeta</option>
                        </select>
                      </div>
                    </div>

                    {/* Opción adicional de cuidado infantil */}
                    <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-purple-100 bg-purple-50/60 p-3.5 text-xs">
                      <input
                        type="checkbox"
                        checked={includeChildcare}
                        onChange={(e) => setIncludeChildcare(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-purple-600"
                      />
                      <div>
                        <p className="flex items-center gap-1.5 font-bold text-slate-900">
                          <Baby className="h-4 w-4 text-purple-700" />
                          Agregar zona de cuidado de bebés (+{" "}
                          {formatPEN(event.childcareAddonPrice)} c/u)
                        </p>
                        <p className="mt-0.5 text-slate-700">
                          Precio aparte. Cuidadoras calificadas dentro del mismo
                          local con registro de ingreso y salida.
                        </p>
                      </div>
                    </label>

                    <div>
                      <label className="block text-xs font-bold text-slate-800">
                        Tu nombre completo
                      </label>
                      <input
                        type="text"
                        required
                        value={attendeeName}
                        onChange={(e) => setAttendeeName(e.target.value)}
                        placeholder="Ej. Laura Pérez"
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#F27D63]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-800">
                        Correo para enviarte tu pase
                      </label>
                      <input
                        type="email"
                        required
                        value={attendeeEmail}
                        onChange={(e) => setAttendeeEmail(e.target.value)}
                        placeholder="nombre@correo.com"
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#F27D63]"
                      />
                    </div>

                    <div className="space-y-1.5 rounded-2xl bg-slate-50 p-4 text-xs">
                      <div className="flex justify-between text-slate-700">
                        <span>
                          Entradas ({quantity} × {formatPEN(event.pricePerPerson)})
                        </span>
                        <span>{formatPEN(calc.ticketSubtotal)}</span>
                      </div>
                      {includeChildcare && (
                        <div className="flex justify-between text-slate-700">
                          <span>Zona de cuidado infantil</span>
                          <span>{formatPEN(calc.childcareTotal)}</span>
                        </div>
                      )}
                      <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-extrabold text-slate-900">
                        <span>Total a pagar</span>
                        <span>{formatPEN(calc.totalPaid)}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F27D63] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#e4684d]"
                    >
                      <Sparkles className="h-4 w-4" />
                      Confirmar entrada ahora
                    </button>

                    <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-600">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                      Pasarela simulada MVP · Sin cobro real
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </main>
      </SafetyGuard>
    </div>
  );
}
