"use client";

import { AuthProvider } from '@/hooks/use-auth';
import { DataProvider } from '@/hooks/use-data';
import type { ReactNode } from 'react';
import { Toaster } from '@/components/ui/toaster';

export function MainProvider({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <DataProvider>
        {children}
        <Toaster />
      </DataProvider>
    </AuthProvider>
  );
}
