"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BriefcaseBusiness,
  Heart,
  LogOut,
  Menu,
  RotateCcw,
  UserCircle2,
  X,
} from "lucide-react";
import { useAppContext } from "@/context/AppContext";

interface NavbarProps {
  minimal?: boolean;
}

const NAV_LINKS = [
  { href: "/comunidad", label: "Comunidad" },
  { href: "/seguridad", label: "Seguridad" },
  { href: "/calendario-ia", label: "Calendarios personalizados con IA" },
  { href: "/politicas", label: "Políticas de seguridad" },
];

export function Navbar({ minimal = false }: NavbarProps) {
  const pathname = usePathname();
  const { user, juryMode, toggleJuryMode, resetDemoLimits, logoutMom } =
    useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-rose-100/80 bg-[#fff8f6]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href={user?.acceptedSafetyCommitment ? "/dashboard" : "/"}
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#F27D63] to-[#f7a896] text-white shadow-sm">
            <Heart className="h-5 w-5 fill-white/25" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold text-slate-900 sm:text-base">
              Manual para Mamás
            </p>
            <p className="text-[10px] font-semibold tracking-wider text-slate-600 uppercase">
              Tu seguridad es nuestro manual
            </p>
          </div>
        </Link>

        {!minimal && (
          <nav className="hidden items-center gap-2 rounded-full border border-stone-200/80 bg-stone-50/80 p-1.5 shadow-2xs lg:flex">
            {NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? "border-[#F27D63]/70 bg-white text-[#c94e36] shadow-sm"
                      : "border-transparent text-slate-700 hover:border-stone-200 hover:bg-white/90 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleJuryMode}
            title="Activar vista financiera de comisiones y márgenes para el jurado Hult Prize"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
              juryMode
                ? "border-purple-400 bg-purple-600 text-white shadow-sm"
                : "border-purple-200 bg-purple-50 text-purple-800 hover:bg-purple-100"
            }`}
          >
            <BriefcaseBusiness className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Modo Jurado / Finanzas</span>
            <span className="sm:hidden">Jurado</span>
          </button>

          {juryMode && (
            <button
              type="button"
              onClick={resetDemoLimits}
              title="Reiniciar contadores Freemium de demo a 3/3 en Chat IA y 5/5 en Calendario IA"
              className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 transition hover:bg-emerald-100"
            >
              <RotateCcw className="h-3 w-3" />
              <span className="hidden md:inline">
                Reiniciar límites demo (3/3 y 5/5)
              </span>
              <span className="md:hidden">3/3 · 5/5</span>
            </button>
          )}

          {!minimal && user ? (
            <div className="hidden items-center gap-1.5 sm:flex">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-xs hover:bg-rose-50"
              >
                <UserCircle2 className="h-4 w-4 text-[#F27D63]" />
                <span>{user.name}</span>
              </Link>
              <button
                type="button"
                onClick={logoutMom}
                title="Cerrar sesión"
                className="rounded-full p-2 text-slate-500 hover:bg-rose-50 hover:text-slate-800"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            !minimal && (
              <Link
                href="/registro"
                className="hidden rounded-full bg-[#F27D63] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#e4684d] sm:inline-flex"
              >
                Crear mi cuenta
              </Link>
            )
          )}

          {!minimal && (
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Abrir menú"
              className="rounded-xl border border-rose-100 bg-white p-2 text-slate-700 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          )}
        </div>
      </div>

      {!minimal && mobileOpen && (
        <div className="border-t border-rose-100 bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-[#F27D63]/15 font-semibold text-[#c94e36]"
                      : "text-slate-700 hover:bg-rose-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-2 border-t border-slate-100 pt-2">
              {user ? (
                <div className="flex items-center justify-between">
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 text-sm font-semibold text-slate-800"
                  >
                    <UserCircle2 className="h-4 w-4 text-[#F27D63]" />
                    Ir a mi espacio ({user.name})
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logoutMom();
                      setMobileOpen(false);
                    }}
                    className="text-xs font-medium text-slate-600 underline"
                  >
                    Salir
                  </button>
                </div>
              ) : (
                <Link
                  href="/registro"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl bg-[#F27D63] px-4 py-2 text-center text-sm font-semibold text-white"
                >
                  Crear mi cuenta
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
