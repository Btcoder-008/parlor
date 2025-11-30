import { DefaultTheme } from 'styled-components';

const baseTheme = {
  fonts: {
    heading: "'Playfair Display', Georgia, serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  breakpoints: {
    xs: '320px',
    sm: '576px',
    md: '768px',
    lg: '992px',
    xl: '1200px',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    xxl: '3rem',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '16px',
    full: '9999px',
  },
  transitions: {
    fast: '150ms ease-in-out',
    normal: '300ms ease-in-out',
    slow: '500ms ease-in-out',
  },
};

export const lightTheme: DefaultTheme = {
  ...baseTheme,
  mode: 'light',
  colors: {
    primary: '#d4a574',
    primaryDark: '#b8956a',
    primaryLight: '#e8c9a8',
    secondary: '#2c2c2c',
    accent: '#c9a66b',
    background: '#fdfbf9',
    backgroundAlt: '#f5f0eb',
    surface: '#ffffff',
    text: '#1a1a1a',
    textMuted: '#666666',
    textLight: '#999999',
    border: '#e5e0db',
    shadow: 'rgba(0, 0, 0, 0.1)',
    success: '#4caf50',
    error: '#f44336',
    warning: '#ff9800',
  },
};

export const darkTheme: DefaultTheme = {
  ...baseTheme,
  mode: 'dark',
  colors: {
    primary: '#d4a574',
    primaryDark: '#b8956a',
    primaryLight: '#e8c9a8',
    secondary: '#f5f5f5',
    accent: '#c9a66b',
    background: '#121212',
    backgroundAlt: '#1e1e1e',
    surface: '#252525',
    text: '#f5f5f5',
    textMuted: '#b0b0b0',
    textLight: '#808080',
    border: '#333333',
    shadow: 'rgba(0, 0, 0, 0.4)',
    success: '#66bb6a',
    error: '#ef5350',
    warning: '#ffa726',
  },
};
