// Custom GLSL Shaders for Avatar-Grade 3D Cosmic Galaxy Rendering

export const starVertexShader = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSizeScale;
  
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aTwinkleSpeed;
  attribute float aTwinkleOffset;
  attribute float aAlpha;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    
    // Twinkle modulation
    float twinkle = sin(uTime * aTwinkleSpeed + aTwinkleOffset) * 0.35 + 0.65;
    vAlpha = aAlpha * twinkle;

    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;

    gl_Position = projectedPosition;
    
    // Size attenuation based on distance
    float distance = length(viewPosition.xyz);
    gl_PointSize = (aSize * uSizeScale * uPixelRatio * 38.0) / (distance + 0.001);
    gl_PointSize = clamp(gl_PointSize, 1.0, 64.0);
  }
`;

export const starFragmentShader = `
  precision mediump float;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // Soft circular particle with Gaussian-like radial falloff and central core
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);
    
    if (dist > 0.5) {
      discard;
    }

    // High intensity core + soft celestial glow halo
    float core = smoothstep(0.18, 0.0, dist);
    float halo = exp(-dist * 7.5);
    float intensity = core * 1.4 + halo * 0.8;

    vec3 finalColor = vColor * intensity;
    float finalAlpha = vAlpha * clamp(halo * 1.2, 0.0, 1.0);

    gl_FragColor = vec4(finalColor, finalAlpha);
  }
`;

// Volumetric Core Shader
export const coreVertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const coreFragmentShader = `
  uniform float uTime;
  uniform vec3 uColorCore;
  uniform vec3 uColorGlow;
  
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vec3 viewDir = normalize(-vPosition);
    float fresnel = 1.0 - max(dot(viewDir, vNormal), 0.0);
    
    // Volumetric pulsing center
    float pulse = sin(uTime * 1.5) * 0.08 + 0.92;
    float coreIntensity = pow(1.0 - fresnel, 2.5) * pulse * 2.2;
    float haloIntensity = pow(fresnel, 3.0) * 0.9;

    vec3 color = mix(uColorCore * coreIntensity, uColorGlow * haloIntensity, fresnel);
    float alpha = clamp(coreIntensity * 0.95 + haloIntensity * 0.6, 0.0, 1.0);

    gl_FragColor = vec4(color, alpha);
  }
`;

// Planet Atmosphere Fresnel Rim Glow Shader
export const atmosphereVertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const atmosphereFragmentShader = `
  uniform vec3 uAtmosphereColor;
  uniform vec3 uLightDirection;
  uniform float uAtmosphereIntensity;

  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vec3 viewDir = normalize(-vPosition);
    vec3 lightDir = normalize(uLightDirection);
    
    // Fresnel rim effect
    float fresnel = pow(1.0 - max(dot(viewDir, vNormal), 0.0), 3.2);
    
    // Light-facing terminator alignment (rim brightest on illuminated side)
    float lightFacing = max(dot(vNormal, lightDir), 0.0);
    float rimLighting = fresnel * (lightFacing * 0.85 + 0.15) * uAtmosphereIntensity;

    gl_FragColor = vec4(uAtmosphereColor * rimLighting * 1.8, rimLighting);
  }
`;

// Nebula Dust Particles Shader
export const nebulaVertexShader = `
  uniform float uTime;
  uniform float uPixelRatio;
  
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aAlpha;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vAlpha = aAlpha;

    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;

    float distance = length(viewPosition.xyz);
    gl_PointSize = (aSize * uPixelRatio * 70.0) / (distance + 0.001);
    gl_PointSize = clamp(gl_PointSize, 4.0, 180.0);
  }
`;

export const nebulaFragmentShader = `
  precision mediump float;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);
    if (dist > 0.5) discard;

    // Very soft organic cloud falloff
    float alpha = exp(-dist * 5.0) * vAlpha * 0.45;
    gl_FragColor = vec4(vColor, alpha);
  }
`;
