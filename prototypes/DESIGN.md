---
name: Nocturnal Gold
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1b1b1b'
  surface-container: '#1f1f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#303030'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#ffb0ca'
  on-secondary: '#640036'
  secondary-container: '#ff479c'
  on-secondary-container: '#58002f'
  tertiary: '#92d7ff'
  on-tertiary: '#003549'
  tertiary-container: '#17c0ff'
  on-tertiary-container: '#004b66'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#ffd9e3'
  secondary-fixed-dim: '#ffb0ca'
  on-secondary-fixed: '#3e001f'
  on-secondary-fixed-variant: '#8d004e'
  tertiary-fixed: '#c3e8ff'
  tertiary-fixed-dim: '#7ad0ff'
  on-tertiary-fixed: '#001e2c'
  on-tertiary-fixed-variant: '#004c69'
  background: '#131313'
  on-background: '#e2e2e2'
  surface-variant: '#353535'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1200px
  gutter: 20px
---

## Brand & Style

The design system is engineered to capture the high-energy, premium nature of event planning in El Salvador. It targets a clientele seeking a blend of professional reliability and vibrant celebration. The visual direction is **High-Contrast Premium**, utilizing a deep black foundation to make metallic accents and neon highlights pop with cinematic intensity.

The aesthetic marries the sophistication of luxury branding with the electric energy of live events. By using **Glassmorphism** and **Soft Neon Glows**, the interface gains depth and dimensionality without cluttering the user experience. The emotional response is one of excitement, exclusivity, and confidence.

## Colors

The palette is anchored by **Deep Black (#000000)**, which serves as the canvas for all interactions. **Metallic Gold (#D4AF37)** is the primary signature color, reserved for high-level branding, primary calls to action, and premium status indicators. 

Vibrancy is injected through a suite of neon accents:
- **Neon Pink & Electric Blue:** Used for interactive elements like hover states, active navigation, and category filtering.
- **Neon Green & Yellow:** Utilized sparingly for success states, special highlights, and decorative "glow" orbs that sit behind glass layers.
- **Pure White (#FFFFFF):** Reserved strictly for high-readability body text and essential iconography.

## Typography

This design system utilizes **Montserrat** across all levels to maintain a bold, geometric, and modern presence. 

- **Display & Headlines:** Use heavy weights (700) with slight negative letter-spacing for a high-impact, editorial feel.
- **Body Text:** Use regular weights (400) for clarity against the dark background. Ensure line-height is generous (1.6) to prevent text from feeling cramped on mobile screens.
- **Labels:** Labels and small metadata should use uppercase with increased letter spacing to provide a "premium badge" aesthetic, especially when paired with Metallic Gold.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid** model. While the content is constrained to a 1200px container on desktop, the internal spacing relies on a strict 8px grid system. 

- **Mobile-First:** Prioritize vertical stacking with 20px side margins. 
- **Grids:** Use a 12-column grid for desktop and a 2-column grid for mobile.
- **Overflow:** The design system forbids horizontal overflow. All "vibrant" elements like neon glows are to be implemented as absolute-positioned background decorations with `overflow: hidden` on their parent containers to ensure a clean, sharp edge.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Glassmorphism**:
- **Level 0 (Background):** Pure #000000.
- **Level 1 (Cards/Surfaces):** Semi-transparent black (rgba(255, 255, 255, 0.05)) with a 12px backdrop blur.
- **Level 2 (Modals/Popovers):** Slightly lighter transparent surface with a subtle 1px border in rgba(255, 255, 255, 0.1).

**Neon Glows:** Apply `box-shadow` or `drop-shadow` using neon colors with high blur (20px-40px) and low opacity (0.3) to represent active or "featured" states. This creates a sense of light emitting from the UI.

## Shapes

The shape language is **Rounded**, balancing the aggressive high-contrast colors with approachable corners. 
- **Standard UI Elements:** Use a 0.5rem (8px) radius for buttons and input fields.
- **Large Components:** Cards and containers use a 1rem (16px) radius to emphasize the "glass" panel effect.
- **Decorative Elements:** Use perfectly circular shapes for background neon orbs to maintain a soft, organic glow.

## Components

### Buttons
- **Primary:** Metallic Gold background with black text. Bold weight. No shadow, but a subtle inner-glow on hover.
- **Secondary/Action:** Ghost style with a 2px Neon Pink or Electric Blue border and matching text.
- **Floating Action:** Circular buttons with a soft neon glow matching the icon color.

### Cards
Cards are the primary container. They must feature a **Glassmorphism** effect: a dark tint, 12px blur, and a very thin (1px) white border at 10% opacity. For "Featured Events," add a bottom-edge glow in one of the accent neon colors.

### Input Fields
Inputs should be dark with a subtle bottom border in Gold or White. On focus, the border transitions to a neon glow (Electric Blue) to signal activity.

### Chips & Tags
Used for event categories (e.g., "Social," "Publicity"). These use small, pill-shaped outlines with the neon colors, creating a "neon sign" aesthetic for metadata.

### Lists & Navigation
Navigation items should have a Gold underline or "neon dot" indicator when active. Lists should have high padding (16px) between items to ensure a premium, airy feel despite the dark theme.