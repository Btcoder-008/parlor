'use client';

import React from 'react';
import styled from 'styled-components';
import { Navigation, Footer } from '@/components';

const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  .desktop-only {
    display: none;

    @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
      display: block;
    }
  }

  .mobile-only {
    display: block;

    @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
      display: none;
    }
  }
`;

const MainContent = styled.div`
  flex: 1;
`;

interface LayoutContentProps {
  children: React.ReactNode;
}

export default function LayoutContent({ children }: LayoutContentProps) {
  return (
    <PageWrapper>
      <Navigation />
      <MainContent>{children}</MainContent>
      <Footer />
    </PageWrapper>
  );
}
