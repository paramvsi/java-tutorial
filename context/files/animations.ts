/**
 * Animation Presets Library
 * Consistent animation configurations for GSAP and Framer Motion
 * Import: import { animations, motionVariants } from '@/design-system/animations'
 */

import type { Variants } from 'framer-motion'

// ============================================
// GSAP Animation Presets
// ============================================

export const gsapAnimations = {
  // Entrance Animations
  fadeInUp: {
    from: { 
      opacity: 0, 
      y: 30 
    },
    to: { 
      opacity: 1, 
      y: 0,
      duration: 0.6,
      ease: 'power3.out'
    }
  },
  
  fadeInDown: {
    from: { 
      opacity: 0, 
      y: -30 
    },
    to: { 
      opacity: 1, 
      y: 0,
      duration: 0.6,
      ease: 'power3.out'
    }
  },
  
  fadeInLeft: {
    from: { 
      opacity: 0, 
      x: -30 
    },
    to: { 
      opacity: 1, 
      x: 0,
      duration: 0.6,
      ease: 'power3.out'
    }
  },
  
  fadeInRight: {
    from: { 
      opacity: 0, 
      x: 30 
    },
    to: { 
      opacity: 1, 
      x: 0,
      duration: 0.6,
      ease: 'power3.out'
    }
  },
  
  // Scale Animations
  scaleIn: {
    from: { 
      scale: 0.8, 
      opacity: 0 
    },
    to: { 
      scale: 1, 
      opacity: 1,
      duration: 0.4,
      ease: 'back.out(1.7)'
    }
  },
  
  scaleInBounce: {
    from: { 
      scale: 0.3, 
      opacity: 0 
    },
    to: { 
      scale: 1, 
      opacity: 1,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)'
    }
  },
  
  // Rotation Animations
  rotateIn: {
    from: { 
      rotation: -180, 
      opacity: 0 
    },
    to: { 
      rotation: 0, 
      opacity: 1,
      duration: 0.6,
      ease: 'power3.out'
    }
  },
  
  // Complex Animations
  morphGlow: {
    to: {
      boxShadow: '0 0 40px rgba(0, 255, 198, 0.5)',
      scale: 1.05,
      duration: 0.3,
      ease: 'power2.inOut'
    }
  },
  
  pulseGlow: {
    to: {
      boxShadow: [
        '0 0 20px rgba(0, 255, 198, 0.5)',
        '0 0 40px rgba(0, 255, 198, 0.8)',
        '0 0 20px rgba(0, 255, 198, 0.5)'
      ],
      duration: 2,
      repeat: -1,
      ease: 'sine.inOut'
    }
  },
  
  // Stack Animations (for Event Loop)
  stackPush: {
    from: { 
      y: -100, 
      opacity: 0,
      scale: 0.8
    },
    to: { 
      y: 0, 
      opacity: 1,
      scale: 1,
      duration: 0.4,
      ease: 'power3.out'
    }
  },
  
  stackPop: {
    to: { 
      y: -100, 
      opacity: 0,
      scale: 0.8,
      duration: 0.3,
      ease: 'power2.in'
    }
  },
  
  // Queue Animations
  queueEnter: {
    from: { 
      x: 100, 
      opacity: 0 
    },
    to: { 
      x: 0, 
      opacity: 1,
      duration: 0.4,
      ease: 'power2.out'
    }
  },
  
  queueExit: {
    to: { 
      x: -100, 
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in'
    }
  },
  
  // 3D Animations
  flip3D: {
    to: {
      rotationY: 360,
      duration: 1,
      ease: 'power2.inOut'
    }
  },
  
  // Text Animations
  typewriter: {
    from: { 
      width: 0 
    },
    to: {
      width: 'auto',
      duration: 2,
      ease: 'steps(20)'
    }
  },
  
  // Particle Effects
  particleFloat: {
    to: {
      y: [-20, 20, -20],
      x: [-10, 10, -10],
      duration: 4,
      repeat: -1,
      ease: 'sine.inOut'
    }
  }
}

// ============================================
// Framer Motion Variants
// ============================================

export const motionVariants = {
  // Container Variants (for stagger children)
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  },
  
  // Item Variants
  item: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  },
  
  // Fade Variants
  fade: {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.4 }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.3 }
    }
  },
  
  // Slide Variants
  slideUp: {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 200
      }
    }
  },
  
  slideDown: {
    hidden: { opacity: 0, y: -30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 200
      }
    }
  },
  
  slideLeft: {
    hidden: { opacity: 0, x: 30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 200
      }
    }
  },
  
  slideRight: {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 200
      }
    }
  },
  
  // Scale Variants
  scale: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        type: 'spring',
        damping: 15,
        stiffness: 200
      }
    }
  },
  
  // Hover Effects
  hover: {
    scale: 1.05,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 10
    }
  },
  
  tap: {
    scale: 0.95,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 10
    }
  },
  
  // Card Variants
  card: {
    hidden: { 
      opacity: 0, 
      scale: 0.9,
      rotateX: -15
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      rotateX: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    },
    hover: {
      scale: 1.02,
      boxShadow: '0 20px 40px rgba(0, 255, 198, 0.2)',
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 10
      }
    }
  },
  
  // Button Variants
  button: {
    initial: { scale: 1 },
    hover: { 
      scale: 1.05,
      boxShadow: '0 10px 30px rgba(0, 255, 198, 0.3)'
    },
    tap: { scale: 0.95 },
    disabled: { 
      opacity: 0.6,
      cursor: 'not-allowed'
    }
  },
  
  // Stack Animation (Event Loop)
  stack: {
    hidden: { 
      y: -50, 
      opacity: 0,
      scale: 0.8
    },
    visible: (custom: number) => ({
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        delay: custom * 0.1,
        type: 'spring',
        stiffness: 200,
        damping: 20
      }
    }),
    exit: {
      y: -50,
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.3
      }
    }
  },
  
  // Floating Animation
  floating: {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  },
  
  // Pulse Animation
  pulse: {
    animate: {
      scale: [1, 1.05, 1],
      opacity: [1, 0.8, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  },
  
  // Glow Animation
  glow: {
    animate: {
      boxShadow: [
        '0 0 20px rgba(0, 255, 198, 0.5)',
        '0 0 40px rgba(0, 255, 198, 0.8)',
        '0 0 20px rgba(0, 255, 198, 0.5)'
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  }
} as const satisfies Record<string, Variants | any>

// ============================================
// Animation Timing Functions
// ============================================

export const timings = {
  instant: 0,
  fast: 150,
  normal: 300,
  slow: 500,
  slower: 700,
  slowest: 1000,
} as const

export const easings = {
  linear: 'linear',
  easeIn: 'power2.in',
  easeOut: 'power2.out',
  easeInOut: 'power2.inOut',
  easeInQuad: 'power2.in',
  easeOutQuad: 'power2.out',
  easeInOutQuad: 'power2.inOut',
  easeInCubic: 'power3.in',
  easeOutCubic: 'power3.out',
  easeInOutCubic: 'power3.inOut',
  easeInQuart: 'power4.in',
  easeOutQuart: 'power4.out',
  easeInOutQuart: 'power4.inOut',
  easeInBack: 'back.in(1.7)',
  easeOutBack: 'back.out(1.7)',
  easeInOutBack: 'back.inOut(1.7)',
  easeInElastic: 'elastic.in(1, 0.5)',
  easeOutElastic: 'elastic.out(1, 0.5)',
  easeInOutElastic: 'elastic.inOut(1, 0.5)',
  easeInBounce: 'bounce.in',
  easeOutBounce: 'bounce.out',
  easeInOutBounce: 'bounce.inOut',
} as const

// ============================================
// Spring Configurations
// ============================================

export const springs = {
  gentle: {
    type: 'spring',
    stiffness: 100,
    damping: 15
  },
  wobbly: {
    type: 'spring',
    stiffness: 180,
    damping: 12
  },
  stiff: {
    type: 'spring',
    stiffness: 400,
    damping: 25
  },
  slow: {
    type: 'spring',
    stiffness: 50,
    damping: 20
  }
} as const

export default {
  gsap: gsapAnimations,
  motion: motionVariants,
  timings,
  easings,
  springs
}