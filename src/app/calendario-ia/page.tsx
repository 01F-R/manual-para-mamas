"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import {
  BriefcaseBusiness,
  Calendar,
  CheckCircle2,
  Check,
  Lock,
  Plus,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { SafetyGuard } from "@/components/layout/SafetyGuard";
import { useAppContext } from "@/context/AppContext";
import { SUBSCRIPTION_METRICS } from "@/data/events";
import { formatPEN } from "@/lib/pricing";
import type { CalendarBlock, CalendarDay, CalendarFocusOption } from "@/types";

const WEEK_DAYS: CalendarDay[] = [
  "Lun",
  "Mar",
  "Mie",
  "Jue",
  "Vie",
  "Sab",
  "Dom",
];

const FOCUS_OPTIONS: CalendarFocusOption[] = [
  "Recordatorios y horarios",
  "Indicaciones del especialista",
  "Rutina de sueño y alimentación",
];

const CONFETTI_COLORS = ["#F27D63", "#2E6F65", "#8B6CE8", "#F59E0B", "#FBCFE8"];

export default function CalendarioIaPage() {
  const {
    user,
    juryMode,
    calendarFreeRemaining,
    calendarFreeLimit,
    calendarBlocks,
    generateCalendarWithAi,
    activateCalendarSubscription,
    resetCalendarToExample,
    toggleCalendarBlock,
    simulateCalendarDemoProgress,
  } = useAppContext();

  const [notes, setNotes] = useState("");
  const [focus, setFocus] = useState<CalendarFocusOption>(
    "Recordatorios y horarios"
  );
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const isSubscribed = user?.hasCalendarSubscription ?? false;
  const isBlocked = !isSubscribed && calendarFreeRemaining <= 0;
  const completedTasks = calendarBlocks.filter((block) => block.completed).length;
  const totalTasks = calendarBlocks.length;
  const progressPercent =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
  const hasHalfProgress = totalTasks > 0 && completedTasks / totalTasks >= 0.5;
  const isWeekComplete = totalTasks > 0 && completedTasks === totalTasks;
  const achievements = [
    { title: "Primer Paso", unlocked: completedTasks >= 1 },
    { title: "Mamá Organizada", unlocked: hasHalfProgress },
    { title: "Semana Imparable", unlocked: isWeekComplete },
  ];

  const handleOrganize = (e: React.FormEvent) => {
    e.preventDefault();
    const res = generateCalendarWithAi(notes, focus);
    if (!res.ok && res.requiresUpgrade) {
      setShowUpgradeModal(true);
    }
  };

  const handleToggleCalendarBlock = (
    block: CalendarBlock,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    toggleCalendarBlock(block.id);
    if (block.completed) return;

    const completesWeek =
      calendarBlocks.length > 0 &&
      calendarBlocks.every(
        (calendarBlock) =>
          calendarBlock.id === block.id || calendarBlock.completed
      );

    const origin = {
      x: e.clientX / window.innerWidth,
      y: e.clientY / window.innerHeight,
    };

    confetti({
      particleCount: 38,
      spread: 65,
      startVelocity: 28,
      gravity: 0.9,
      ticks: 180,
      scalar: 0.85,
      origin,
      colors: CONFETTI_COLORS,
      disableForReducedMotion: true,
    });

    if (completesWeek) {
      const cannonOptions = {
        particleCount: 48,
        spread: 70,
        startVelocity: 45,
        gravity: 0.55,
        ticks: 260,
        scalar: 0.9,
        colors: CONFETTI_COLORS,
        disableForReducedMotion: true,
      };
      confetti({
        ...cannonOptions,
        origin: { x: 0.1, y: 0.85 },
        angle: 60,
      });
      confetti({
        ...cannonOptions,
        origin: { x: 0.9, y: 0.85 },
        angle: 120,
      });
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <SafetyGuard>
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
          {/* Cabecera */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex rounded-full bg-rose-50 px-3 py-1 text-[11px] font-bold tracking-wider text-rose-700 uppercase">
                Organiza lo que ya conversaste con tu especialista
              </span>
              <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
                Calendarios personalizados con IA
              </h1>
              <p className="mt-1 text-sm text-slate-700">
                Convierte indicaciones y recordatorios en una rutina semanal
                fácil de consultar.
              </p>
            </div>

            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-800">
              {isSubscribed
                ? "Plan Premium Activo (S/. 12.90/mes)"
                : "Asistente organizativo · 5 usos gratis"}
            </span>
          </div>

          {/* Grilla semanal + Panel Organiza con IA */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Grilla Mi semana */}
            <section className="rounded-3xl border border-slate-100 bg-white/95 p-5 shadow-xs sm:p-6 lg:col-span-8">
              <div className="mb-5 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-emerald-950">
                      Tu avance semanal
                    </p>
                    <p className="mt-1 text-[11px] text-slate-600">
                      <span className="font-bold text-slate-800">
                        {completedTasks} / {totalTasks}
                      </span>{" "}
                      tareas completadas
                    </p>
                  </div>
                  <span className="text-xl font-extrabold text-[#2E6F65]">
                    {progressPercent}%
                  </span>
                </div>
                <div
                  className="mt-3 h-2 overflow-hidden rounded-full bg-white"
                  role="progressbar"
                  aria-label="Progreso semanal"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progressPercent}
                >
                  <div
                    className="h-full rounded-full bg-[#2E6F65] transition-all duration-700 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {achievements.map((achievement) => (
                    <span
                      key={achievement.title}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        achievement.unlocked
                          ? "bg-[#2E6F65]/10 text-[#2E6F65]"
                          : "bg-white/80 text-slate-400"
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {achievement.title}
                    </span>
                  ))}
                </div>
                {isWeekComplete && (
                  <p className="mt-3 text-[11px] font-medium text-[#2E6F65]">
                    ¡Qué gran semana! Cada pequeño paso cuenta; disfruta también
                    de tus momentos de descanso.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-[#6c46d8]" />
                  <h2 className="text-lg font-extrabold text-slate-900">
                    Mi semana
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={resetCalendarToExample}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Vista de ejemplo
                </button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
                {WEEK_DAYS.map((day) => {
                  const dayBlocks = calendarBlocks.filter((b) => b.day === day);
                  return (
                    <div
                      key={day}
                      className="flex min-h-48 flex-col rounded-2xl border border-slate-100 bg-slate-50/70 p-3"
                    >
                      <p className="border-b border-slate-200/70 pb-2 text-center text-xs font-extrabold text-slate-900">
                        {day}
                      </p>

                      <div className="mt-2.5 flex-1 space-y-2">
                        {dayBlocks.length === 0 ? (
                          <p className="pt-4 text-center text-[11px] text-slate-400">
                            Sin bloques
                          </p>
                        ) : (
                          dayBlocks.map((block) => (
                            <div
                              key={block.id}
                              className={`rounded-xl border p-2 text-[11px] shadow-2xs transition-colors ${
                                block.completed
                                  ? "border-[#2E6F65]/25 bg-[#2E6F65]/10 text-slate-600"
                                  : block.category === "Especialista"
                                  ? "border-purple-200 bg-purple-50 text-purple-950"
                                  : block.category === "Comida aprobada"
                                  ? "border-amber-200 bg-amber-50 text-amber-950"
                                  : block.category === "Rutina"
                                  ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                                  : block.category === "Tiempo libre"
                                  ? "border-sky-200 bg-sky-50 text-sky-950"
                                  : "border-rose-200 bg-rose-50/80 text-slate-900"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-1">
                                <p className="font-extrabold">{block.time}</p>
                                <button
                                  type="button"
                                  role="checkbox"
                                  aria-checked={Boolean(block.completed)}
                                  aria-label={`Marcar "${block.title}" como ${
                                    block.completed ? "pendiente" : "completada"
                                  }`}
                                  onClick={(e) => handleToggleCalendarBlock(block, e)}
                                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F65] ${
                                    block.completed
                                      ? "border-[#2E6F65] bg-[#2E6F65] text-white"
                                      : "border-slate-300 bg-white/80 text-transparent hover:border-[#2E6F65]"
                                  }`}
                                >
                                  <Check className="h-3 w-3" />
                                </button>
                              </div>
                              <p
                                className={`mt-0.5 whitespace-normal break-normal leading-snug font-medium ${
                                  block.completed ? "line-through decoration-[#2E6F65]/50" : ""
                                }`}
                              >
                                {block.title}
                              </p>
                              <span className="mt-1 inline-flex max-w-full rounded-full bg-white/70 px-1.5 py-0.5 text-[9px] leading-tight font-bold">
                                {block.category === "Especialista"
                                  ? "Especialista / Control"
                                  : block.category}
                              </span>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-4 text-[11px] text-slate-600">
                Los bloques son una ayuda de organización semanal; la IA no crea
                dietas ni modifica pautas clínicas.
              </p>
            </section>

            {/* Panel lateral: Organiza con IA + Paywall S/. 12.90 */}
            <aside className="space-y-4 lg:col-span-4">
              <div className="rounded-3xl border border-purple-200/70 bg-[#efe9fb] p-6 shadow-xs">
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
                  <Sparkles className="h-4 w-4 text-purple-700" />
                  Organiza con IA
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  Las primeras {calendarFreeLimit} organizaciones del calendario
                  son gratuitas por cuenta. Luego necesitarás activar el Plan
                  Calendario IA.
                </p>

                <div className="mt-4 flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-xs font-bold text-slate-800 shadow-2xs">
                  <span>Usos gratuitos restantes</span>
                  <span
                    className={`text-sm font-extrabold ${
                      isBlocked ? "text-rose-600" : "text-purple-700"
                    }`}
                  >
                    {isSubscribed
                      ? "Ilimitado"
                      : `${calendarFreeRemaining} / ${calendarFreeLimit}`}
                  </span>
                </div>

                <form onSubmit={handleOrganize} className="mt-4 space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-800">
                      Tus indicaciones o notas
                    </label>
                    <textarea
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ej. 08:30 gotas de hierro; 11:00 papilla de zapallo; Miércoles 15:00 control pediatría; Viernes 18:00 paseo"
                      className="mt-1 w-full rounded-2xl border border-purple-200 bg-white p-3 text-xs text-slate-900 outline-none focus:border-[#6c46d8]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800">
                      ¿Qué quieres organizar?
                    </label>
                    <select
                      value={focus}
                      onChange={(e) =>
                        setFocus(e.target.value as CalendarFocusOption)
                      }
                      className="mt-1 w-full rounded-xl border border-purple-200 bg-white px-3 py-2 text-xs font-medium text-slate-900"
                    >
                      {FOCUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {isBlocked ? (
                    <button
                      type="button"
                      onClick={() => setShowUpgradeModal(true)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-rose-600 px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-rose-700"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      Activar Plan (S/. 12.90/mes)
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6c46d8] px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#5935c2]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Organizar mi calendario
                    </button>
                  )}
                </form>

                {/* Banner Plan S/. 12.90 / mes */}
                <div className="mt-5 rounded-2xl border border-purple-200 bg-white p-4">
                  <p className="text-[11px] font-bold text-purple-800">
                    Plan Calendario IA · desde el sexto uso
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900">
                    {formatPEN(SUBSCRIPTION_METRICS.calendarMonthlyPrice)}{" "}
                    <span className="text-xs font-semibold text-slate-600">
                      / mes
                    </span>
                  </p>
                  <p className="mt-1 text-[11px] text-slate-600">
                    Organizaciones y ajustes semanales ilimitados para acompañar
                    cada etapa de tu bebé.
                  </p>

                  {!isSubscribed ? (
                    <button
                      type="button"
                      onClick={() => setShowUpgradeModal(true)}
                      className="mt-3 w-full rounded-full border border-purple-200 bg-purple-50 py-2 text-xs font-bold text-purple-800 hover:bg-purple-100"
                    >
                      Conocer el plan →
                    </button>
                  ) : (
                    <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" />
                      Suscripción activa
                    </div>
                  )}
                </div>
              </div>

              {/* Proyección financiera para Modo Jurado */}
              {juryMode && (
                <div className="rounded-3xl border-2 border-purple-300 bg-purple-50 p-5 text-xs">
                  <div className="flex items-center gap-1.5 font-extrabold text-purple-800 uppercase">
                    <BriefcaseBusiness className="h-4 w-4" />
                    Modo Jurado · Modelo SaaS
                  </div>
                  <p className="mt-2 font-bold text-slate-900">
                    Proyección con{" "}
                    {SUBSCRIPTION_METRICS.projection100Subscribers.subscribers}{" "}
                    suscriptoras (precios HACKTON.pdf):
                  </p>
                  <button
                    type="button"
                    onClick={simulateCalendarDemoProgress}
                    className="mt-3 rounded-full border border-purple-200 bg-white px-3 py-1.5 text-[11px] font-bold text-purple-800 transition hover:bg-purple-100"
                  >
                    Simular 50% completado
                  </button>
                  <ul className="mt-2 space-y-1 text-slate-700">
                    <li>
                      • Ingresos:{" "}
                      <strong>
                        {formatPEN(
                          SUBSCRIPTION_METRICS.projection100Subscribers.revenue
                        )}
                      </strong>
                    </li>
                    <li>
                      • Costos variables estimados:{" "}
                      <strong>
                        {formatPEN(
                          SUBSCRIPTION_METRICS.projection100Subscribers
                            .variableCosts
                        )}
                      </strong>
                    </li>
                    <li className="text-emerald-700">
                      • Contribución mensual:{" "}
                      <strong>
                        {formatPEN(
                          SUBSCRIPTION_METRICS.projection100Subscribers
                            .contribution
                        )}
                      </strong>
                    </li>
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </main>
      </SafetyGuard>

      {/* Modal Suscripción S/. 12.90/mes */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-purple-800">
                Plan Calendario IA
              </span>
              <button
                type="button"
                onClick={() => setShowUpgradeModal(false)}
                className="rounded-full p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3 className="mt-3 text-xl font-extrabold text-slate-900">
              {isBlocked
                ? "Agotaste tus 5 usos gratuitos"
                : "Activa tu Calendario IA mensual"}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              Por solo{" "}
              <strong>
                {formatPEN(SUBSCRIPTION_METRICS.calendarMonthlyPrice)} al mes
              </strong>
              , accede sin límites al organizador semanal de indicaciones
              médicas, rutinas y recordatorios familiares.
            </p>

            <div className="mt-4 rounded-2xl bg-purple-50/70 p-4 text-xs text-slate-800">
              <p className="font-bold">Incluye:</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4">
                <li>Generación semanal ilimitada desde tus notas</li>
                <li>Clasificación automática (Especialista, Rutina, Familia)</li>
                <li>Cancela cuando quieras desde tu perfil</li>
              </ul>
            </div>

            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => setShowUpgradeModal(false)}
                className="flex-1 rounded-full border border-slate-200 py-2.5 text-xs font-bold text-slate-700"
              >
                Cerrar
              </button>
              <button
                type="button"
                onClick={() => {
                  activateCalendarSubscription();
                  setShowUpgradeModal(false);
                }}
                className="flex-1 rounded-full bg-[#6c46d8] py-2.5 text-xs font-bold text-white hover:bg-[#5935c2]"
              >
                Activar por {formatPEN(SUBSCRIPTION_METRICS.calendarMonthlyPrice)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
