import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
  	extend: {
  		colors: {
            "on-tertiary-fixed-variant": "#54358a",
            "surface-container-high": "#2c2927",
            "surface-bright": "#3c3936",
            "inverse-surface": "#e8e1dd",
            "on-background": "#e8e1dd",
            "on-primary-fixed": "#2a1700",
            "tertiary-fixed": "#ebdcff",
            "on-surface": "#e8e1dd",
            "tertiary-container": "#c3a1ff",
            "inverse-primary": "#855300",
            "secondary-fixed-dim": "#54d9d9",
            "surface-container-lowest": "#100e0c",
            "surface-container-highest": "#373432",
            "on-primary": "#472a00",
            "primary-fixed-dim": "#ffb95e",
            "inverse-on-surface": "#33302d",
            "on-primary-container": "#613c00",
            "on-secondary": "#003737",
            "surface-dim": "#151311",
            "tertiary-fixed-dim": "#d4bbff",
            "secondary": "#54d9d9",
            "tertiary": "#dac3ff",
            "secondary-container": "#00adad",
            "surface-container": "#221f1d",
            "surface-variant": "#373432",
            "on-tertiary": "#3d1b72",
            "primary": "#ffc276",
            "surface-container-low": "#1e1b19",
            "on-secondary-container": "#003a3a",
            "primary-fixed": "#ffddb8",
            "on-surface-variant": "#d6c3b1",
            "on-primary-fixed-variant": "#653e00",
            "background": "#151311",
            "error": "#ffb4ab",
            "surface": "#151311",
            "on-error": "#690005",
            "on-secondary-fixed-variant": "#004f50",
            "on-secondary-fixed": "#002020",
            "on-tertiary-fixed": "#260058",
            "on-error-container": "#ffdad6",
            "secondary-fixed": "#75f6f6",
            "outline": "#9e8e7d",
            "surface-tint": "#ffb95e",
            "error-container": "#93000a",
            "on-tertiary-container": "#523287",
            "primary-container": "#e8a44a",
            "outline-variant": "#514537"
  		},
  		borderRadius: {
            "DEFAULT": "0.25rem",
            "lg": "0.5rem",
            "xl": "0.75rem",
            "full": "9999px"
  		},
        fontFamily: {
            "headline": ["Cormorant Garamond", "serif"],
            "body": ["Outfit", "sans-serif"],
            "label": ["JetBrains Mono", "monospace"],
            "stats": ["JetBrains Mono", "monospace"]
        },
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
