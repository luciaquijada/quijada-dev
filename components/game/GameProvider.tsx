"use client";

/**
 * Contexto del Modo Juego.
 * `enter()` (desde el easter egg del Hero) monta GameMode; `exit()` lo cierra.
 * GameMode se importa en dynamic + ssr:false → coste cero en la carga del portfolio.
 */
import React, { createContext, useCallback, useContext, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";

const GameMode = dynamic(() => import("@/components/game/GameMode"), { ssr: false });

type GameContextValue = {
  active: boolean;
  enter: () => void;
  exit: () => void;
};

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(false);

  const enter = useCallback(() => {
    const run = () => setActive(true);
    // Reutiliza el efecto View Transitions del toggle de tema para el "easter egg".
    if (typeof document !== "undefined" && document.startViewTransition) {
      // La transición se aborta si la pestaña está oculta o el documento cambia a
      // mitad: el estado ya se aplica igual, así que los rechazos se ignoran para no
      // lanzar "Uncaught (in promise) InvalidStateError" en consola.
      const vt = document.startViewTransition(run);
      vt.ready.catch(() => {});
      vt.finished.catch(() => {});
      vt.updateCallbackDone.catch(() => {});
    } else {
      run();
    }
  }, []);

  // En la salida dejamos que AnimatePresence anime el fundido (no usamos View
  // Transitions aquí para no solapar dos animaciones sobre el mismo unmount).
  const exit = useCallback(() => {
    // Revela la página de detrás (se oculta mientras se juega) antes del fundido.
    document.documentElement.classList.remove("game-active");
    setActive(false);
  }, []);

  return (
    <GameContext.Provider value={{ active, enter, exit }}>
      {children}
      <AnimatePresence>{active && <GameMode onExit={exit} />}</AnimatePresence>
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within a GameProvider");
  return ctx;
}
