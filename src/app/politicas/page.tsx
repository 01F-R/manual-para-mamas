"use client";

import React, { useState } from "react";
import { HelpCircle, ShieldCheck, X } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { SAFETY_POLICIES_DATA } from "@/data/policies";

export default function PoliticasPage() {
  const [showHelpModal, setShowHelpModal] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex rounded-full bg-rose-50 px-3 py-1 text-[11px] font-bold tracking-wider text-rose-700 uppercase">
              Compromiso de confianza
            </span>
            <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
              Políticas de seguridad
            </h1>
            <p className="mt-1 text-sm text-slate-700">
              Disponibles desde el registro y durante toda la experiencia.
            </p>
          </div>

          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-800">
            Privacidad · cuidado · transparencia
          </span>
        </div>

        {/* 8 tarjetas numeradas 01 a 08 */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SAFETY_POLICIES_DATA.map((policy) => (
            <article
              key={policy.number}
              className="flex flex-col justify-between rounded-3xl border border-slate-100 bg-white/95 p-5 shadow-xs"
            >
              <div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-rose-50 text-xs font-extrabold text-rose-700">
                  {policy.number}
                </span>
                <h2 className="mt-3 text-base font-extrabold text-slate-900">
                  {policy.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  {policy.summary}
                </p>
              </div>
              <p className="mt-3 border-t border-slate-100 pt-3 text-[11px] leading-relaxed text-slate-600">
                {policy.details}
              </p>
            </article>
          ))}
        </div>

        {/* Banner inferior */}
        <section className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-purple-200/70 bg-[#efe9fb] p-6 shadow-xs">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              La confianza es parte de nuestro servicio.
            </h2>
            <p className="mt-1 text-xs text-slate-700">
              Las políticas definitivas cuentan con revisión legal y validación
              de protocolos de cuidado infantil en encuentros presenciales.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowHelpModal(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#6c46d8] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#5935c2]"
          >
            <HelpCircle className="h-4 w-4" />
            Centro de ayuda
          </button>
        </section>
      </main>

      {/* Modal Centro de Ayuda */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                <ShieldCheck className="h-5 w-5 text-[#6c46d8]" />
                Centro de ayuda y moderación
              </div>
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="rounded-full p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-700">
              <p>
                <strong>¿Viste una publicación inapropiada?</strong> Usa el
                botón <em>Reportar</em> dentro de Comunidad para enviar la
                alerta inmediata al equipo moderador.
              </p>
              <p>
                <strong>¿Dudas sobre reservas o cuidado infantil?</strong>{" "}
                Escríbenos a{" "}
                <span className="font-semibold text-purple-700">
                  ayuda@manualparamamas.pe
                </span>{" "}
                indicando el código de tu entrada.
              </p>
              <p>
                <strong>¿Urgencia médica en Perú?</strong> Llama directamente al{" "}
                <strong>SAMU 106</strong>, <strong>Bomberos 116</strong> o{" "}
                <strong>Línea 113 Salud</strong>.
              </p>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="rounded-full bg-[#6c46d8] px-5 py-2 text-xs font-bold text-white"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
