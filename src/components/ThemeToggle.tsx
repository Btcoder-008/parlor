'use client';

import React from 'react';
import styled from 'styled-components';
import { useTheme } from '@/context/ThemeContext';

const ToggleButton = styled.button`
  position: relative;
  width: 56px;
  height: 28px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background-color: ${({ theme }) =>
    theme.mode === 'light' ? theme.colors.backgroundAlt : theme.colors.primary};
  border: 2px solid ${({ theme }) => theme.colors.border};
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.normal};
  display: flex;
  align-items: center;
  padding: 2px;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }
`;

const ToggleKnob = styled.span<{ $isDark: boolean }>`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: ${({ theme, $isDark }) =>
    $isDark ? theme.colors.background : theme.colors.primary};
  transition: transform ${({ theme }) => theme.transitions.normal};
  transform: translateX(${({ $isDark }) => ($isDark ? '26px' : '0')});
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
`;

const IconWrapper = styled.span`
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  font-size: 14px;
`;

const SunIcon = styled(IconWrapper)`
  left: 4px;
  color: ${({ theme }) => (theme.mode === 'light' ? theme.colors.primary : theme.colors.textLight)};
`;

const MoonIcon = styled(IconWrapper)`
  right: 4px;
  color: ${({ theme }) => (theme.mode === 'dark' ? theme.colors.background : theme.colors.textLight)};
`;

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <ToggleButton
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      type="button"
    >
      <SunIcon aria-hidden="true">☀️</SunIcon>
      <MoonIcon aria-hidden="true">🌙</MoonIcon>
      <ToggleKnob $isDark={isDark} />
    </ToggleButton>
  );
}
