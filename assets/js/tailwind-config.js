/* =====================================================
   VORTEX ELECTRICAL - Tailwind Configuration
   Script de configuración compartida para todas las páginas
   ===================================================== */

window.tailwindConfig = {
    darkMode: "class",
    theme: {
        extend: {
            "colors": {
                // Primary Colors
                "primary": "#b9c7e4",
                "on-primary": "#233148",
                "primary-container": "#0a192f",
                "on-primary-container": "#74829d",
                "primary-fixed": "#d6e3ff",
                "primary-fixed-dim": "#b9c7e4",
                "on-primary-fixed": "#0d1c32",
                "on-primary-fixed-variant": "#39475f",
                "inverse-primary": "#515f78",
                
                // Secondary Colors (Orange - Updated from logo)
                "secondary": "#f48c06",
                "on-secondary": "#ffffff",
                "secondary-container": "#a3910d",
                "on-secondary-container": "#302a00",
                "secondary-fixed": "#fae361",
                "secondary-fixed-dim": "#dcc748",
                "on-secondary-fixed": "#201c00",
                "on-secondary-fixed-variant": "#514700",
                
                // Tertiary Colors
                "tertiary": "#b6c6ed",
                "on-tertiary": "#20304f",
                "tertiary-container": "#061836",
                "on-tertiary-container": "#7282a5",
                "tertiary-fixed": "#d8e2ff",
                "tertiary-fixed-dim": "#b6c6ed",
                "on-tertiary-fixed": "#091b39",
                "on-tertiary-fixed-variant": "#374767",
                
                // Surface Colors
                "surface": "#08132a",
                "surface-dim": "#08132a",
                "surface-bright": "#2f3952",
                "surface-container-lowest": "#030d25",
                "surface-container-low": "#101b33",
                "surface-container": "#151f37",
                "surface-container-high": "#1f2942",
                "surface-container-highest": "#2a344d",
                "on-surface": "#d9e2ff",
                "on-surface-variant": "#c5c6cd",
                "surface-variant": "#2a344d",
                "surface-tint": "#b9c7e4",
                "inverse-surface": "#d9e2ff",
                "inverse-on-surface": "#263049",
                
                // Background & Text
                "background": "#08132a",
                "on-background": "#d9e2ff",
                
                // Error Colors
                "error": "#ffb4ab",
                "on-error": "#690005",
                "error-container": "#93000a",
                "on-error-container": "#ffdad6",
                
                // Outline
                "outline": "#8f9097",
                "outline-variant": "#44474d",
                
                // Custom Accents
                "accent-yellow": "#dcc748",
            },
            
            "borderRadius": {
                "DEFAULT": "0.125rem",
                "lg": "0.25rem",
                "xl": "0.5rem",
                "full": "0.75rem"
            },
            
            "spacing": {
                "unit": "8px",
                "section-gap": "120px",
                "margin-edge": "40px",
                "container-max": "1280px",
                "gutter": "24px"
            },
            
            "fontFamily": {
                "body-lg": ["Inter", "sans-serif"],
                "body-md": ["Inter", "sans-serif"],
                "headline-md": ["Space Grotesk", "sans-serif"],
                "label-sm": ["Space Grotesk", "sans-serif"],
                "headline-xl": ["Space Grotesk", "sans-serif"],
                "headline-lg": ["Space Grotesk", "sans-serif"],
                "label-md": ["Space Grotesk", "sans-serif"]
            },
            
            "fontSize": {
                "body-lg": ["18px", {"lineHeight": "1.6", "letterSpacing": "0em", "fontWeight": "400"}],
                "body-md": ["16px", {"lineHeight": "1.6", "letterSpacing": "0em", "fontWeight": "400"}],
                "headline-md": ["32px", {"lineHeight": "1.3", "letterSpacing": "0em", "fontWeight": "600"}],
                "label-sm": ["12px", {"lineHeight": "1.2", "letterSpacing": "0.1em", "fontWeight": "600"}],
                "headline-xl": ["64px", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                "headline-lg": ["48px", {"lineHeight": "1.2", "letterSpacing": "-0.01em", "fontWeight": "600"}],
                "label-md": ["14px", {"lineHeight": "1.2", "letterSpacing": "0.05em", "fontWeight": "500"}]
            }
        },
    },
};

// Initialize Tailwind config if available
if (typeof tailwind !== 'undefined') {
    tailwind.config = window.tailwindConfig;
}
