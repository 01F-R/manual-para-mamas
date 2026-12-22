"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Heart, ShieldCheck, Sparkles } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { useAppContext } from "@/context/AppContext";
import { BABY_AGE_OPTIONS } from "@/lib/pricing";
import type { BabyAgeRange } from "@/types";

function RegistroFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { registerMom, loginDemoMom } = useAppContext();

  const initialMode = searchParams.get("mode") === "login" ? "login" : "register";
  const [mode, setMode] = useState<"register" | "login">(initialMode);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [babyAgeRange, setBabyAgeRange] = useState<BabyAgeRange>("6-9");
  const [acceptedPolicies, setAcceptedPolicies] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (mode === "register") {
      if (!name.trim()) {
        setError("Por favor cuéntanos cómo te llamas.");
        return;
      }
      if (!email.trim() || !email.includes("@")) {
        setError("Ingresa un correo electrónico válido.");
        return;
      }
      if (password.length < 4) {
        setError("Crea una contraseña de al menos 4 caracteres.");
        return;
      }
      if (!acceptedPolicies) {
        setError(
          "Debes aceptar las Políticas de seguridad y privacidad para continuar."
        );
        return;
      }

      registerMom({ name, email, babyAgeRange });
      router.push("/primer-acceso");
      return;
    }

    if (!email.trim() || !password.trim()) {
      setError("Ingresa tu correo y contraseña para iniciar sesión.");
      return;
    }
    const inferredName = email.split("@")[0] || "Laura";
    registerMom({
      name: inferredName.charAt(0).toUpperCase() + inferredName.slice(1),
      email,
      babyAgeRange,
    });
    router.push("/primer-acceso");
  };

  const handleQuickDemo = () => {
    loginDemoMom();
    router.push("/dashboard");
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="grid overflow-hidden rounded-[2rem] border border-rose-100 bg-white/85 shadow-sm lg:grid-cols-12">
        {/* Panel izquierdo pastel */}
        <div className="flex flex-col items-center justify-center bg-gradient-to-br from-[#fdeee8] via-[#f7effb] to-[#eaf7f5] p-8 text-center lg:col-span-5 lg:p-12">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm">
            <Heart className="h-9 w-9 text-[#F27D63]" />
          </div>

          <h1 className="mt-6 text-3xl font-extrabold text-slate-900">
            Un espacio seguro empieza contigo.
          </h1>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-700">
            Crea tu cuenta y configura tu espacio de acompañamiento, información
            confiable y comunidad para mamás de 15 a 26 años.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-4 py-1.5 text-xs font-bold tracking-wide text-slate-700">
            <ShieldCheck className="h-4 w-4 text-[#F27D63]" />
            MANUAL PARA MAMÁS
          </div>

          <button
            type="button"
            onClick={handleQuickDemo}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-xs font-semibold text-purple-800 transition hover:bg-purple-100"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Acceso rápido Demo: Laura (bebé 6–9m)
          </button>
        </div>

        {/* Panel derecho formulario */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:col-span-7">
          <div className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-extrabold text-slate-900">
              {mode === "register" ? "Crear cuenta" : "Inicia sesión"}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {mode === "register"
                ? "Completa tus datos para comenzar. La edad del bebé nos ayudará a adaptar los contenidos disponibles."
                : "Ingresa a tu espacio personal y continúa organizando tu semana."}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === "register" && (
                <div>
                  <label
                    htmlFor="mom-name"
                    className="block text-xs font-bold text-slate-800"
                  >
                    Nombre de mamá
                  </label>
                  <input
                    id="mom-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="¿Cómo te llamas?"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#45c4e8] focus:bg-white"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="mom-email"
                  className="block text-xs font-bold text-slate-800"
                >
                  Correo electrónico
                </label>
                <input
                  id="mom-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nombre@correo.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#45c4e8] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="mom-password"
                  className="block text-xs font-bold text-slate-800"
                >
                  Contraseña
                </label>
                <input
                  id="mom-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    mode === "register"
                      ? "Crea una contraseña"
                      : "Tu contraseña"
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#45c4e8] focus:bg-white"
                />
              </div>

              {mode === "register" && (
                <>
                  <div>
                    <label
                      htmlFor="baby-age"
                      className="block text-xs font-bold text-slate-800"
                    >
                      Edad de tu bebé
                    </label>
                    <select
                      id="baby-age"
                      value={babyAgeRange}
                      onChange={(e) =>
                        setBabyAgeRange(e.target.value as BabyAgeRange)
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#45c4e8] focus:bg-white"
                    >
                      {BABY_AGE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <p className="mt-1 text-[11px] text-slate-600">
                      Rangos disponibles: de 0 a 24 meses.
                    </p>
                  </div>

                  <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                    <input
                      type="checkbox"
                      checked={acceptedPolicies}
                      onChange={(e) => setAcceptedPolicies(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#45c4e8] focus:ring-[#45c4e8]"
                    />
                    <span>
                      He leído y acepto las{" "}
                      <Link
                        href="/politicas"
                        className="font-semibold text-emerald-700 underline"
                      >
                        Políticas de seguridad y privacidad
                      </Link>
                      .
                    </span>
                  </label>
                </>
              )}

              {error && (
                <p className="rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3ec2e7] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#2bb2d8]"
              >
                {mode === "register"
                  ? "Continuar con mi registro"
                  : "Ingresar a mi espacio"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-slate-600">
              {mode === "register" ? (
                <>
                  ¿Ya tienes una cuenta?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode("login");
                      setError("");
                    }}
                    className="font-bold text-[#F27D63] hover:underline"
                  >
                    Inicia sesión
                  </button>
                </>
              ) : (
                <>
                  ¿Aún no tienes cuenta?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode("register");
                      setError("");
                    }}
                    className="font-bold text-[#F27D63] hover:underline"
                  >
                    Crear cuenta gratis
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function RegistroPage() {
  return (
    <div className="min-h-screen">
      <Navbar minimal />
      <Suspense
        fallback={
          <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-slate-600">
            Cargando formulario...
          </div>
        }
      >
        <RegistroFormContent />
      </Suspense>
    </div>
  );
}
