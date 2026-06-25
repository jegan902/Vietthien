import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    //  BREAKPOINTS
    screens: {
      sm: "480px", // mobile lớn
      md: "768px", // tablet
      lg: "1024px", // laptop
      xl: "1280px", // desktop
      "2xl": "1536px",
    },
    extend: {
      // COLORS
      colors: {
        primary: "#00A39A",
        primaryDark: "#075E59",
        primaryHover: "#00A39A",
        secondary: "#DBB653",
        background: "#ffffffff",
        text: "#000000",
        white: "#ffffff",
        gray: "#666666",
        error: "#ff002a",
        success: "#008748",

        main: {
          0: "#a2cebd",
          1: "#8fc4af",
          2: "#7dbaa2",
          3: "#6ab195",
          4: "#58a787",
          5: "#459d7a",
          6: "#3e8d6e",
          7: "#377e62",
          8: "#306e55",
          9: "#295e49",
        },

        second: {
          0: "#424955",
          1: "#323842",
          2: "#171A1F",
          3: "#459D7A",
          4: "#fbf9f5ff",
          5: "#EC5A77",
          6: "#323842",
          7: "#323842",
          8: "#323842",
          9: "#323842",
        },
      },

      //  FONT

      fontFamily: {
        montserrat: ["var(--font-montserrat)", "sans-serif"],
        dancing: ["var(--font-dancing-script)", "cursive"],
      },

      //  BORDER RADIUS
      borderRadius: {
        xs: "4px",
        sm: "6px",
        md: "8px",
        lg: "10px",
        xl: "12px",
        round: "9999px",
      },

      //  SHADOWS
      boxShadow: {
        sm: "0 1px 2px rgba(0,0,0,0.05)",
        md: "0 4px 6px rgba(0,0,0,0.1)",
        lg: "0 10px 15px rgba(0,0,0,0.15)",

        button:
          "0 8px 22px rgba(0, 135, 72, 0.35), 0 2px 4px rgba(0, 135, 72, 0.2)",

        "button-hover":
          "0 12px 28px rgba(41, 135, 212, 0.3), 0 2px 6px rgba(136, 130, 223, 0.2)",
      },

      //  TRANSITION
      transitionTimingFunction: {
        default: "cubic-bezier(0.4, 0, 0.2, 1)",
      },

      transitionDuration: {
        DEFAULT: "250ms",
      },

      //  GRADIENT UTILS
      backgroundImage: {
        "gradient-primary":
          "linear-gradient(to right, #0D5735 3.3%, #008748 51.9%, #0D5735 99.5%)",

        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },

      //  Z-INDEX (CÁI NÀO DÙNG MỚI KHAI)
      zIndex: {
        background: "0",
        mask: "5",
        card: "10",
        under_header: "90",
        header: "100",
        above_header: "110",
        dropdown: "200",
        modal: "500",
        toast: "1000",
      },

      animation: {
        "slide-ltr": "slide-ltr 30s linear infinite",
        "slide-rtl": "slide-rtl 30s linear infinite",
        float: "float 2s ease-in-out infinite",

        // NEW
        "mascot-walk": "mascot-walk 1.8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-18px)" },
        },

        // NEW WALK CYCLE
        "mascot-walk": {
          "0%": {
            transform: "rotate(-4deg) translateY(6px)",
          },
          "20%": {
            transform: "rotate(0deg) translateY(-4px)",
          },
          "40%": {
            transform: "rotate(5deg) translateY(6px)",
          },
          "60%": {
            transform: "rotate(2deg) translateY(2px)",
          },
          "80%": {
            transform: "rotate(-3deg) translateY(5px)",
          },
          "100%": {
            transform: "rotate(-4deg) translateY(6px)",
          },
        },

        "slide-ltr": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "slide-rtl": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
    },
  },

  plugins: [],
};

export default config;
