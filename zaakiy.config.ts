import { defineStyleConfig } from "@zaakiyjs/styles";

const config = defineStyleConfig({
  brand: {
    identity: {
      name: "Khaleel Rahman",
      slug: "khaleel-portfolio",
    },
    colors: {
      primary: "#0d0d0d",
      accent: "#af0014",
      background: "#ffffff",
      surface: "#fff7f7",
      "surface-dark": "#000000",
      foreground: "#0d0d0d",
      muted: "#919191",
      body: "#737373",
      subtle: "#bfbfbf",
      "on-dark-muted": "#b4b4b4",
      border: "#dce1ea",
      "card-dark-border": "#8c7c7c",
      "footer-divider": "#7676768f",
      "status-live": "#21d978",
      focus: "#0d0d0d",
      danger: "#af0014",
    },
    spacing: {
      "0": "0px",
      "1": "0.25rem",
      "2": "0.5rem",
      "3": "0.75rem",
      "4": "1rem",
      "5": "1.25rem",
      "6": "1.5rem",
      "8": "2rem",
      "10": "2.5rem",
      "12": "3rem",
      "16": "4rem",
      "20": "5rem",
      "24": "6rem",
    },
    fonts: {
      brand: "'Bricolage Grotesque', system-ui, sans-serif",
      heading: "'Manrope', system-ui, sans-serif",
      sans: "'Inter', system-ui, sans-serif",
      arabic: "'Almarai', system-ui, sans-serif",
      anta: "'Anta', system-ui, sans-serif",
      mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    },
    radii: {
      none: "0px",
      sm: "4px",
      logo: "8px",
      badge: "12px",
      avatar: "17.6px",
      pill: "34px",
      full: "9999px",
    },
    shadows: {
      none: "none",
    },
    typography: {
      fontSizes: {
        xs: "0.75rem",
        sm: "0.875rem",
        base: "1rem",
        lg: "1.125rem",
        xl: "1.5rem",
        "2xl": "2.5rem",
        "3xl": "3.875rem",
      },
      fontWeights: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
      },
      lineHeights: {
        none: "1.05",
        tight: "1.13",
        normal: "1.5",
        relaxed: "1.75",
      },
      letterSpacing: {
        tight: "-0.04em",
        normal: "0em",
        wide: "0.03em",
      },
    },
    motion: {
      durations: {
        feedback: "180ms",
        enter: "650ms",
        slow: "950ms",
      },
      easings: {
        standard: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
    breakpoints: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    appearance: {
      light: {
        colors: {
          background: "#ffffff",
          surface: "#fff7f7",
          foreground: "#0d0d0d",
          muted: "#919191",
          border: "#dce1ea",
          focus: "#0d0d0d",
        },
      },
      dark: {
        colors: {
          background: "#000000",
          surface: "#1a1a1a",
          foreground: "#ffffff",
          muted: "#b4b4b4",
          border: "#767676",
          focus: "#ffffff",
        },
      },
    },
  },
  mode: "light",
  safelist: [],
});

export default config;
