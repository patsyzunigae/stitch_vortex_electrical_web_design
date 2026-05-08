/*=====================================================
  VORTEX ELECTRICAL - Design System Reference
  Guía rápida de colores, tipografía y espaciado
  ===================================================== */

/* ============================================
   SISTEMA DE COLORES
   ============================================ */

/* PRIMARY COLORS */
primary: #b9c7e4;                    /* Azul claro principal */
on-primary: #233148;                 /* Texto sobre primary */
primary-container: #0a192f;          /* Contenedor primary oscuro */
on-primary-container: #74829d;       /* Texto sobre contenedor */

/* SECONDARY COLORS - ORANGE ACCENT */
secondary: #f48c06;                  /* Naranja (color CTA principal) */
on-secondary: #ffffff;               /* Texto blanco sobre naranja */
secondary-container: #a3910d;        /* Contenedor naranja oscuro */
on-secondary-container: #302a00;     /* Texto oscuro sobre contenedor */

/* SURFACE COLORS - BACKGROUNDS */
surface: #08132a;                    /* Fondo oscuro principal */
surface-dim: #08132a;                /* Superficie oscura */
surface-bright: #2f3952;             /* Superficie clara */
surface-container-lowest: #030d25;   /* Más oscuro que surface */
surface-container-low: #101b33;      /* Ligeramente más claro */
surface-container: #151f37;          /* Normal */
surface-container-high: #1f2942;     /* Más claro */
surface-container-highest: #2a344d;  /* El más claro */

/* TEXT COLORS */
on-surface: #d9e2ff;                 /* Texto principal (blanco/azul claro) */
on-surface-variant: #c5c6cd;         /* Texto secundario más gris */
on-background: #d9e2ff;              /* Texto sobre fondo */

/* BACKGROUND */
background: #08132a;                 /* Fondo de página */

/* BORDERS & OUTLINES */
outline: #8f9097;                    /* Bordes normales */
outline-variant: #44474d;            /* Bordes oscuros */

/* TERTIARY (Accent secundario) */
tertiary: #b6c6ed;                   /* Azul claro secundario */
on-tertiary: #20304f;                /* Texto sobre tertiary */

/* SPECIAL ACCENTS */
accent-yellow: #dcc748;              /* Amarillo/oro para acentos */
error: #ffb4ab;                      /* Rojo para errores */
on-error: #690005;                   /* Texto sobre error */

/* ============================================
   TIPOGRAFÍA - FONT FAMILIES
   ============================================ */

/* Headlines - Space Grotesk (Bold, Premium) */
font-family: 'Space Grotesk', sans-serif;
   font-weight: 500;  /* Medium */
   font-weight: 600;  /* Semibold */
   font-weight: 700;  /* Bold */

/* Body Text - Inter (Regular, Legible) */
font-family: 'Inter', sans-serif;
   font-weight: 400;  /* Regular */
   font-weight: 500;  /* Medium */
   font-weight: 600;  /* Semibold */

/* ============================================
   TAMAÑOS DE TIPOGRAFÍA
   ============================================ */

headline-xl:
   font-size: 64px
   font-weight: 700
   line-height: 1.1
   letter-spacing: -0.02em
   → Usado para: Títulos principales de página

headline-lg:
   font-size: 48px
   font-weight: 600
   line-height: 1.2
   letter-spacing: -0.01em
   → Usado para: Títulos de secciones grandes

headline-md:
   font-size: 32px
   font-weight: 600
   line-height: 1.3
   letter-spacing: 0em
   → Usado para: Subtítulos y cards principales

body-lg:
   font-size: 18px
   font-weight: 400
   line-height: 1.6
   letter-spacing: 0em
   → Usado para: Párrafos largos en secciones hero

body-md:
   font-size: 16px
   font-weight: 400
   line-height: 1.6
   letter-spacing: 0em
   → Usado para: Texto normal en cards y párrafos

label-md:
   font-size: 14px
   font-weight: 500
   line-height: 1.2
   letter-spacing: 0.05em
   → Usado para: Etiquetas y botones

label-sm:
   font-size: 12px
   font-weight: 600
   line-height: 1.2
   letter-spacing: 0.1em
   → Usado para: Badges y pequeños textos

/* ============================================
   SISTEMA DE ESPACIADO
   ============================================ */

unit: 8px                           /* Unidad base de espaciado */
gutter: 24px                        /* Espacio entre columnas */
margin-edge: 40px                   /* Margen horizontal en páginas */
section-gap: 120px                  /* Espacio entre secciones */
container-max: 1280px               /* Ancho máximo del contenedor */

/* Escala de espaciado recomendada: */
4px   = 0.5 * unit
8px   = 1 * unit (base)
16px  = 2 * unit
24px  = 3 * unit (gutter)
32px  = 4 * unit
40px  = 5 * unit (margin-edge)
48px  = 6 * unit
56px  = 7 * unit
64px  = 8 * unit
120px = 15 * unit (section-gap)

/* ============================================
   BORDER RADIUS
   ============================================ */

rounded-DEFAULT: 0.125rem   (2px)  → Bordes muy sutiles
rounded-lg:      0.25rem    (4px)  → Bordes sutiles
rounded-xl:      0.5rem     (8px)  → Bordes normales
rounded-full:    0.75rem    (12px) → Bordes redondeados

/* ============================================
   COMPONENTES COMUNES
   ============================================ */

/* Glass Panel - Panel con efecto vidrio esmerilado */
.glass-panel {
    background: rgba(17, 34, 64, 0.7);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(35, 53, 84, 0.5);
}

/* Energy Glow - Efecto brillo naranja al hover */
.energy-glow:hover {
    box-shadow: 0 0 25px -5px rgba(244, 140, 6, 0.3);
}

/* Circuit Pattern - Patrón de puntos sutil */
.circuit-pattern {
    background-image: radial-gradient(#233554 0.5px, transparent 0.5px);
    background-size: 24px 24px;
}

/* Text Gradient Orange - Texto con gradiente naranja */
.text-gradient-orange {
    background: linear-gradient(135deg, #f48c06 0%, #ffb703 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

/* ============================================
   BREAKPOINTS RESPONSIVE
   ============================================ */

Mobile:   320px - 480px    → Smartphones
Tablet:   481px - 768px    → Tablets pequeñas
Tablet+:  769px - 1024px   → Tablets grandes
Desktop:  1025px+          → Computadoras

/* Tailwind Breakpoints Utilizados: */
md:       768px   (Tablet+)
lg:       1024px  (Desktop)

/* ============================================
   EJEMPLOS DE USO EN TAILWIND
   ============================================ */

/* Tamaño adaptable */
<h1 class="font-headline-xl text-headline-xl md:text-headline-lg">
    Título que escala según pantalla
</h1>

/* Color consistente */
<button class="bg-secondary text-on-secondary hover:brightness-110">
    Botón con colores de tema
</button>

/* Espaciado proporcional */
<section class="py-section-gap px-margin-edge">
    Sección con espaciado correcto
</section>

/* Glass effect */
<div class="glass-panel p-10 energy-glow">
    Contenedor con efecto vidrio
</div>

/* Responsive grid */
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
    Grilla que cambia según pantalla
</div>

/* ============================================
   GUÍA DE CONSISTENCIA
   ============================================ */

SIEMPRE USAR:
✅ bg-secondary para botones CTA
✅ text-on-surface para texto principal
✅ text-on-surface-variant para texto secundario
✅ glass-panel para contenedores elevados
✅ gap-gutter para espaciado entre elementos
✅ py-section-gap para separar secciones

NUNCA USAR:
❌ Colores hardcodeados (siempre usar variables)
❌ Tamaños de fuente específicos (usar classes)
❌ Espaciados arbitrarios (usar escala de 8px)
❌ Múltiples sistemas de colores (usar el definido)

/* ============================================
   CHECKLIST ANTES DE PUBLICAR
   ============================================ */

□ Todos los textos usan clases de tipografía
□ Todos los botones usan colores de tema
□ Espaciado sigue múltiplos de 8px
□ Responsive funciona en 480px, 768px, 1024px
□ Sin colores hardcodeados en CSS
□ Sin bordes sin color de tema
□ Sin tamaños de fuente arbitrarios
□ Glass panels en lugares apropiados
□ Efectos hover definidos
□ Accesibilidad de contraste suficiente

/* FIN DEL DESIGN SYSTEM */
