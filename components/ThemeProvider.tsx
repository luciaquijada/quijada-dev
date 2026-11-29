"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { type ThemeProviderProps } from "next-themes";
import { LazyMotion, MotionConfig } from "framer-motion";

// Carga async de features: hidrata antes y descarga animaciones en paralelo.
const loadMotionFeatures = () =>
  import("framer-motion").then((mod) => mod.domAnimation);

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider {...props}>
      <LazyMotion features={loadMotionFeatures} strict>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LazyMotion>
    </NextThemesProvider>
  );
}
