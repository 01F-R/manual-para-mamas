"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Heart,
  MessageCircle,
  Shield,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { MomBabyIllustration } from "@/components/ui/MomBabyIllustration";
import { useAppContext } from "@/context/AppContext";

export default function LandingPage() {
  const { user, loginDemoMom } = useAppContext();

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:pt-12">
        {/* Hero principal */}
        <section className="rounded-[2rem] border border-rose-100/80 bg-gradient-to-br from-[#fff5f2] via-[#fbf7fc] to-[#eef9f7] p-6 shadow-sm sm:p-10 lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-stone-200/80 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-[#2E6F65] shadow-sm">
                <Heart className="h-3.5 w-3.5 text-[#F27D63]" />
                PARA MAMÁS INDEPENDIENTES DE 25 A 40 AÑOS
              </div>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                Menos carga mental,{" "}
                <span className="text-[#F27D63]">más respaldo real.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Diseñado para madres solteras que trabajan y cuidan su paz:
                organiza tu semana con respaldo científico INS/MINSA/OMS, protege
                tus datos y conecta con una red segura de mujeres como tú.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={user?.acceptedSafetyCommitment ? "/dashboard" : "/registro"}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F27D63] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#e4684d]"
                >
                  {user?.acceptedSafetyCommitment
                    ? "Ir a mi espacio"
                    : "Crear mi cuenta"}
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/registro?mode=login"
                  className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-2xs transition hover:border-rose-200 hover:bg-rose-50/50"
                >
                  Ya tengo una cuenta
                </Link>

                {!user && (
                  <button
                    type="button"
                    onClick={loginDemoMom}
                    className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50 px-4 py-3 text-xs font-semibold text-purple-800 transition hover:bg-purple-100"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Probar Demo (Laura)
                  </button>
                )}
              </div>

              <p className="mt-5 text-xs font-medium text-slate-600">
                Información clara · Comunidad moderada · Acompañamiento profesional
              </p>
            </div>

            <div className="relative flex justify-center lg:col-span-5">
              <div className="relative flex items-center justify-center">
                <MomBabyIllustration />

                <div className="absolute -left-2 top-6 rounded-2xl border border-rose-100 bg-white/95 px-3.5 py-2.5 shadow-md backdrop-blur-xs sm:-left-6">
                  <p className="text-xs font-bold text-slate-900">
                    <span className="text-[#F27D63]">✦</span> A tu ritmo
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Herramientas para cada etapa
                  </p>
                </div>

                <div className="absolute -right-2 bottom-6 rounded-2xl border border-rose-100 bg-white/95 px-3.5 py-2.5 shadow-md backdrop-blur-xs sm:-right-4">
                  <p className="text-xs font-bold text-slate-900">
                    <span className="text-[#F27D63]">♡</span> No estás sola
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Conecta con otras mamás
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3 pilares horizontales */}
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="flex items-start gap-3.5 rounded-2xl border border-rose-100/80 bg-white/90 p-4 shadow-2xs">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-[#F27D63]">
                <Heart className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Comunidad cercana
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  Red de apoyo curada entre madres independientes de 25 a 40 años.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-sky-100/80 bg-white/90 p-4 shadow-2xs">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Contenido seguro
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  Recursos revisados, guía de emergencias y límites claros para la IA.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-purple-100/80 bg-white/90 p-4 shadow-2xs">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Organización práctica
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  Herramientas para acompañar tu rutina semanal y consultas médicas.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Sección: Un espacio pensado para acompañarte */}
        <section className="mt-14">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Un espacio pensado para acompañarte
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              Comunidad, información segura y herramientas para organizarte.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <Link
              href="/comunidad"
              className="group rounded-3xl border border-stone-200/80 bg-white/95 p-6 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-[#F27D63]/60 hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-[#F27D63]">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-[#c94e36]">
                Comunidad
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Comparte experiencias, participa en encuentros presenciales y
                conecta en un entorno moderado y respetuoso.
              </p>
            </Link>

            <Link
              href="/seguridad"
              className="group rounded-3xl border border-stone-200/80 bg-white/95 p-6 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-[#2E6F65]/60 hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-[#2E6F65]">
                <Shield className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-[#2E6F65]">
                Seguridad
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Triaje clínico responsable, guías INS/MINSA/OMS, alertas de
                emergencia sin límite y recetas aprobadas por etapa.
              </p>
            </Link>

            <Link
              href="/calendario-ia"
              className="group rounded-3xl border border-stone-200/80 bg-white/95 p-6 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-purple-300 hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-50 text-purple-600">
                <Calendar className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-purple-700">
                Calendario con IA
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Organiza indicaciones recibidas de tu profesional en
                recordatorios semanales claros. 5 usos gratuitos incluidos.
              </p>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
