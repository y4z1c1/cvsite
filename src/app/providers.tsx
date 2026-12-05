'use client';
import { ThemeProvider } from 'next-themes';

// Paper (light) is the default look; night is one click away and remembered.
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
}
