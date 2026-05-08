---
name: Vortex Electrification
colors:
  surface: '#08132a'
  surface-dim: '#08132a'
  surface-bright: '#2f3952'
  surface-container-lowest: '#030d25'
  surface-container-low: '#101b33'
  surface-container: '#151f37'
  surface-container-high: '#1f2942'
  surface-container-highest: '#2a344d'
  on-surface: '#d9e2ff'
  on-surface-variant: '#c5c6cd'
  inverse-surface: '#d9e2ff'
  inverse-on-surface: '#263049'
  outline: '#8f9097'
  outline-variant: '#44474d'
  surface-tint: '#b9c7e4'
  primary: '#b9c7e4'
  on-primary: '#233148'
  primary-container: '#0a192f'
  on-primary-container: '#74829d'
  inverse-primary: '#515f78'
  secondary: '#dcc748'
  on-secondary: '#383000'
  secondary-container: '#a3910d'
  on-secondary-container: '#302a00'
  tertiary: '#b6c6ed'
  on-tertiary: '#20304f'
  tertiary-container: '#061836'
  on-tertiary-container: '#7282a5'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#b9c7e4'
  on-primary-fixed: '#0d1c32'
  on-primary-fixed-variant: '#39475f'
  secondary-fixed: '#fae361'
  secondary-fixed-dim: '#dcc748'
  on-secondary-fixed: '#201c00'
  on-secondary-fixed-variant: '#514700'
  tertiary-fixed: '#d8e2ff'
  tertiary-fixed-dim: '#b6c6ed'
  on-tertiary-fixed: '#091b39'
  on-tertiary-fixed-variant: '#374767'
  background: '#08132a'
  on-background: '#d9e2ff'
  surface-variant: '#2a344d'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  label-md:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-edge: 40px
  section-gap: 120px
---

## Brand & Style
The brand personality is authoritative, precise, and high-performance. It targets a sophisticated clientele ranging from high-end residential developers to industrial facility managers who value technical mastery over budget-driven solutions. The UI should evoke a sense of controlled energy, stability, and premium craftsmanship.

This design system utilizes a **Modern-Corporate** style with **Glassmorphism** accents. The aesthetic relies on high-contrast technical precision, using deep dark backgrounds to allow "electric" accents and high-quality imagery to pop. The visual narrative is built on "The Flow of Energy"—represented by subtle light-trails, glowing borders, and crisp, geometric layouts that suggest a well-engineered blueprint.

## Colors
The palette is centered on a "Deep Midnight" environment to simulate high-end technical interfaces.
- **Primary (#0A192F):** Used for the global background and deep surfaces to establish authority.
- **Secondary (#F6E05E):** The "Electric Yellow." Use sparingly for primary actions, critical status indicators, and thin "energy" lines.
- **Tertiary (#112240):** A lighter charcoal used for card backgrounds and section differentiation to create depth.
- **Neutral (#CCD6F6):** A cool-toned silver-grey used for secondary text and icons to maintain high readability without the harshness of pure white.
- **Accent Glow:** A semi-transparent version of the secondary yellow (20% opacity) used for subtle outer glows on active components.

## Typography
The typography strategy pairs technical precision with functional clarity. **Space Grotesk** is used for headlines and labels to provide a mechanical, futuristic edge that feels engineered. **Inter** is used for all body copy to ensure maximum legibility at high densities.

Maintain a strict hierarchy. Large headlines should use tighter letter-spacing to feel impactful, while small labels should use increased letter-spacing and uppercase styling to mimic technical diagrams and blueprints.

## Layout & Spacing
The layout follows a **Fixed Grid** model for desktop to maintain a "contained" and premium feel, transitioning to a fluid model for tablet and mobile. 

A 12-column grid is standard. Generous vertical whitespace (120px+) between sections is mandatory to convey a high-end, uncluttered brand image. Alignment should be rigorous; elements should feel "snapped" to the grid as if part of a circuit board. Use the 8px base unit for all internal padding and component spacing.

## Elevation & Depth
Depth is created through **Tonal Layering** and **Glassmorphism** rather than traditional drop shadows. 
- **Base Level:** Primary color (#0A192F).
- **Surface Level:** Tertiary color (#112240) with a subtle 1px border (#233554) to define edges.
- **Overlay Level:** Semi-transparent glass panels with a backdrop blur (12px) and a very thin, top-weighted highlight border to simulate a glass edge.
- **Energy Glow:** Interactive elements may feature a soft, 15px Gaussian blur of the Secondary color behind them when hovered, suggesting a localized power surge.

## Shapes
The shape language is "Soft-Technical." Elements use a subtle 4px (Soft) radius to maintain a modern feel without becoming too friendly or organic. Larger containers (cards, modals) use 8px (rounded-lg). Buttons and input fields should strictly follow the 4px rule to appear architectural. Circles are reserved exclusively for status indicators or specific icon backdrops.

## Components
- **Buttons:** Primary buttons are solid Electric Yellow (#F6E05E) with black text. Secondary buttons are outlined with a 1px border of the neutral color. All buttons use the `label-md` type style.
- **Input Fields:** Dark backgrounds (#112240) with 1px borders. Upon focus, the border changes to the primary yellow with a subtle outer glow.
- **Cards:** Use a "Glass-Industrial" look—dark fill with low-opacity borders. Content inside cards should be heavily padded (32px+).
- **Chips:** Small, rectangular tags with 2px radius. Use for technical specifications or service categories.
- **Status Indicators:** Small glowing dots (e.g., green for "active system," yellow for "maintenance").
- **Technical Specs List:** Use a monospaced-style alignment for numbers and values to emphasize the technical nature of the data.
- **Energy Progress Bars:** Thin, high-contrast lines showing load or capacity, using the electric yellow as the fill color.