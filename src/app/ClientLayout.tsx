'use client';

import React from 'react';
import { ThemeProvider } from '@/context/ThemeContext';
import LayoutContent from './LayoutContent';

interface ClientLayoutProps {
  children: React.ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  return (
    <ThemeProvider>
      <LayoutContent>{children}</LayoutContent>
    </ThemeProvider>
  );
}
