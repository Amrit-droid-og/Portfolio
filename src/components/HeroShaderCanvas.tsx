'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr, ScreenQuad } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme, type ResolvedThemeId } from '@/providers/ThemeProvider';

interface ThemeShaderPalette {
  bg: THREE.Color;
  accent1: THREE.Color;
  accent2: THREE.Color;
  isDark: number;
}

const THEME_PALETTES: Record<ResolvedThemeId, ThemeShaderPalette> = {
  editorial: {
    bg: new THREE.Color('#FAF8F5'),
    accent1: new THREE.Color('#4338CA'),
    accent2: new THREE.Color('#B45309'),
    isDark: 0,
  },
  midnight: {
    bg: new THREE.Color('#0B1120'),
    accent1: new THREE.Color('#F59E0B'),
    accent2: new THREE.Color('#FB7185'),
    isDark: 1,
  },
  nordic: {
    bg: new THREE.Color('#F8FAFC'),
    accent1: new THREE.Color('#0369A1'),
    accent2: new THREE.Color('#0F766E'),
    isDark: 0,
  },
  ember: {
    bg: new THREE.Color('#14110F'),
    accent1: new THREE.Color('#EA580C'),
    accent2: new THREE.Color('#F59E0B'),
    isDark: 1,
  },
};

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  uniform float u_mouseEnergy;
  uniform vec3 u_bg;
  uniform vec3 u_accent1;
  uniform vec3 u_accent2;
  uniform float u_isDark;

  varying vec2 vUv;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
     -0.577350269189626,
      0.024390243902439
    );
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / max(u_resolution.xy, vec2(1.0));
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);

    vec2 st = uv;
    st.x *= aspect;

    vec2 mouseAspect = u_mouse;
    mouseAspect.x *= aspect;

    vec2 toMouse = st - mouseAspect;
    float dist = length(toMouse);
    float pointerInfluence = exp(-dist * 2.6);

    // Subtle fluid domain warping driven by time and pointer proximity
    float t = u_time * 0.16;
    vec2 warp = toMouse * pointerInfluence * (0.35 + u_mouseEnergy * 0.45);
    vec2 p = st * 1.65 + warp;

    float n1 = snoise(p + vec2(t, -t * 0.7));
    float n2 = snoise(p * 1.45 + vec2(n1 * 0.65, t * 0.85));
    float n3 = snoise(p * 0.85 - vec2(n2 * 0.5, t * 0.4));

    float field = smoothstep(-0.35, 0.85, n2 * 0.6 + n3 * 0.4);
    float ribbon = smoothstep(0.15, 0.9, abs(n1 - n2));

    // Keep text legibility effortless across both light and dark themes
    float baseStrength = mix(0.14, 0.24, u_isDark);
    float pointerGlow = pointerInfluence * mix(0.10, 0.18, u_isDark) * (0.65 + u_mouseEnergy * 0.6);

    vec3 accentBlend = mix(u_accent1, u_accent2, clamp(ribbon * 0.85 + pointerInfluence * 0.35, 0.0, 1.0));
    vec3 col = mix(u_bg, accentBlend, clamp(field * baseStrength + pointerGlow, 0.0, 0.42));

    // Soft vignette toward bottom edge so Hero transitions cleanly into the next section
    float edgeFade = smoothstep(0.0, 0.25, uv.y);
    col = mix(u_bg, col, 0.55 + 0.45 * edgeFade);

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface FluidPlaneProps {
  mouseTarget: React.MutableRefObject<THREE.Vector2>;
  mouseEnergyRef: React.MutableRefObject<number>;
  resolvedTheme: ResolvedThemeId;
}

function FluidPlane({ mouseTarget, mouseEnergyRef, resolvedTheme }: FluidPlaneProps) {
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const mouseCurrent = useRef(new THREE.Vector2(0.5, 0.55));
  const { size, viewport, gl } = useThree();

  const initialPalette = THEME_PALETTES[resolvedTheme];

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0 },
      u_resolution: { value: new THREE.Vector2(1280, 720) },
      u_mouse: { value: new THREE.Vector2(0.5, 0.55) },
      u_mouseEnergy: { value: 0 },
      u_bg: { value: initialPalette.bg.clone() },
      u_accent1: { value: initialPalette.accent1.clone() },
      u_accent2: { value: initialPalette.accent2.clone() },
      u_isDark: { value: initialPalette.isDark },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    const mat = materialRef.current;
    return () => {
      mat?.dispose();
      gl.dispose();
    };
  }, [gl]);

  useFrame((state, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    const targetPalette = THEME_PALETTES[resolvedTheme];
    const dt = Math.min(delta, 0.05);

    mat.uniforms.u_time.value = state.clock.elapsedTime;
    mat.uniforms.u_resolution.value.set(
      size.width * viewport.dpr,
      size.height * viewport.dpr
    );

    mouseCurrent.current.lerp(mouseTarget.current, 1 - Math.exp(-7 * dt));
    mat.uniforms.u_mouse.value.copy(mouseCurrent.current);

    mouseEnergyRef.current *= Math.exp(-3.5 * dt);
    mat.uniforms.u_mouseEnergy.value = mouseEnergyRef.current;

    const colorLerp = 1 - Math.exp(-6 * dt);
    mat.uniforms.u_bg.value.lerp(targetPalette.bg, colorLerp);
    mat.uniforms.u_accent1.value.lerp(targetPalette.accent1, colorLerp);
    mat.uniforms.u_accent2.value.lerp(targetPalette.accent2, colorLerp);
    mat.uniforms.u_isDark.value = THREE.MathUtils.lerp(
      mat.uniforms.u_isDark.value,
      targetPalette.isDark,
      colorLerp
    );
  });

  return (
    <ScreenQuad>
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </ScreenQuad>
  );
}

export default function HeroShaderCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseTarget = useRef(new THREE.Vector2(0.5, 0.55));
  const mouseEnergyRef = useRef(0);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = THREE.MathUtils.clamp((e.clientX - rect.left) / rect.width, 0, 1);
      const ny = THREE.MathUtils.clamp(1 - (e.clientY - rect.top) / rect.height, 0, 1);
      const dx = nx - mouseTarget.current.x;
      const dy = ny - mouseTarget.current.y;
      const speed = Math.hypot(dx, dy);

      mouseTarget.current.set(nx, ny);
      mouseEnergyRef.current = Math.min(1, mouseEnergyRef.current + speed * 4.5);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.02 }
    );
    observer.observe(el);

    const handleVisibility = () => {
      setTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  if (contextLost) {
    return null;
  }

  const active = inView && tabVisible;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-95 transition-opacity duration-700"
    >
      <Canvas
        dpr={[1, 1.25]}
        frameloop={active ? 'always' : 'never'}
        gl={{
          antialias: false,
          alpha: false,
          powerPreference: 'low-power',
          depth: false,
          stencil: false,
        }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          canvas.addEventListener(
            'webglcontextlost',
            (e) => {
              e.preventDefault();
              setContextLost(true);
            },
            { once: true }
          );
        }}
      >
        <AdaptiveDpr pixelated={false} />
        <FluidPlane
          mouseTarget={mouseTarget}
          mouseEnergyRef={mouseEnergyRef}
          resolvedTheme={resolvedTheme}
        />
      </Canvas>
    </div>
  );
}
