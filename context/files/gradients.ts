/**
 * Gradient Library
 * Predefined gradients for consistent use across the application
 * Import: import { gradients } from '@/design-system/gradients'
 */

export const gradients = {
  // Primary Brand Gradients
  primary: {
    tealGlow: 'linear-gradient(135deg, #00FFC6 0%, #00D9FF 100%)',
    tealFade: 'linear-gradient(180deg, #00FFC6 0%, transparent 100%)',
    tealRadial: 'radial-gradient(circle at center, #00FFC6 0%, transparent 70%)',
    tealShimmer: 'linear-gradient(90deg, transparent, rgba(0, 255, 198, 0.3), transparent)',
  },
  
  // Secondary Brand Gradients
  secondary: {
    violetDream: 'linear-gradient(135deg, #8A63D2 0%, #3A7BD5 100%)',
    violetFade: 'linear-gradient(180deg, #8A63D2 0%, transparent 100%)',
    violetRadial: 'radial-gradient(circle at center, #8A63D2 0%, transparent 70%)',
  },
  
  // Accent Gradients
  accent: {
    amberSunset: 'linear-gradient(135deg, #FFB84D 0%, #FF8C42 100%)',
    amberPulse: 'radial-gradient(circle at center, #FFB84D 0%, #FF8C42 50%, transparent 100%)',
    cobaltDepth: 'linear-gradient(135deg, #3A7BD5 0%, #0984E3 100%)',
    errorGlow: 'linear-gradient(135deg, #FF4757 0%, #C44569 100%)',
  },
  
  // Dark Theme Gradients
  dark: {
    mesh: 'linear-gradient(135deg, #0D1117 0%, #1E232B 50%, #0D1117 100%)',
    glass: 'linear-gradient(135deg, rgba(30, 35, 43, 0.8) 0%, rgba(13, 17, 23, 0.6) 100%)',
    subtle: 'linear-gradient(135deg, rgba(13, 17, 23, 0.95) 0%, rgba(30, 35, 43, 0.95) 100%)',
    voidFade: 'linear-gradient(180deg, #020205 0%, #0D1117 100%)',
  },
  
  // Light Theme Gradients
  light: {
    mesh: 'linear-gradient(135deg, #FFFFFF 0%, #F8F9FB 50%, #FFFFFF 100%)',
    glass: 'linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(248, 249, 251, 0.6) 100%)',
    subtle: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(241, 243, 245, 0.95) 100%)',
    cloudFade: 'linear-gradient(180deg, #FFFFFF 0%, #F1F3F5 100%)',
  },
  
  // Special Effects
  effects: {
    hologram: `linear-gradient(
      45deg,
      #00FFC6 0%,
      #4BF3D5 20%,
      #8A63D2 40%,
      #3A7BD5 60%,
      #00FFC6 80%,
      #4BF3D5 100%
    )`,
    rainbow: 'linear-gradient(90deg, #FF4757, #FFB84D, #00FFC6, #3A7BD5, #8A63D2)',
    aurora: `linear-gradient(
      135deg,
      rgba(0, 255, 198, 0.3) 0%,
      rgba(138, 99, 210, 0.2) 25%,
      rgba(58, 123, 213, 0.2) 50%,
      rgba(255, 184, 77, 0.2) 75%,
      rgba(0, 255, 198, 0.3) 100%
    )`,
    glitch: `repeating-linear-gradient(
      90deg,
      #00FFC6,
      #00FFC6 2px,
      #FF4757 2px,
      #FF4757 4px,
      #3A7BD5 4px,
      #3A7BD5 6px
    )`,
  },
  
  // Mesh Gradients for Backgrounds
  mesh: {
    hero: `
      radial-gradient(at 40% 20%, rgba(0, 255, 198, 0.15) 0px, transparent 50%),
      radial-gradient(at 80% 0%, rgba(138, 99, 210, 0.1) 0px, transparent 50%),
      radial-gradient(at 0% 50%, rgba(30, 35, 43, 0.3) 0px, transparent 50%),
      radial-gradient(at 80% 50%, rgba(13, 17, 23, 0.4) 0px, transparent 50%),
      radial-gradient(at 0% 100%, rgba(0, 255, 198, 0.1) 0px, transparent 50%)
    `,
    subtle: `
      radial-gradient(at 20% 80%, rgba(0, 255, 198, 0.05) 0px, transparent 50%),
      radial-gradient(at 80% 80%, rgba(138, 99, 210, 0.05) 0px, transparent 50%),
      radial-gradient(at 50% 50%, rgba(58, 123, 213, 0.05) 0px, transparent 50%)
    `,
    vibrant: `
      radial-gradient(at 0% 0%, rgba(255, 71, 87, 0.2) 0px, transparent 50%),
      radial-gradient(at 100% 0%, rgba(255, 184, 77, 0.2) 0px, transparent 50%),
      radial-gradient(at 100% 100%, rgba(0, 255, 198, 0.2) 0px, transparent 50%),
      radial-gradient(at 0% 100%, rgba(138, 99, 210, 0.2) 0px, transparent 50%)
    `,
  },
  
  // Animated Gradient Classes (use with animate-gradient-x/y)
  animated: {
    tealFlow: 'linear-gradient(270deg, #00FFC6, #4BF3D5, #00D9A3, #00FFC6)',
    violetFlow: 'linear-gradient(270deg, #8A63D2, #A77EE6, #6C5CE7, #8A63D2)',
    rainbowFlow: 'linear-gradient(270deg, #FF4757, #FFB84D, #00FFC6, #3A7BD5, #8A63D2, #FF4757)',
  },
} as const

// Utility function to apply gradient with opacity
export const withOpacity = (gradient: string, opacity: number): string => {
  return gradient.replace(/rgba?\([^)]+\)/g, (match) => {
    if (match.includes('rgba')) {
      return match.replace(/[\d.]+\)/, `${opacity})`)
    }
    return match.replace('rgb(', `rgba(`).replace(')', `, ${opacity})`)
  })
}

// Get gradient for current theme
export const getThemedGradient = (
  darkGradient: string,
  lightGradient: string,
  theme: 'dark' | 'light'
): string => {
  return theme === 'dark' ? darkGradient : lightGradient
}

// Gradient component styles (Tailwind classes)
export const gradientClasses = {
  tealGlow: 'bg-gradient-to-br from-[#00FFC6] to-[#00D9FF]',
  violetDream: 'bg-gradient-to-br from-[#8A63D2] to-[#3A7BD5]',
  amberSunset: 'bg-gradient-to-br from-[#FFB84D] to-[#FF8C42]',
  glassLight: 'bg-gradient-to-br from-white/80 to-white/60',
  glassDark: 'bg-gradient-to-br from-graphite-700/80 to-graphite-800/60',
} as const

export default gradients