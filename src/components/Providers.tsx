"use client";

import {
  DataThemeProvider,
  IconProvider,
  ThemeProvider,
} from "@once-ui-system/core";
import { LayoutProvider } from "@once-ui-system/core/next";
import { dataStyle, style } from "@/resources/once-ui.config";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LayoutProvider>
      <ThemeProvider {...style}>
        <DataThemeProvider {...dataStyle}>
          <IconProvider>{children}</IconProvider>
        </DataThemeProvider>
      </ThemeProvider>
    </LayoutProvider>
  );
}
