"use client";

import { MotionConfig } from "motion/react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

type ThemeProviderProps = {
  children: React.ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  // Keep the server-rendered no-flash script executable, but make client remounts
  // a non-executable data script to avoid the React 19 / Next 16 dev warning.
  const scriptProps =
    typeof document === "undefined" ? undefined : ({ type: "application/json" } as const);

  return (
    <MotionConfig reducedMotion="user">
      <NextThemesProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem={false}
        scriptProps={scriptProps}
      >
        {children}
      </NextThemesProvider>
    </MotionConfig>
  );
}
