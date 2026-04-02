// BM Agency Design System
export const designTokens = {
  project: {
    name: "BM Agency Homepage",
    tone: "dynamic_dark_gradient",
    target: "SME",
  },

  colors: {
    bg: "#0D0F14",
    bg2: "#141824",
    text: "#FFFFFF",
    text2: "#AEB3C2",
    accent: "#00D4FF",
    gradient: "linear-gradient(135deg, #1DA1F2 0%, #7B3FE4 50%, #C83CB9 100%)",
  },

  radius: {
    card: 16,
    btn: 10,
  },

  grid: {
    desktop: { cols: 12, max: 1200, gutter: 24 },
    tablet: { cols: 8 },
    mobile: { cols: 4, pad: 20 },
  },

  components: {
    button: {
      primary: {
        bg: "gradient",
        h: 52,
        className:
          "bg-gradient-primary text-white font-semibold rounded-[10px] h-[52px] px-8 hover:shadow-lg transition-all duration-300",
      },
      secondary: {
        border: "1px solid #FFFFFF20",
        h: 52,
        className:
          "border border-white/20 text-white font-semibold rounded-[10px] h-[52px] px-8 hover:bg-white/5 backdrop-blur-sm transition-all duration-300",
      },
      dark: {
        bg: "#000000",
        h: 56,
        className:
          "bg-black text-white font-semibold rounded-[10px] h-[56px] px-8 hover:bg-gray-900 transition-all duration-300",
      },
    },
    card: {
      bg: "bg2",
      pad: 32,
      border: "1px solid #FFFFFF10",
      hover: "glow",
      className:
        "bg-card-bg p-8 rounded-[16px] border border-white/10 hover:shadow-glow transition-all duration-300",
    },
  },
};

// CSS Custom Properties
export const cssVariables = {
  "--bg-primary": "#0D0F14",
  "--bg-secondary": "#141824",
  "--text-primary": "#FFFFFF",
  "--text-secondary": "#AEB3C2",
  "--accent": "#00D4FF",
  "--gradient-primary":
    "linear-gradient(135deg, #1DA1F2 0%, #7B3FE4 50%, #C83CB9 100%)",
  "--radius-card": "16px",
  "--radius-btn": "10px",
  "--max-width": "1200px",
  "--gutter": "24px",
  "--mobile-pad": "20px",
};
