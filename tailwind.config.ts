import type { Config } from "tailwindcss";

/** Every color is an LCH triplet from src/index.css, so alpha modifiers (bg-ink/10) work. */
const lch = (v: string) => `lch(var(--${v}) / <alpha-value>)`;

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        // SABER tokens
        surface: { DEFAULT: lch("surface"), raised: lch("raised"), panel: lch("panel"), hover: lch("hover") },
        line: { DEFAULT: lch("line"), 2: lch("line-2") },
        ink: { DEFAULT: lch("ink"), 2: lch("ink-2"), 3: lch("ink-3"), 4: lch("ink-4") },
        btn: { DEFAULT: lch("btn"), ink: lch("btn-ink") },

        // shadcn/ui aliases
        border: lch("border"),
        input: lch("input"),
        ring: lch("ring"),
        background: lch("background"),
        foreground: lch("foreground"),
        primary: { DEFAULT: lch("primary"), foreground: lch("primary-foreground") },
        secondary: { DEFAULT: lch("secondary"), foreground: lch("secondary-foreground") },
        destructive: { DEFAULT: lch("destructive"), foreground: lch("destructive-foreground") },
        muted: { DEFAULT: lch("muted"), foreground: lch("muted-foreground") },
        accent: { DEFAULT: lch("accent"), foreground: lch("accent-foreground") },
        popover: { DEFAULT: lch("popover"), foreground: lch("popover-foreground") },
        card: { DEFAULT: lch("card"), foreground: lch("card-foreground") },
        sidebar: {
          DEFAULT: lch("raised"),
          foreground: lch("ink"),
          primary: lch("ink"),
          "primary-foreground": lch("surface"),
          accent: lch("hover"),
          "accent-foreground": lch("ink"),
          border: lch("line"),
          ring: lch("ink-3"),
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      // Type scale, modelled on linear.app: one medium weight (510) for headings
      // and controls, letter-spacing that tightens as size grows, and a short,
      // fixed set of sizes used everywhere.
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
        "display-1": ["4rem", { lineHeight: "1.06", letterSpacing: "-0.022em", fontWeight: "510" }], // 64
        "display-2": ["3.25rem", { lineHeight: "1.08", letterSpacing: "-0.022em", fontWeight: "510" }], // 52
        "display-3": ["2.5rem", { lineHeight: "1.1", letterSpacing: "-0.022em", fontWeight: "510" }], // 40
        "title-1": ["2rem", { lineHeight: "1.125", letterSpacing: "-0.022em", fontWeight: "510" }], // 32
        "title-2": ["1.5rem", { lineHeight: "1.25", letterSpacing: "-0.012em", fontWeight: "510" }], // 24
        "title-3": ["1.25rem", { lineHeight: "1.33", letterSpacing: "-0.012em", fontWeight: "510" }], // 20
        lead: ["1.1875rem", { lineHeight: "1.55", letterSpacing: "-0.012em" }], // 19
        large: ["1.0625rem", { lineHeight: "1.6", letterSpacing: "-0.012em" }], // 17
        regular: ["0.9375rem", { lineHeight: "1.6", letterSpacing: "-0.011em" }], // 15
        small: ["0.875rem", { lineHeight: "1.5", letterSpacing: "-0.006em" }], // 14
        mini: ["0.8125rem", { lineHeight: "1.5", letterSpacing: "-0.003em" }], // 13
        micro: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0" }], // 12
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
