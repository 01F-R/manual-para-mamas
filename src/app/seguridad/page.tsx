"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Lightbulb,
  PhoneCall,
  Send,
  Shield,
  Sparkles,
  Utensils,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { SafetyGuard } from "@/components/layout/SafetyGuard";
import { useAppContext } from "@/context/AppContext";
import {
  COMMON_ALLERGIES,
  CONSEJOS_DATA,
  EMERGENCY_TRAFFIC_LIGHT,
  PERU_EMERGENCY_CONTACTS,
  RECIPES_DATA,
} from "@/data/safety";
import { getBabyAgeLabel } from "@/lib/pricing";
import type { AiTriageLevel } from "@/types";

type SafetyTab = "recetas" | "consejos" | "ia";

const QUICK_SUGGESTIONS = [
  "Ideas ricas en hierro",
  "¿Qué alimentos evitar <1 año?",
  "Señales de alarma",
];

function getTriagePresentation(level?: AiTriageLevel) {
  switch (level) {
    case "rojo":
      return {
        label: "Alerta Urgencia · Rojo",
        className: "border-rose-200 bg-rose-100 text-rose-800",
      };
    case "amarillo":
      return {
        label: "Derivación Pediátrica · Amarillo",
        className: "border-amber-200 bg-amber-100 text-amber-800",
      };
    case "verde":
      return {
        label: "Orientación Verde",
        className: "border-emerald-200 bg-emerald-100 text-emerald-800",
      };
    case "bloqueado":
      return {
        label: "Orientación limitada",
        className: "border-stone-200 bg-stone-100 text-stone-700",
      };
    case "offtopic":
      return {
        label: "Fuera del alcance",
        className: "border-stone-200 bg-stone-100 text-stone-700",
      };
    default:
      return {
        label: "Orientación general",
        className: "border-stone-200 bg-stone-100 text-stone-700",
      };
  }
}

export default function SeguridadPage() {
  const {
    user,
    chatRemaining,
    chatDailyLimit,
    chatMessages,
    sendAiChatQuestion,
  } = useAppContext();

  const [activeTab, setActiveTab] = useState<SafetyTab>("ia");
  const [showAllRecipes, setShowAllRecipes] = useState(false);
  const [question, setQuestion] = useState("");
  const [chatError, setChatError] = useState("");

  const babyAge = user?.babyAgeRange ?? "6-9";

  const visibleRecipes = useMemo(() => {
    if (showAllRecipes) return RECIPES_DATA;
    return RECIPES_DATA.filter((r) => r.ageRange === babyAge);
  }, [babyAge, showAllRecipes]);

  const handleSendQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    setChatError("");
    const result = sendAiChatQuestion(question);
    if (!result.ok) {
      setChatError(result.error ?? "No se pudo enviar la consulta.");
      return;
    }
    setQuestion("");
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
                Información clara y responsable
              </span>
              <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
                Seguridad
              </h1>
              <p className="mt-1 text-sm text-slate-700">
                Recetas, consejos, guía de emergencias y consultas orientativas
                en un mismo espacio.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="tel:106"
                className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-rose-700"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                Emergencia: llamar al 106
              </a>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-[#2E6F65]">
                IA: máximo {chatDailyLimit} consultas/día (emergencias libres)
              </span>
            </div>
          </div>

          {/* 3 pestañas tipo segmented control bien separadas */}
          <div className="mt-6 inline-flex flex-wrap gap-3 rounded-2xl border border-stone-200/80 bg-stone-50/90 p-1.5 shadow-2xs">
            <button
              type="button"
              onClick={() => setActiveTab("recetas")}
              className={`inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-xs font-bold transition-all duration-200 ${
                activeTab === "recetas"
                  ? "border-[#2E6F65]/60 bg-white text-[#2E6F65] shadow-sm"
                  : "border-transparent bg-transparent text-slate-700 hover:border-stone-200 hover:bg-white/80"
              }`}
            >
              <Utensils className="h-3.5 w-3.5" />
              Recetas
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("consejos")}
              className={`inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-xs font-bold transition-all duration-200 ${
                activeTab === "consejos"
                  ? "border-[#F27D63]/70 bg-white text-[#c94e36] shadow-sm"
                  : "border-transparent bg-transparent text-slate-700 hover:border-stone-200 hover:bg-white/80"
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5" />
              Consejos y Emergencias
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("ia")}
              className={`inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-xs font-bold transition-all duration-200 ${
                activeTab === "ia"
                  ? "border-[#F27D63]/70 bg-white text-[#c94e36] shadow-sm"
                  : "border-transparent bg-transparent text-slate-700 hover:border-stone-200 hover:bg-white/80"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />+ Consultar a la IA
            </button>
          </div>

          {/* Contenido + Card lateral Importante */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {/* TAB 1: RECETAS */}
              {activeTab === "recetas" && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-100 bg-white/95 p-4">
                    <p className="text-xs font-semibold text-slate-800">
                      Mostrando recetas para tu etapa:{" "}
                      <span className="rounded-full bg-rose-50 px-2.5 py-0.5 font-bold text-rose-700">
                        {getBabyAgeLabel(babyAge)}
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowAllRecipes((prev) => !prev)}
                      className="text-xs font-bold text-purple-700 hover:underline"
                    >
                      {showAllRecipes
                        ? "Filtrar solo mi etapa"
                        : "Ver todas las etapas (0–24m)"}
                    </button>
                  </div>

                  {visibleRecipes.map((recipe) => (
                    <article
                      key={recipe.id}
                      className="rounded-3xl border border-slate-100 bg-white/95 p-6 shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800">
                          {recipe.ageLabel} · {recipe.category}
                        </span>
                        <span className="text-xs font-medium text-slate-600">
                          Prep: {recipe.prepTime}
                        </span>
                      </div>

                      <h2 className="mt-3 text-lg font-extrabold text-slate-900">
                        {recipe.title}
                      </h2>

                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div>
                          <p className="text-xs font-bold text-slate-800 uppercase">
                            Ingredientes
                          </p>
                          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-700">
                            {recipe.ingredients.map((ing) => (
                              <li key={ing}>{ing}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="text-xs font-bold text-slate-800 uppercase">
                            Preparación
                          </p>
                          <ol className="mt-2 list-decimal space-y-1 pl-4 text-xs text-slate-700">
                            {recipe.steps.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ol>
                        </div>
                      </div>

                      <p className="mt-4 rounded-xl bg-purple-50/70 p-3 text-xs text-slate-800">
                        <strong>Tip nutricional:</strong> {recipe.nutritionTip}
                      </p>
                      {recipe.allergenNote && (
                        <p className="mt-2 text-[11px] font-semibold text-amber-800">
                          ⚠ {recipe.allergenNote}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              )}

              {/* TAB 2: CONSEJOS + SEMÁFORO DE ALARMA, ALERGIAS Y TELÉFONOS PERÚ */}
              {activeTab === "consejos" && (
                <div className="space-y-6">
                  {/* Consejos prácticos */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {CONSEJOS_DATA.map((tip) => (
                      <article
                        key={tip.id}
                        className="rounded-3xl border border-slate-100 bg-white/95 p-5 shadow-xs"
                      >
                        <span className="rounded-full bg-purple-50 px-2.5 py-0.5 text-[10px] font-bold text-purple-800">
                          {tip.category}
                        </span>
                        <h2 className="mt-2 text-base font-extrabold text-slate-900">
                          {tip.title}
                        </h2>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                          {tip.summary}
                        </p>
                        <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-slate-700">
                          {tip.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>

                  {/* Semáforo de señales de alarma */}
                  <section className="rounded-3xl border border-rose-100 bg-white/95 p-6 shadow-xs">
                    <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                      <AlertTriangle className="h-5 w-5 text-[#F27D63]" />
                      Semáforo de señales de alarma y emergencias
                    </div>

                    <div className="mt-4 space-y-3">
                      {EMERGENCY_TRAFFIC_LIGHT.map((sign) => (
                        <div
                          key={sign.id}
                          className={`rounded-2xl border p-4 ${
                            sign.level === "rojo"
                              ? "border-rose-200 bg-rose-50/80"
                              : sign.level === "ambar"
                              ? "border-amber-200 bg-amber-50/80"
                              : "border-emerald-200 bg-emerald-50/70"
                          }`}
                        >
                          <p className="text-xs font-extrabold uppercase">
                            {sign.levelLabel}
                          </p>
                          <h3 className="mt-1 text-sm font-bold text-slate-900">
                            {sign.title}
                          </h3>
                          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-800">
                            {sign.symptoms.map((sym) => (
                              <li key={sym}>{sym}</li>
                            ))}
                          </ul>
                          <p className="mt-2 text-xs font-semibold text-slate-900">
                            Acción recomendada: {sign.action}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Guía rápida de alergias frecuentes */}
                  <section className="rounded-3xl border border-slate-100 bg-white/95 p-6 shadow-xs">
                    <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                      <BookOpen className="h-5 w-5 text-purple-700" />
                      Guía rápida de alergias frecuentes
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {COMMON_ALLERGIES.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 text-xs"
                        >
                          <p className="font-extrabold text-slate-900">
                            {item.allergen}
                          </p>
                          <p className="mt-1 text-slate-700">
                            <strong>Cuándo:</strong> {item.whenToIntroduce}
                          </p>
                          <p className="mt-1 text-slate-700">
                            <strong>Vigilar:</strong> {item.watchFor}
                          </p>
                          <p className="mt-1 font-semibold text-rose-700">
                            {item.emergencyAction}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Teléfonos de emergencia Perú */}
                  <section className="rounded-3xl border border-rose-200 bg-[#fff5f3] p-6 shadow-xs">
                    <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                      <PhoneCall className="h-5 w-5 text-rose-600" />
                      Teléfonos de emergencia en Perú (24 h)
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {PERU_EMERGENCY_CONTACTS.map((contact) => (
                        <a
                          key={contact.id}
                          href={`tel:${contact.number}`}
                          className="flex items-center justify-between rounded-2xl border border-rose-100 bg-white p-4 transition hover:border-rose-300"
                        >
                          <div className="pr-3">
                            <p className="text-sm font-extrabold text-slate-900">
                              {contact.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-600">
                              {contact.description}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-rose-600 px-3.5 py-1.5 text-sm font-extrabold text-white">
                            {contact.number}
                          </span>
                        </a>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {/* TAB 3: + CONSULTAR A LA IA (Historial completo + 3/3 diario) */}
              {activeTab === "ia" && (
                <div className="rounded-3xl border border-purple-200/70 bg-[#efe9fb] p-6 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
                        <Sparkles className="h-4 w-4 text-purple-700" />
                        Asistente de orientación
                      </h2>
                      <p className="mt-1 text-xs text-slate-700">
                        Puedes hacer hasta {chatDailyLimit} consultas al día
                        (adaptadas a la etapa{" "}
                        <strong>{getBabyAgeLabel(babyAge)}</strong>). La IA te
                        ayuda a ordenar dudas y preparar preguntas para tu
                        profesional.
                      </p>
                    </div>
                  </div>

                  {/* Contador diario */}
                  <div className="mt-4 flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-xs font-bold text-slate-800 shadow-2xs">
                    <span>Consultas disponibles hoy</span>
                    <span
                      className={`text-sm font-extrabold ${
                        chatRemaining === 0
                          ? "text-rose-600"
                          : "text-purple-700"
                      }`}
                    >
                      {chatRemaining} / {chatDailyLimit}
                    </span>
                  </div>

                  {/* Historial completo de conversación */}
                  <div className="mt-4 max-h-80 space-y-3 overflow-y-auto rounded-2xl bg-white/70 p-4">
                    {chatMessages.length === 0 ? (
                      <p className="text-center text-xs text-slate-600">
                        Aún no enviaste consultas hoy. Escribe abajo tu duda para
                        ordenarla antes de tu próximo control.
                      </p>
                    ) : (
                      chatMessages.map((msg) => {
                        const triage =
                          msg.role === "assistant"
                            ? getTriagePresentation(msg.triageLevel)
                            : undefined;
                        return (
                          <div
                            key={msg.id}
                            className={`flex ${
                              msg.role === "user" ? "justify-end" : "justify-start"
                            }`}
                          >
                            <div
                              className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-2xs ${
                                msg.role === "user"
                                  ? "bg-[#2E6F65] text-white"
                                  : msg.triageLevel === "rojo"
                                  ? "border-2 border-rose-400 bg-rose-50 font-semibold text-rose-950"
                                  : msg.triageLevel === "amarillo"
                                  ? "border-2 border-amber-300 bg-amber-50 text-amber-950"
                                  : msg.triageLevel === "bloqueado"
                                  ? "border border-stone-300 bg-stone-100 text-slate-800"
                                  : "border border-stone-200/80 bg-white text-slate-800"
                              }`}
                            >
                              {triage && (
                                <span
                                  className={`mb-2 inline-flex rounded-full border px-2 py-1 text-[9px] leading-tight font-extrabold ${triage.className}`}
                                >
                                  {triage.label}
                                </span>
                              )}
                              <p>{msg.content}</p>
                              {msg.suggestedRecipeTitle && (
                                <button
                                  type="button"
                                  onClick={() => setActiveTab("recetas")}
                                  className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-[#2E6F65] hover:bg-emerald-100"
                                >
                                  Ver receta aprobada: {msg.suggestedRecipeTitle}
                                  <ArrowRight className="h-3 w-3" />
                                </button>
                              )}
                              <p
                                className={`mt-1 text-[10px] ${
                                  msg.role === "user"
                                    ? "text-emerald-100"
                                    : "text-slate-500"
                                }`}
                              >
                                {msg.role === "user" ? "Tú" : "Asistente IA"} ·{" "}
                                {msg.timestamp}
                              </p>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Formulario de consulta (siempre habilitado para bypass de emergencias) */}
                  <form onSubmit={handleSendQuestion} className="mt-4">
                    <textarea
                      rows={3}
                      value={question}
                      onChange={(e) => {
                        setQuestion(e.target.value);
                        setChatError("");
                      }}
                      placeholder={
                        chatRemaining === 0
                          ? "Límite regular 0/3 alcanzado. Si es una emergencia (ej. fiebre <3m, no puede respirar, atragantamiento), escríbela aquí y te alertaremos sin cobro."
                          : "Ej.: Quiero ideas con hierro según guía MINSA o preparar preguntas para mi control CRED..."
                      }
                      className="w-full rounded-2xl border border-stone-200 bg-white p-3.5 text-sm text-slate-900 outline-none focus:border-[#2E6F65]"
                    />

                    <div className="mt-3">
                      <p className="mb-2 text-[11px] font-semibold text-slate-600">
                        Puedes preguntar:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {QUICK_SUGGESTIONS.map((suggestion) => (
                          <button
                            key={suggestion}
                            type="button"
                            onClick={() => {
                              setQuestion(suggestion);
                              setChatError("");
                            }}
                            className="rounded-full border border-emerald-200 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-[#2E6F65] transition hover:border-[#2E6F65] hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F65]"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    </div>

                    {chatError && (
                      <p className="mt-2 text-xs font-semibold text-rose-700">
                        {chatError}
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full bg-[#2E6F65] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#245950]"
                      >
                        <Send className="h-3.5 w-3.5" />
                        Enviar consulta
                      </button>
                      <span className="text-[11px] text-slate-600">
                        Triaje activo: las alertas rojas nunca consumen tu cuota.
                      </span>
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Tarjeta lateral "Importante" */}
            <aside className="lg:col-span-4">
              <div className="rounded-3xl border border-amber-200/80 bg-[#fff7eb] p-6 shadow-xs">
                <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                  <Shield className="h-5 w-5 text-amber-700" />
                  Importante
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-700">
                  El contenido es orientativo y no sustituye una consulta con
                  pediatría o nutrición infantil. Ante síntomas o una
                  preocupación urgente, contacta con un servicio de salud.
                </p>

                <div className="mt-4">
                  <Link
                    href="/politicas"
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
                  >
                    Ver políticas de seguridad
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-4 rounded-2xl border border-amber-200 bg-white/80 p-3 text-[11px] text-slate-700">
                  Las respuestas de la IA no modifican indicaciones
                  profesionales. Si tienes una urgencia en Perú, llama al{" "}
                  <strong>SAMU 106</strong> o <strong>Bomberos 116</strong>.
                </div>
              </div>
            </aside>
          </div>
        </main>
      </SafetyGuard>
    </div>
  );
}
