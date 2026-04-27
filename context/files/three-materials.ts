/**
 * Three.js Materials Library
 * Consistent materials and visual elements for 3D scenes
 * Import: import { materials, lights, postProcessing } from '@/design-system/three-materials'
 */

import * as THREE from 'three'

// ============================================
// Material Presets
// ============================================

export const materials = {
  /**
   * Glass Material - For UI panels and containers
   */
  glass: (options?: Partial<THREE.MeshPhysicalMaterialParameters>) => 
    new THREE.MeshPhysicalMaterial({
      transparent: true,
      opacity: 0.3,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.9,
      thickness: 0.5,
      envMapIntensity: 1,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      color: new THREE.Color('#00FFC6'),
      ...options
    }),
  
  /**
   * Glow Material - For active/highlighted elements
   */
  glow: (color: string = '#00FFC6', intensity: number = 2) => 
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide,
    }),
  
  /**
   * Emissive Material - For light-emitting objects
   */
  emissive: (color: string = '#00FFC6', intensity: number = 1) => 
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(color),
      emissive: new THREE.Color(color),
      emissiveIntensity: intensity,
      metalness: 0.8,
      roughness: 0.2,
    }),
  
  /**
   * Hologram Material - Custom shader material
   */
  hologram: (color: string = '#00FFC6') => {
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        color: { value: new THREE.Color(color) },
        opacity: { value: 0.8 }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vPosition;
        
        void main() {
          vUv = uv;
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 color;
        uniform float opacity;
        varying vec2 vUv;
        varying vec3 vPosition;
        
        void main() {
          float scanLine = sin(vUv.y * 100.0 + time * 2.0) * 0.04 + 0.96;
          float glow = 1.0 - abs(vUv.y - 0.5) * 2.0;
          
          vec3 finalColor = color * scanLine;
          float finalAlpha = opacity * glow;
          
          gl_FragColor = vec4(finalColor, finalAlpha);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    })
    return material
  },
  
  /**
   * Wireframe Material - For technical/debug visualization
   */
  wireframe: (color: string = '#00FFC6') => 
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    }),
  
  /**
   * Grid Material - For background grids
   */
  grid: (color: string = '#00FFC6', size: number = 10) => {
    const material = new THREE.ShaderMaterial({
      uniforms: {
        color: { value: new THREE.Color(color) },
        size: { value: size },
        thickness: { value: 0.02 }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        uniform float size;
        uniform float thickness;
        varying vec2 vUv;
        
        void main() {
          vec2 grid = abs(fract(vUv * size - 0.5) - 0.5) / fwidth(vUv * size);
          float line = min(grid.x, grid.y);
          float alpha = 1.0 - min(line, 1.0);
          alpha *= step(thickness, line);
          
          gl_FragColor = vec4(color, alpha * 0.3);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
    })
    return material
  },
  
  /**
   * Particle Material - For particle systems
   */
  particle: (color: string = '#00FFC6', size: number = 0.1) => 
    new THREE.PointsMaterial({
      color: new THREE.Color(color),
      size: size,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  
  /**
   * Standard Material - For general objects
   */
  standard: (color: string = '#1E232B') => 
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(color),
      metalness: 0.5,
      roughness: 0.5,
    }),
  
  /**
   * Flat Material - For UI elements
   */
  flat: (color: string = '#00FFC6') => 
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      side: THREE.DoubleSide,
    }),
}

// ============================================
// Lighting Setups
// ============================================

export const lightingSetups = {
  /**
   * Standard Three-Point Lighting
   */
  standard: () => {
    const lights: THREE.Light[] = []
    
    // Key Light
    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1)
    keyLight.position.set(5, 5, 5)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.width = 2048
    keyLight.shadow.mapSize.height = 2048
    lights.push(keyLight)
    
    // Fill Light
    const fillLight = new THREE.DirectionalLight('#00FFC6', 0.3)
    fillLight.position.set(-5, 0, -5)
    lights.push(fillLight)
    
    // Back Light
    const backLight = new THREE.DirectionalLight('#8A63D2', 0.2)
    backLight.position.set(0, 3, -5)
    lights.push(backLight)
    
    // Ambient Light
    const ambientLight = new THREE.AmbientLight('#0D1117', 0.4)
    lights.push(ambientLight)
    
    return lights
  },
  
  /**
   * Dramatic Lighting - High contrast
   */
  dramatic: () => {
    const lights: THREE.Light[] = []
    
    // Strong key light
    const keyLight = new THREE.SpotLight('#00FFC6', 2)
    keyLight.position.set(10, 10, 5)
    keyLight.angle = Math.PI / 6
    keyLight.penumbra = 0.2
    keyLight.castShadow = true
    lights.push(keyLight)
    
    // Rim light
    const rimLight = new THREE.DirectionalLight('#8A63D2', 1)
    rimLight.position.set(-5, 0, -10)
    lights.push(rimLight)
    
    // Minimal ambient
    const ambientLight = new THREE.AmbientLight('#020205', 0.1)
    lights.push(ambientLight)
    
    return lights
  },
  
  /**
   * Soft Lighting - Even, gentle illumination
   */
  soft: () => {
    const lights: THREE.Light[] = []
    
    // Hemisphere light for soft gradient
    const hemiLight = new THREE.HemisphereLight('#FFFFFF', '#0D1117', 0.6)
    lights.push(hemiLight)
    
    // Soft directional
    const softLight = new THREE.DirectionalLight('#00FFC6', 0.4)
    softLight.position.set(3, 5, 3)
    lights.push(softLight)
    
    // Higher ambient
    const ambientLight = new THREE.AmbientLight('#1E232B', 0.5)
    lights.push(ambientLight)
    
    return lights
  },
  
  /**
   * Neon Lighting - For cyberpunk aesthetic
   */
  neon: () => {
    const lights: THREE.Light[] = []
    
    // Colored point lights
    const colors = ['#00FFC6', '#8A63D2', '#FFB84D', '#3A7BD5']
    colors.forEach((color, i) => {
      const light = new THREE.PointLight(color, 1, 10)
      const angle = (i / colors.length) * Math.PI * 2
      light.position.set(Math.cos(angle) * 5, 2, Math.sin(angle) * 5)
      lights.push(light)
    })
    
    // Low ambient
    const ambientLight = new THREE.AmbientLight('#020205', 0.2)
    lights.push(ambientLight)
    
    return lights
  },
}

// ============================================
// Post-Processing Effects
// ============================================

export const postProcessingPresets = {
  /**
   * Standard post-processing setup
   */
  standard: {
    bloom: {
      intensity: 1.5,
      radius: 0.4,
      threshold: 0.85,
      smoothing: 0.025,
    },
    chromaticAberration: {
      offset: new THREE.Vector2(0.002, 0.002),
    },
    vignette: {
      darkness: 0.5,
      offset: 0.5,
    },
  },
  
  /**
   * Cinematic post-processing
   */
  cinematic: {
    bloom: {
      intensity: 2,
      radius: 0.5,
      threshold: 0.7,
      smoothing: 0.025,
    },
    depthOfField: {
      focusDistance: 0,
      focalLength: 0.02,
      bokehScale: 2,
      height: 480,
    },
    chromaticAberration: {
      offset: new THREE.Vector2(0.003, 0.003),
    },
    vignette: {
      darkness: 0.7,
      offset: 0.7,
    },
    filmGrain: {
      intensity: 0.3,
    },
  },
  
  /**
   * Clean post-processing - minimal effects
   */
  clean: {
    bloom: {
      intensity: 0.5,
      radius: 0.3,
      threshold: 0.95,
      smoothing: 0.025,
    },
    antialiasing: {
      enabled: true,
    },
  },
  
  /**
   * Glitch post-processing
   */
  glitch: {
    bloom: {
      intensity: 3,
      radius: 0.6,
      threshold: 0.5,
      smoothing: 0.025,
    },
    glitch: {
      delay: new THREE.Vector2(1.5, 3.5),
      duration: new THREE.Vector2(0.6, 1.0),
      strength: new THREE.Vector2(0.3, 1.0),
    },
    chromaticAberration: {
      offset: new THREE.Vector2(0.01, 0.01),
    },
  },
}

// ============================================
// Geometry Helpers
// ============================================

export const geometries = {
  /**
   * Rounded box geometry
   */
  roundedBox: (width: number = 1, height: number = 1, depth: number = 1, radius: number = 0.1) => {
    const shape = new THREE.Shape()
    const x = -width / 2 + radius
    const y = -height / 2 + radius
    
    shape.moveTo(x, y + radius)
    shape.lineTo(x, y + height - radius * 2)
    shape.quadraticCurveTo(x, y + height - radius, x + radius, y + height - radius)
    // ... complete rounded rectangle
    
    const extrudeSettings = {
      depth: depth,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 2,
      bevelSize: radius,
      bevelThickness: radius
    }
    
    return new THREE.ExtrudeGeometry(shape, extrudeSettings)
  },
  
  /**
   * Create a plane with rounded corners
   */
  roundedPlane: (width: number = 1, height: number = 1, radius: number = 0.1) => {
    const shape = new THREE.Shape()
    const x = 0
    const y = 0
    
    shape.moveTo(x + radius, y)
    shape.lineTo(x + width - radius, y)
    shape.quadraticCurveTo(x + width, y, x + width, y + radius)
    shape.lineTo(x + width, y + height - radius)
    shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
    shape.lineTo(x + radius, y + height)
    shape.quadraticCurveTo(x, y + height, x, y + height - radius)
    shape.lineTo(x, y + radius)
    shape.quadraticCurveTo(x, y, x + radius, y)
    
    return new THREE.ShapeGeometry(shape)
  },
}

// ============================================
// Texture Helpers
// ============================================

export const textures = {
  /**
   * Create gradient texture
   */
  gradient: (colors: string[], size: number = 256) => {
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const context = canvas.getContext('2d')!
    
    const gradient = context.createLinearGradient(0, 0, size, size)
    colors.forEach((color, i) => {
      gradient.addColorStop(i / (colors.length - 1), color)
    })
    
    context.fillStyle = gradient
    context.fillRect(0, 0, size, size)
    
    return new THREE.CanvasTexture(canvas)
  },
  
  /**
   * Create grid texture
   */
  grid: (color: string = '#00FFC6', bgColor: string = '#0D1117', size: number = 256, divisions: number = 8) => {
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const context = canvas.getContext('2d')!
    
    // Background
    context.fillStyle = bgColor
    context.fillRect(0, 0, size, size)
    
    // Grid lines
    context.strokeStyle = color
    context.lineWidth = 1
    const step = size / divisions
    
    for (let i = 0; i <= divisions; i++) {
      const pos = i * step
      context.beginPath()
      context.moveTo(pos, 0)
      context.lineTo(pos, size)
      context.stroke()
      context.beginPath()
      context.moveTo(0, pos)
      context.lineTo(size, pos)
      context.stroke()
    }
    
    return new THREE.CanvasTexture(canvas)
  },
}

export default {
  materials,
  lightingSetups,
  postProcessingPresets,
  geometries,
  textures,
}