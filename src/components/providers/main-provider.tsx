"use client";

import { AuthProvider } from '@/hooks/use-auth';
import { DataProvider } from '@/hooks/use-data';
import type { ReactNode } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/providers/theme-provider';

export function MainProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          {children}
          <Toaster />
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
