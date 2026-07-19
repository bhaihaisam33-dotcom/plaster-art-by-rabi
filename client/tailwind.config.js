/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Theme-aware tokens — these flip automatically between light/dark
        // because they read CSS variables defined in index.css (:root / .dark).
        // NOTE: token NAMES are unchanged from the old "plaster/mold" theme on
        // purpose — every page already references these class names, so a
        // brand-new look ships just by changing the values here + the CSS
        // variables, with zero per-page edits required.
        plaster: {
          DEFAULT: "rgb(var(--c-plaster) / <alpha-value>)",
          deep: "rgb(var(--c-plaster-deep) / <alpha-value>)",
        },
        mold: {
          DEFAULT: "rgb(var(--c-mold) / <alpha-value>)",
          soft: "rgb(var(--c-mold-soft) / <alpha-value>)",
        },
        clay: {
          text: "rgb(var(--c-clay-text) / <alpha-value>)",
          muted: "rgb(var(--c-clay-muted) / <alpha-value>)",
        },
        // Static brand tokens — these NEVER flip, used for permanently-dark
        // surfaces (footer, CTA bands, buttons, badges) so brand identity
        // stays consistent in both themes
        ebony: {
          DEFAULT: "#0B0B14",
          soft: "#181826",
        },
        bone: "#F6F6FA",
        // Primary brand accent — vivid indigo/violet (was a muted bronze).
        // Used for every primary action: buttons, links, active states.
        bronze: {
          DEFAULT: "#5B4FE8",
          light: "#7B6FF5",
          dark: "#4338CA",
        },
        // Secondary accent — fresh emerald (was a muted sage). Used for
        // success states, "processing" badges, secondary highlights.
        sage: {
          DEFAULT: "#10B981",
          light: "#34D399",
        },
      },
      fontFamily: {
        // Bold, geometric, modern headline font (was a soft editorial serif)
        display: ["Outfit", "sans-serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        // Clean, uniform, modern radii (was an asymmetric "hand-poured" blob
        // shape) — every card/button/image across the site picks this up
        // automatically since they all use these same class names.
        organic: "1.25rem",
        "organic-sm": "0.875rem",
        "organic-rev": "1.25rem",
      },
      boxShadow: {
        relief:
          "0 1px 0 rgba(255,255,255,0.5) inset, 0 16px 36px -18px rgba(11,11,20,0.22), 0 6px 14px -10px rgba(11,11,20,0.14)",
        "relief-lg":
          "0 1px 0 rgba(255,255,255,0.55) inset, 0 26px 56px -22px rgba(11,11,20,0.28), 0 10px 20px -12px rgba(11,11,20,0.18)",
        "relief-sm":
          "0 1px 0 rgba(255,255,255,0.4) inset, 0 6px 18px -10px rgba(11,11,20,0.16)",
        glass: "0 8px 32px rgba(11,11,20,0.10)",
      },
      backdropBlur: {
        glass: "16px",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out forwards",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        "pour-in": "pourIn 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        shimmer: "shimmer 2.4s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pourIn: {
          "0%": { opacity: 0, transform: "scale(0.92) translateY(18px)" },
          "100%": { opacity: 1, transform: "scale(1) translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
