"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";

export function SafetyGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isHydrated, user } = useAppContext();

  useEffect(() => {
    if (!isHydrated) return;
    if (!user) {
      router.replace("/registro");
      return;
    }
    if (!user.acceptedSafetyCommitment) {
      router.replace("/primer-acceso");
    }
  }, [isHydrated, user, router]);

  if (!isHydrated || !user || !user.acceptedSafetyCommitment) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-3xl border border-rose-100 bg-white/80 p-8 text-center shadow-sm">
          <div className="mx-auto h-10 w-10 animate-pulse rounded-full bg-[#F27D63]/30" />
          <p className="mt-4 text-sm font-semibold text-slate-700">
            Preparando tu espacio seguro...
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
