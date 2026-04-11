export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: "hsl(var(--primary))",
                muted: "hsl(var(--muted))",
                "muted-foreground": "hsl(var(--muted-foreground))",
                card: "hsl(var(--card))",
                border: "hsl(var(--border))",
                "ocean-deep": "hsl(220 45% 7%)",
                "ocean-light": "hsl(190 100% 70%)",
                "coral": "hsl(345 65% 65%)",
                "coral-glow": "hsl(340 70% 75%)",
                "bioluminescent": "hsl(190 100% 70%)",
            },
            fontFamily: {
                heading: ["'Outfit'", "sans-serif"],
                sans: ["'Plus Jakarta Sans'", "sans-serif"],
            },
            animation: {
                float: "float 6s ease-in-out infinite",
                drift: "drift 10s ease-in-out infinite",
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-15px) rotate(2deg)" },
                },
                drift: {
                    "0%, 100%": { transform: "translate(0, 0)" },
                    "50%": { transform: "translate(20px, 15px)" },
                },
                "accordion-down": {
                    from: { height: "0" },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: "0" },
                },
            },
        },
    },
    plugins: [],
};