import { createGlobalStyle } from "styled-components";

export const theme = {
  colors: {
    primary: "#1A1A2E",
    accent: "#4F8EF7",
    star: "#FFD700",
    bg: "#F8F9FF",
    white: "#FFFFFF",
    text: "#2D2D2D",
    muted: "#6B7280",
    success: "#10B981",
  },
  fonts: {
    main: "'Inter', sans-serif",
  },
  radius: "12px",
  shadow: "0 4px 24px rgba(79,142,247,0.10)",
};

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: ${({ theme }) => theme.fonts.main};
    background: ${({ theme }) => theme.colors.bg};
    color: ${({ theme }) => theme.colors.text};
    line-height: 1.6;
  }
  a { text-decoration: none; color: inherit; }
`;
