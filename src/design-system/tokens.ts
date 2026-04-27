/**
 * Design System Tokens
 * Single source of truth for all design values.
 * Light-first theme with 25 topic colors + dark mode enhancement.
 */

export const topicColors = {
  // Core Java Family (Blue Spectrum)
  'core-java':       { primary: '#1565C0', light: '#E3F2FD', dark: '#0D47A1', text: '#0D47A1' },
  'oop':             { primary: '#3949AB', light: '#E8EAF6', dark: '#283593', text: '#1A237E' },
  'exceptions':      { primary: '#0288D1', light: '#E1F5FE', dark: '#01579B', text: '#01579B' },

  // Collections Family (Purple/Pink Spectrum)
  'collections':     { primary: '#7B1FA2', light: '#F3E5F5', dark: '#6A1B9A', text: '#4A148C' },
  'generics':        { primary: '#512DA8', light: '#EDE7F6', dark: '#4527A0', text: '#311B92' },
  'functional':      { primary: '#C2185B', light: '#FCE4EC', dark: '#AD1457', text: '#880E4F' },
  'streams':         { primary: '#AD1457', light: '#F8BBD9', dark: '#880E4F', text: '#880E4F' },

  // Concurrency Family (Orange/Amber Spectrum)
  'multithreading':  { primary: '#E65100', light: '#FFF3E0', dark: '#BF360C', text: '#BF360C' },
  'io':              { primary: '#BF360C', light: '#FBE9E7', dark: '#8D2608', text: '#8D2608' },
  'datetime':        { primary: '#FF8F00', light: '#FFECB3', dark: '#E65100', text: '#E65100' },

  // Advanced Java Family (Red/Brown Spectrum)
  'reflection':      { primary: '#C62828', light: '#FFEBEE', dark: '#B71C1C', text: '#B71C1C' },
  'annotations':     { primary: '#5D4037', light: '#EFEBE9', dark: '#4E342E', text: '#3E2723' },
  'memory':          { primary: '#B71C1C', light: '#FFCDD2', dark: '#8B1515', text: '#8B1515' },
  'jvm':             { primary: '#4E342E', light: '#D7CCC8', dark: '#3E2723', text: '#3E2723' },

  // Spring Family (Green Spectrum)
  'spring-core':     { primary: '#2E7D32', light: '#E8F5E9', dark: '#1B5E20', text: '#1B5E20' },
  'spring-boot':     { primary: '#388E3C', light: '#C8E6C9', dark: '#2E7D32', text: '#1B5E20' },
  'security':        { primary: '#689F38', light: '#DCEDC8', dark: '#558B2F', text: '#33691E' },
  'databases':       { primary: '#558B2F', light: '#F1F8E9', dark: '#33691E', text: '#33691E' },

  // Architecture Family (Teal/Cyan Spectrum)
  'microservices':   { primary: '#00838F', light: '#E0F7FA', dark: '#006064', text: '#006064' },
  'design-patterns': { primary: '#00695C', light: '#E0F2F1', dark: '#004D40', text: '#004D40' },
  'messaging':       { primary: '#00796B', light: '#B2DFDB', dark: '#00695C', text: '#004D40' },

  // DevOps Family (Gray/Slate Spectrum)
  'cloud-devops':    { primary: '#455A64', light: '#ECEFF1', dark: '#37474F', text: '#263238' },
  'cicd':            { primary: '#37474F', light: '#CFD8DC', dark: '#263238', text: '#263238' },
  'testing':         { primary: '#616161', light: '#F5F5F5', dark: '#424242', text: '#212121' },
  'modern-java':     { primary: '#F9A825', light: '#FFF8E1', dark: '#F57F17', text: '#E65100' },
} as const

export type TopicKey = keyof typeof topicColors

export const tokens = {
  colors: {
    // Light theme (default)
    light: {
      background: '#FFFFFF',
      surface: '#F8F9FB',
      elevated: '#F1F3F5',
      card: '#FFFFFF',
      border: '#E4E4E7',
      borderHover: '#D4D4D8',
    },

    // Dark theme
    dark: {
      background: '#09090B',
      surface: '#18181B',
      elevated: '#27272A',
      card: '#1E1E22',
      border: '#3F3F46',
      borderHover: '#52525B',
    },

    // Neutral scale
    gray: {
      50: '#FAFAFA',
      100: '#F4F4F5',
      200: '#E4E4E7',
      300: '#D4D4D8',
      400: '#A1A1AA',
      500: '#71717A',
      600: '#52525B',
      700: '#3F3F46',
      800: '#27272A',
      900: '#18181B',
      950: '#09090B',
    },

    // Semantic
    success: { DEFAULT: '#10B981', light: '#D1FAE5', dark: '#059669' },
    warning: { DEFAULT: '#F59E0B', light: '#FEF3C7', dark: '#D97706' },
    error:   { DEFAULT: '#EF4444', light: '#FEE2E2', dark: '#DC2626' },
    info:    { DEFAULT: '#3B82F6', light: '#DBEAFE', dark: '#2563EB' },

    // Brand accent (from files/ — used sparingly for glows/effects)
    accent: {
      teal: '#00FFC6',
      violet: '#8A63D2',
      amber: '#FFB84D',
    },
  },

  fontFamily: {
    sans: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
    mono: ['Geist Mono', 'JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
    display: ['Cal Sans', 'Geist', 'system-ui', 'sans-serif'],
  },

  fontSize: {
    '2xs': '0.625rem',   // 10px
    xs: '0.75rem',       // 12px
    sm: '0.875rem',      // 14px
    base: '1rem',        // 16px
    lg: '1.125rem',      // 18px
    xl: '1.25rem',       // 20px
    '2xl': '1.5rem',     // 24px
    '3xl': '1.875rem',   // 30px
    '4xl': '2.25rem',    // 36px
    '5xl': '3rem',       // 48px
  },

  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
    '4xl': '6rem',
  },

  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    '2xl': '24px',
    full: '9999px',
  },

  shadows: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    glow: (color: string) => `0 0 30px ${color}40`,
  },

  animation: {
    duration: {
      fast: '150ms',
      normal: '300ms',
      slow: '500ms',
    },
    easing: {
      default: 'cubic-bezier(0.4, 0, 0.2, 1)',
      spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    },
  },
} as const

export type Tokens = typeof tokens
