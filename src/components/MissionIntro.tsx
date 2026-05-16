"use client";

import { motion } from "framer-motion";
import { BadgeCheck, ShieldCheck } from "lucide-react";
import { missionConfig } from "@/data/mission";

type MissionIntroProps = {
  onStart: () => void;
  onTitleClick: () => void;
};

export function MissionIntro({ onStart, onTitleClick }: MissionIntroProps) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-6xl items-center px-5 py-10 sm:px-8">
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative w-full overflow-hidden rounded-md border border-violet-200/20 bg-violet-950/60 p-6 shadow-2xl shadow-black/30 sm:p-10"
      >
        <div className="absolute right-6 top-6 rounded-sm border-2 border-rose-200/60 px-3 py-1 font-mono text-xs font-black uppercase tracking-[0.25em] text-rose-100/80 rotate-6">
          Classificado
        </div>

        <div className="mb-8 inline-flex items-center gap-2 rounded-sm border border-violet-200/20 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.18em] text-violet-100/70">
          <ShieldCheck className="h-4 w-4 text-amber-100" aria-hidden="true" />
          Dossiê diplomático
        </div>

        <button
          type="button"
          onClick={onTitleClick}
          className="block max-w-4xl text-left focus:outline-none focus:ring-2 focus:ring-amber-100/60"
          aria-label="Título principal da missão"
        >
          <h1 className="text-4xl font-black leading-tight text-white sm:text-6xl">
            {missionConfig.title}
          </h1>
        </button>

        <p className="mt-4 max-w-2xl text-lg text-amber-100">
          {missionConfig.subtitle}
        </p>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-violet-50/85">
          {missionConfig.intro}
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onStart}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-amber-100 px-6 text-sm font-black uppercase tracking-[0.08em] text-violet-950 transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-amber-100/70"
          >
            <BadgeCheck className="h-4 w-4" aria-hidden="true" />
            Iniciar missão
          </button>
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-violet-100/50">
            Acesso restrito a pessoas incríveis
          </span>
        </div>
      </motion.section>
    </main>
  );
}
