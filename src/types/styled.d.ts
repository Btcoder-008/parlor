import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    mode: 'light' | 'dark';
    colors: {
      primary: string;
      primaryDark: string;
      primaryLight: string;
      secondary: string;
      accent: string;
      background: string;
      backgroundAlt: string;
      surface: string;
      text: string;
      textMuted: string;
      textLight: string;
      border: string;
      shadow: string;
      success: string;
      error: string;
      warning: string;
    };
    fonts: {
      heading: string;
      body: string;
    };
    breakpoints: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
      xl: string;
    };
    spacing: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
      xl: string;
      xxl: string;
    };
    borderRadius: {
      sm: string;
      md: string;
      lg: string;
      full: string;
    };
    transitions: {
      fast: string;
      normal: string;
      slow: string;
    };
  }
}
