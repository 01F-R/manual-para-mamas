"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Baby,
  Calendar,
  FileText,
  MessageCircle,
  Pencil,
  Shield,
  Sparkles,
  Check,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { SafetyGuard } from "@/components/layout/SafetyGuard";
import { useAppContext } from "@/context/AppContext";
import { MEETINGS_DATA } from "@/data/events";
import { CONSEJOS_DATA, RECIPES_DATA } from "@/data/safety";
import { BABY_AGE_OPTIONS, getBabyAgeLabel } from "@/lib/pricing";
import type { BabyAgeRange } from "@/types";

export default function DashboardPage() {
  const {
    user,
    updateBabyAgeRange,
    calendarFreeRemaining,
    calendarFreeLimit,
    chatRemaining,
    chatDailyLimit,
  } = useAppContext();

  const [editingProfile, setEditingProfile] = useState(false);

  const stageRecommendation = useMemo(() => {
    const age = user?.babyAgeRange ?? "6-9";
    const matchingTip = CONSEJOS_DATA.find((tip) => tip.ageRange === age);
    if (matchingTip) {
      return {
        title: matchingTip.title,
        text: matchingTip.summary,
        ctaHref: "/seguridad",
      };
    }
    const matchingRecipe = RECIPES_DATA.find((rec) => rec.ageRange === age);
    return {
      title: matchingRecipe
        ? `Sugerencia para ${getBabyAgeLabel(age)}: ${matchingRecipe.title}`
        : "Un paso a la vez con tu especialista",
      text:
        matchingRecipe?.nutritionTip ??
        "Cuando tengas dudas, guarda tus preguntas y compártelas con un profesional de confianza. No tienes que resolverlo todo de inmediato.",
      ctaHref: "/seguridad",
    };
  }, [user?.babyAgeRange]);

  const upcomingMeetings = MEETINGS_DATA.slice(0, 2);

  return (
    <div className="min-h-screen">
      <Navbar />
      <SafetyGuard>
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
          {/* Saludo */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex rounded-full bg-rose-50 px-3 py-1 text-[11px] font-bold tracking-wider text-rose-700 uppercase">
                Tu espacio personal
              </span>
              <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                ¡Hola, {user?.name}! ♡
              </h1>
              <p className="mt-1 text-sm text-slate-700">
                Un paso a la vez. Estamos aquí para acompañarte.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-rose-100 bg-white/90 px-4 py-2.5 shadow-2xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fdeee8] text-[#F27D63]">
                <Baby className="h-5 w-5" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-slate-900">
                  Chat IA hoy: {chatRemaining} / {chatDailyLimit}
                </p>
                <p className="text-slate-600">
                  Calendario IA: {calendarFreeRemaining} / {calendarFreeLimit} usos
                </p>
              </div>
            </div>
          </div>

          {/* Fila superior: Perfil familiar + Consejo del día */}
          <div className="mt-7 grid gap-5 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-3xl border border-amber-100 bg-gradient-to-br from-[#fffaf0] to-[#fff4ec] p-6 shadow-xs lg:col-span-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#F27D63] shadow-2xs">
                    <Baby className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      Mi perfil familiar
                    </h2>
                    <p className="mt-1 text-sm text-slate-700">
                      Personaliza tu espacio con la etapa que estás viviendo.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setEditingProfile((prev) => !prev)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-2xs hover:bg-slate-50"
                >
                  {editingProfile ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Listo
                    </>
                  ) : (
                    <>
                      <Pencil className="h-3.5 w-3.5" />
                      Editar perfil
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-2xs">
                  Etapa actual:{" "}
                  {getBabyAgeLabel(user?.babyAgeRange ?? "6-9")}
                </span>
                <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700">
                  Perfil editable
                </span>
              </div>

              {editingProfile && (
                <div className="mt-4 rounded-2xl border border-amber-200/80 bg-white p-4">
                  <label
                    htmlFor="dashboard-age-select"
                    className="block text-xs font-bold text-slate-800"
                  >
                    Actualiza la edad de tu bebé (adapta recetas, consejos e IA):
                  </label>
                  <select
                    id="dashboard-age-select"
                    value={user?.babyAgeRange ?? "6-9"}
                    onChange={(e) =>
                      updateBabyAgeRange(e.target.value as BabyAgeRange)
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 outline-none focus:border-[#F27D63]"
                  >
                    {BABY_AGE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-purple-200/70 bg-[#ede6fb] p-6 shadow-xs lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                  <Sparkles className="h-4 w-4 text-purple-700" />
                  Un consejo para hoy
                </div>
                <p className="mt-2 text-sm font-bold text-purple-950">
                  {stageRecommendation.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {stageRecommendation.text}
                </p>
              </div>

              <div className="mt-5">
                <Link
                  href={stageRecommendation.ctaHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#6c46d8] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#5935c2]"
                >
                  Explorar recursos
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Accesos rápidos */}
          <section className="mt-6 rounded-3xl border border-slate-100 bg-white/95 p-6 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-slate-900">
                Accesos rápidos
              </h2>
              <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-800">
                Para ti
              </span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Link
                href="/comunidad"
                className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-rose-200 hover:bg-rose-50/40"
              >
                <MessageCircle className="h-5 w-5 text-[#F27D63]" />
                <p className="mt-3 text-sm font-bold text-slate-900">
                  Comunidad
                </p>
                <p className="mt-0.5 text-xs text-slate-700">
                  Conecta y comparte
                </p>
              </Link>

              <Link
                href="/seguridad"
                className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-sky-200 hover:bg-sky-50/40"
              >
                <Shield className="h-5 w-5 text-sky-600" />
                <p className="mt-3 text-sm font-bold text-slate-900">
                  Seguridad
                </p>
                <p className="mt-0.5 text-xs text-slate-700">
                  Recetas, IA y emergencias
                </p>
              </Link>

              <Link
                href="/calendario-ia"
                className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-purple-200 hover:bg-purple-50/40"
              >
                <Calendar className="h-5 w-5 text-purple-600" />
                <p className="mt-3 text-sm font-bold text-slate-900">
                  Mi calendario
                </p>
                <p className="mt-0.5 text-xs text-slate-700">
                  Organiza tu rutina
                </p>
              </Link>

              <Link
                href="/politicas"
                className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-amber-200 hover:bg-amber-50/40"
              >
                <FileText className="h-5 w-5 text-amber-600" />
                <p className="mt-3 text-sm font-bold text-slate-900">
                  Políticas
                </p>
                <p className="mt-0.5 text-xs text-slate-700">
                  Conoce tus derechos
                </p>
              </Link>
            </div>
          </section>

          {/* Fila inferior: Próximos encuentros + Tu calendario con IA */}
          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            <div className="rounded-3xl border border-slate-100 bg-white/95 p-6 shadow-xs lg:col-span-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Próximos encuentros
                </h2>
                <Link
                  href="/comunidad"
                  className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:underline"
                >
                  Ver comunidad
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-4 space-y-3">
                {upcomingMeetings.map((evt) => (
                  <Link
                    key={evt.id}
                    href={`/eventos/${evt.slug}`}
                    className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50/60 p-3.5 transition hover:border-rose-200 hover:bg-rose-50/40"
                  >
                    <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-rose-100/80 text-center">
                      <span className="text-sm font-extrabold leading-none text-rose-700">
                        {evt.shortDay}
                      </span>
                      <span className="mt-0.5 text-[10px] font-bold text-rose-600">
                        {evt.shortMonth}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {evt.title}
                      </p>
                      <p className="truncate text-xs text-slate-600">
                        {evt.nextDate} · Desde S/. {evt.pricePerPerson}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-emerald-100 bg-[#eaf7f5] p-6 shadow-xs lg:col-span-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-extrabold text-slate-900">
                    Tu calendario con IA
                  </h2>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-emerald-800 shadow-2xs">
                    {user?.hasCalendarSubscription
                      ? "Plan Activo (S/. 12.90/mes)"
                      : `${calendarFreeRemaining} / ${calendarFreeLimit} usos de prueba`}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  Organiza pautas recibidas de tu profesional y conviértelas en
                  recordatorios semanales editables.
                </p>
              </div>

              <div className="mt-6">
                <Link
                  href="/calendario-ia"
                  className="inline-flex items-center gap-2 rounded-full bg-[#3ec2e7] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#2bb2d8]"
                >
                  Abrir calendario
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </main>
      </SafetyGuard>
    </div>
  );
}
