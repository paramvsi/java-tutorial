/**
 * Design System Tokens
 * This is the single source of truth for all design values
 * NEVER hardcode values in components - always import from here
 */

export const tokens = {
  colors: {
    // Dark theme palette
    dark: {
      void: '#020205',        // Deepest background
      graphite: '#0D1117',    // Primary background
      carbon: '#1E232B',      // Card/elevated surface
      elevated: '#30363D',    // Highest elevation
      border: 'rgba(48, 54, 61, 0.3)',
      borderHover: 'rgba(48, 54, 61, 0.5)',
    },
    
    // Light theme palette
    light: {
      base: '#FFFFFF',        // Primary background
      surface: '#F8F9FB',     // Secondary background
      elevated: '#F1F3F5',    // Card surface
      border: 'rgba(0, 0, 0, 0.08)',
      borderHover: 'rgba(0, 0, 0, 0.12)',
    },
    
    // Brand colors (consistent across themes)
    brand: {
      teal: '#00FFC6',        // Primary brand color
      tealDark: '#00B894',    // Teal for light mode
      mint: '#4BF3D5',        // Secondary teal
      aqua: '#66FFD9',        // Lightest teal
      deepTeal: '#00D9A3',    // Darkest teal
      
      violet: '#8A63D2',      // Secondary brand color
      violetLight: '#A77EE6',
      violetDark: '#6C5CE7',
      
      amber: '#FFB84D',       // Warning/energy color
      amberLight: '#FFCB7D',
      amberDark: '#F39C12',
      
      cobalt: '#3A7BD5',      // Info color
      cobaltLight: '#5A9BF5',
      cobaltDark: '#0984E3',
      
      error: '#FF4757',       // Error color
      errorLight: '#FF6B7A',
      errorDark: '#E74C3C',
    },
    
    // Text colors
    text: {
      // Dark theme text
      darkPrimary: '#E6EDF3',
      darkSecondary: '#9BA1A6',
      darkMuted: '#6B737B',
      darkDisabled: '#484F58',
      
      // Light theme text
      lightPrimary: '#1A1D23',
      lightSecondary: '#495057',
      lightMuted: '#868E96',
      lightDisabled: '#ADB5BD',
    },
    
    // Semantic colors
    semantic: {
      success: '#00FFC6',
      warning: '#FFB84D',
      error: '#FF4757',
      info: '#3A7BD5',
    },
  },
  
  spacing: {
    xs: '0.25rem',    // 4px
    sm: '0.5rem',     // 8px
    md: '1rem',       // 16px
    lg: '1.5rem',     // 24px
    xl: '2rem',       // 32px
    '2xl': '3rem',    // 48px
    '3xl': '4rem',    // 64px
    '4xl': '6rem',    // 96px
    '5xl': '8rem',    // 128px
  },
  
  fontSize: {
    '2xs': ['0.625rem', { lineHeight: '0.875rem' }],  // 10px
    xs: ['0.75rem', { lineHeight: '1rem' }],          // 12px
    sm: ['0.875rem', { lineHeight: '1.25rem' }],      // 14px
    base: ['1rem', { lineHeight: '1.5rem' }],         // 16px
    lg: ['1.125rem', { lineHeight: '1.75rem' }],      // 18px
    xl: ['1.25rem', { lineHeight: '1.75rem' }],       // 20px
    '2xl': ['1.5rem', { lineHeight: '2rem' }],        // 24px
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }],   // 30px
    '4xl': ['2.25rem', { lineHeight: '2.5rem' }],     // 36px
    '5xl': ['3rem', { lineHeight: '1' }],             // 48px
    '6xl': ['3.75rem', { lineHeight: '1' }],          // 60px
  },
  
  fontFamily: {
    code: ['JetBrains Mono', 'Consolas', 'Monaco', 'monospace'],
    display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
    ui: ['IBM Plex Mono', 'SF Mono', 'monospace'],
    sans: ['Inter', 'system-ui', 'sans-serif'],
  },
  
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  
  borderRadius: {
    none: '0',
    sm: '0.25rem',    // 4px
    md: '0.5rem',     // 8px
    lg: '0.75rem',    // 12px
    xl: '1rem',       // 16px
    '2xl': '1.5rem',  // 24px
    '3xl': '2rem',    // 32px
    full: '9999px',
  },
  
  animation: {
    duration: {
      instant: '0ms',
      fast: '150ms',
      normal: '300ms',
      slow: '500ms',
      slower: '700ms',
      slowest: '1000ms',
    },
    
    easing: {
      linear: 'linear',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    },
  },
  
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
    
    // Glow shadows
    glowTeal: '0 0 40px rgba(0, 255, 198, 0.5)',
    glowViolet: '0 0 40px rgba(138, 99, 210, 0.5)',
    glowAmber: '0 0 40px rgba(255, 184, 77, 0.5)',
  },
  
  gradients: {
    // Primary gradients
    tealGlow: 'linear-gradient(135deg, #00FFC6 0%, #00D9FF 100%)',
    tealFade: 'linear-gradient(180deg, #00FFC6 0%, transparent 100%)',
    violetDream: 'linear-gradient(135deg, #8A63D2 0%, #3A7BD5 100%)',
    amberSunset: 'linear-gradient(135deg, #FFB84D 0%, #FF8C42 100%)',
    
    // Dark theme gradients
    darkMesh: 'linear-gradient(135deg, #0D1117 0%, #1E232B 50%, #0D1117 100%)',
    darkGlass: 'linear-gradient(135deg, rgba(30, 35, 43, 0.8) 0%, rgba(13, 17, 23, 0.6) 100%)',
    
    // Light theme gradients
    lightMesh: 'linear-gradient(135deg, #FFFFFF 0%, #F8F9FB 50%, #FFFFFF 100%)',
    lightGlass: 'linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(248, 249, 251, 0.6) 100%)',
    
    // Special effects
    shimmer: 'linear-gradient(90deg, transparent, rgba(0, 255, 198, 0.3), transparent)',
    rainbow: 'linear-gradient(90deg, #FF4757, #FFB84D, #00FFC6, #3A7BD5, #8A63D2)',
  },
  
  blur: {
    none: '0',
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    '2xl': '24px',
  },
  
  zIndex: {
    base: 0,
    dropdown: 1000,
    sticky: 1100,
    fixed: 1200,
    modalBackdrop: 1300,
    modal: 1400,
    popover: 1500,
    tooltip: 1600,
    notification: 1700,
    maximum: 9999,
  },
} as const

// Type exports for TypeScript
export type Colors = typeof tokens.colors
export type Spacing = typeof tokens.spacing
export type FontSize = typeof tokens.fontSize
export type Animation = typeof tokens.animation
export type Gradients = typeof tokens.gradients

// Utility function to get CSS variables
export const getCSSVariable = (path: string): string => {
  return `var(--${path.replace(/\./g, '-')})`
}

// Export individual token groups for easier imports
export const { colors, spacing, fontSize, fontFamily, animation, gradients } = tokens