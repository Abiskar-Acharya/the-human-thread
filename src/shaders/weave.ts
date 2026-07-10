/**
 * The Weave — the single fragment shader that renders the entire fabric.
 *
 * One fullscreen quad. Eight-ish uniforms produce all 13 era looks:
 * density (weave tightness), tension (crossing amplitude), fibre
 * thickness, glow, era colour (with boundary morphing), scroll velocity
 * (fibre motion blur), and up to 12 event-node knots woven into the
 * fabric as fibre concentrations with radial glow.
 *
 * GLSL (WebGL2). The vault doc specifies WGSL-on-WebGPU with GLSL
 * fallback — this IS that fallback, chosen as primary for universal
 * support. Same visual output.
 */

export const MAX_NODES = 12;

export const weaveVertexShader = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const weaveFragmentShader = /* glsl */ `
precision highp float;

varying vec2 vUv;

uniform float uScrollProgress;   // 0..1 across the runway
uniform float uScrollVelocity;   // signed px/s (low-pass filtered)
uniform vec3  uEraColor;         // current era accent
uniform vec3  uEraColorNext;     // next era accent
uniform float uTransition;       // 0..1 at era boundary
uniform float uWeaveDensity;     // 0.3..1.0
uniform float uWeaveTension;     // 0..1
uniform float uFibreThickness;   // 0.3..1.0
uniform float uGlowIntensity;    // 0..2
uniform float uImpact;           // finale 0..1 (unravel + surge)
uniform float uTime;
uniform float uAspect;           // viewport width / height
uniform vec2  uNodePos[${MAX_NODES}];      // knot positions in weave UV
uniform float uNodeActivity[${MAX_NODES}]; // knot brightness 0..1
uniform float uNodeSize[${MAX_NODES}];     // knot radius scale

/* ---------- noise ------------------------------------------------- */

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = p * 2.03 + vec2(19.7, 7.3);
    a *= 0.5;
  }
  return v;
}

/* ---------- fibre profile ----------------------------------------- */

// 0 at the gap between threads, 1 at a thread's rounded crown.
float threadProfile(float x, float thickness) {
  float d = abs(fract(x) - 0.5) * 2.0;   // 0 centre .. 1 edge
  float w = mix(0.28, 0.62, thickness);  // thread width
  float t = 1.0 - smoothstep(w * 0.55, w, d);
  return t * t * (3.0 - 2.0 * t);
}

/* ---------- the weave --------------------------------------------- */

void main() {
  vec2 uv = vUv;
  vec2 auv = vec2(uv.x * uAspect, uv.y);   // aspect-corrected for distances

  /* Knot influence: local swirl + glow accumulated over active nodes */
  float knotGlow = 0.0;
  float knotDensity = 0.0;
  vec2 knotWarp = vec2(0.0);
  for (int i = 0; i < ${MAX_NODES}; i++) {
    float act = uNodeActivity[i];
    if (act <= 0.001) continue;
    vec2 np = vec2(uNodePos[i].x * uAspect, uNodePos[i].y);
    float d = distance(auv, np);
    float r = 0.02 + uNodeSize[i] * 0.034;
    // radial glow, pulsing gently
    float pulse = 0.85 + 0.15 * sin(uTime * (1.2 + uNodeSize[i]) + float(i) * 1.7);
    knotGlow += act * pulse * exp(-d * d / (r * r * 0.5));
    // fibres concentrate toward the knot
    knotDensity += act * exp(-d * d / (r * r * 1.4)) * 2.2;
    // fibres bend around the knot (rotational warp)
    vec2 dir = auv - np;
    knotWarp += act * vec2(-dir.y, dir.x) * exp(-d * d / (r * r * 2.0)) * 0.35;
  }

  /* Fabric coordinates: noise-warped, knot-warped, scrolling */
  float n = fbm(uv * 3.0 + uTime * 0.015);
  vec2 warped = uv + (n - 0.5) * 0.05 * (1.0 - uWeaveTension * 0.6) + knotWarp;

  // The fabric flows under the window as you scroll.
  float scrollShift = uScrollProgress * 90.0;

  // Finale: the weave unravels — density collapses, fibres loosen.
  float unravel = smoothstep(0.55, 1.0, uImpact);
  float density = mix(uWeaveDensity, uWeaveDensity * 0.18, unravel);
  float cells = mix(14.0, 44.0, density) + knotDensity;

  vec2 grid = vec2(warped.x * cells * uAspect, warped.y * cells + scrollShift);

  // Tension: how strongly warp threads deflect the weft (and vice versa)
  float crossAmp = mix(0.55, 0.12, uWeaveTension);
  float gx = grid.x + sin(grid.y * 3.14159) * crossAmp;
  float gy = grid.y + sin(grid.x * 3.14159) * crossAmp * 0.7;

  float warpThread = threadProfile(gx, uFibreThickness);
  float weftThread = threadProfile(gy, uFibreThickness);

  // Over-under: alternate which thread is on top per cell
  float checker = mod(floor(gx) + floor(gy), 2.0);
  float over  = mix(warpThread, weftThread, checker);
  float under = mix(weftThread, warpThread, checker) * 0.55;
  float fabric = max(over, under);

  /* Lighting: pseudo-normal from the thread crowns, light from top-left */
  float crown = mix(under, over, 0.8);
  float lit = 0.55 + 0.45 * crown;
  lit *= 0.85 + 0.3 * (1.0 - uv.y) * 0.4 + 0.3 * (1.0 - uv.x) * 0.2;

  /* Colour: era morph + per-fibre variation */
  vec3 base = mix(uEraColor, uEraColorNext, uTransition);
  float fibreVar = (vnoise(vec2(floor(gx), floor(gy)) * 0.7) - 0.5) * 0.25;
  vec3 fibreColor = base * (1.0 + fibreVar);

  // The fabric lives in darkness: fibres are embers, not wallpaper.
  float dimming = 0.30 + uGlowIntensity * 0.14;
  vec3 bg = base * 0.022;                       // void between threads
  vec3 col = mix(bg, fibreColor * lit * dimming, fabric);

  /* Ambient glow floor + knot glow */
  col += base * uGlowIntensity * 0.035;
  col += base * knotGlow * (0.5 + uGlowIntensity * 0.3);
  col += vec3(1.0) * knotGlow * knotGlow * 0.1;  // hot white core

  /* Transition pulse: brief whole-cloth shimmer at the boundary */
  float pulse = sin(uTransition * 3.14159);
  col += base * pulse * pulse * 0.12;

  /* Scroll-velocity fibre blur: fast scroll turns fibres translucent */
  float vel = clamp(abs(uScrollVelocity) * 0.00022, 0.0, 0.7);
  col = mix(col, bg + base * 0.12, vel);

  /* Finale surge: unravelling fibres burn brighter as they loosen */
  col += base * unravel * 0.35 + vec3(1.0) * uImpact * uImpact * 0.12;

  /* Vignette — deep edges, and a soft well behind the centre where
     text panels live */
  float vig = 1.0 - length(uv - 0.5) * 1.05;
  col *= clamp(vig, 0.08, 1.0);

  gl_FragColor = vec4(col, 1.0);
}
`;
