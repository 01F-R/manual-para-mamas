"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Flag,
  Handshake,
  Shield,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { useAppContext } from "@/context/AppContext";
import { SAFETY_COMMITMENTS } from "@/data/policies";

const COMMITMENT_ICONS = [Shield, Handshake, Sparkles, Flag];

export default function PrimerAccesoPage() {
  const router = useRouter();
  const { isHydrated, user, acceptSafetyCommitment } = useAppContext();
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isHydrated) return;
    if (!user) {
      router.replace("/registro");
    } else if (user.acceptedSafetyCommitment) {
      router.replace("/dashboard");
    }
  }, [isHydrated, user, router]);

  const handleEnter = () => {
    if (!checked) {
      setError(
        "Marca la casilla de compromiso para ingresar a Manual para Mamás."
      );
      return;
    }
    acceptSafetyCommitment();
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="rounded-[2rem] border border-slate-100 bg-white/95 p-6 shadow-sm sm:p-10">
          <div className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-[11px] font-bold tracking-wider text-rose-700 uppercase">
            Antes de empezar · Primer acceso
          </div>

          <h1 className="mt-4 text-3xl font-extrabold text-slate-900">
            Construyamos un espacio seguro
          </h1>
          <p className="mt-2 text-sm text-slate-700">
            Antes de ingresar a tu espacio{user ? `, ${user.name}` : ""}, revisa
            estos compromisos. Las políticas completas también estarán
            disponibles desde el menú superior.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {SAFETY_COMMITMENTS.map((item, idx) => {
              const Icon = COMMITMENT_ICONS[idx] ?? Shield;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
                >
                  <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900">
                    <Icon className="h-4 w-4 text-[#F27D63]" />
                    {item.title}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <label className="mt-7 flex cursor-pointer items-center gap-3 rounded-2xl border border-rose-100 bg-rose-50/50 p-4 text-sm font-medium text-slate-800">
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => {
                setChecked(e.target.checked);
                setError("");
              }}
              className="h-4 w-4 rounded border-slate-300 text-[#F27D63] focus:ring-[#F27D63]"
            />
            <span>
              He leído estos compromisos y deseo ingresar a Manual para Mamás.
            </span>
          </label>

          {error && (
            <p className="mt-3 text-xs font-semibold text-rose-700">{error}</p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/politicas"
              className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 transition hover:bg-slate-50"
            >
              Leer políticas completas
            </Link>
            <button
              type="button"
              onClick={handleEnter}
              className="inline-flex items-center gap-2 rounded-full bg-[#F27D63] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#e4684d]"
            >
              Aceptar y entrar
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
