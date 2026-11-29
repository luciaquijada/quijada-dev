"use client";

import { m } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { useGame } from "@/components/game/GameProvider";

export default function Hero() {
  const { t } = useLanguage();
  const { enter } = useGame();

  const roles = [t("hero.roles.fullstack"), t("hero.roles.webMobile"), t("hero.roles.game")];
  const gameRole = roles[roles.length - 1];

  // Easter egg: el rol "Game Developer" abre el Modo Juego. Es un botón real
  // (teclado y lectores de pantalla), pero se ve igual que el resto del texto.
  const eggClass =
    "cursor-pointer rounded-sm transition-colors hover:text-brand-magenta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent";

  return (
    <section className="relative flex min-h-screen flex-col justify-center px-4 pt-20 sm:px-6 sm:pt-24" aria-labelledby="hero-heading">
      <div className="mx-auto w-full max-w-6xl">
        <m.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-2 text-base text-stone-600 dark:text-stone-300 sm:mb-4 sm:text-lg md:text-xl"
        >
          {t("hero.greeting")}
        </m.p>

        <m.h1
          id="hero-heading"
          tabIndex={-1}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-100 sm:mb-6 sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Lucía Quijada
        </m.h1>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-sm text-stone-600 dark:text-stone-300 sm:mb-8 sm:text-lg md:text-xl"
        >
          <div className="flex flex-col gap-1 sm:hidden">
            <span>{t("hero.roles.fullstack")}</span>
            <span className="text-stone-400 dark:text-stone-500">
              {t("hero.roles.mobileSecondary")} •{" "}
              <button type="button" onClick={enter} className={eggClass}>
                {t("hero.roles.mobileGame")}
              </button>
            </span>
          </div>
          <div className="hidden sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            {roles.map((role, index) => (
              <span key={role} className="flex items-center gap-3">
                {role === gameRole ? (
                  <button type="button" onClick={enter} className={eggClass}>
                    {role}
                  </button>
                ) : (
                  <span>{role}</span>
                )}
                {index < roles.length - 1 && (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-stone-500 dark:bg-stone-400"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
        </m.div>

        <m.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-stone-300 sm:text-lg md:text-xl"
        >
          <span className="sm:hidden">{t("hero.description.mobile")}</span>
          <span className="hidden sm:inline">{t("hero.description.desktop")}</span>
        </m.p>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex gap-3 sm:mt-10 sm:gap-4"
        >
          <a
            href="#projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-stone-800 hover:shadow-lg hover:shadow-stone-900/20 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200 sm:px-8 sm:py-4 sm:text-base"
          >
            {t("hero.cta.projects")}
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="/cv/lucia-quijada-cv.pdf"
            className="inline-flex min-h-11 items-center rounded-full border border-stone-400 bg-white px-5 py-2.5 text-sm font-medium text-stone-900 transition-all hover:border-stone-500 hover:shadow-lg hover:shadow-stone-900/5 dark:border-stone-600 dark:bg-black dark:text-stone-100 dark:hover:border-stone-500 sm:px-8 sm:py-4 sm:text-base"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("hero.cta.cv")}
          </a>
        </m.div>
      </div>

      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:bottom-10 md:block"
        aria-hidden="true"
      >
        {/* CSS en vez de Framer infinito: no mantiene un ticker JS permanente */}
        <div className="hero-scroll-hint flex flex-col items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-widest text-stone-600 dark:text-stone-400">
            {t("hero.scroll")}
          </span>
          <ArrowDown className="h-4 w-4 text-stone-600 dark:text-stone-400" />
        </div>
      </m.div>

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        {/* Gradientes sin filter:blur (blur-3xl es caro al hacer scroll/pintar) */}
        <div className="absolute -right-16 -top-16 h-[280px] w-[280px] rounded-full bg-[radial-gradient(circle_at_center,rgba(231,229,228,0.7),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(41,37,36,0.55),transparent_70%)] sm:h-[420px] sm:w-[420px]" />
        <div className="absolute -bottom-10 -left-10 h-[200px] w-[200px] rounded-full bg-[radial-gradient(circle_at_center,rgba(214,211,209,0.35),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(28,25,23,0.4),transparent_70%)] sm:h-[320px] sm:w-[320px]" />
      </div>
    </section>
  );
}
