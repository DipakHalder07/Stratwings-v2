"use client";

import * as React from "react";

interface HeroAuroraCanvasProps {
  level: number;
  dim: number;
  active: boolean;
  isDark: boolean;
}

const VERTEX_SHADER = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uStops[5];
uniform int uStopCount;
uniform float uAmplitude;
uniform float uBlend;
uniform float uHeight;
uniform float uScale;
uniform float uGlow;
uniform float uBrightness;
uniform int uLayers;
uniform float uFlip;
uniform vec3 uPointer;
uniform float uReveal;
uniform float uOpacity;
uniform float uLightMode;
out vec4 outColor;

vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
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

float smootherstep(float edge0, float edge1, float x) {
  float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

vec3 oklabToLinear(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 toSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

vec3 ramp(float t) {
  float x = clamp(t, 0.0, 1.0) * float(uStopCount - 1);
  int i = int(min(floor(x), float(uStopCount - 2)));
  float f = x - float(i);
  f = f * f * (3.0 - 2.0 * f);
  vec3 lch = mix(uStops[i], uStops[i + 1], f);
  lch.x = mix(lch.x, min(lch.x, 0.7), uLightMode);
  return toSrgb(oklabToLinear(vec3(lch.x, lch.y * cos(lch.z), lch.y * sin(lch.z))));
}

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  float y = 1.0 - frag.y / uResolution.y;
  y = mix(y, 1.0 - y, uFlip);
  float u = frag.x / uResolution.x;
  float X = (frag.x - uResolution.x * 0.5) / uResolution.y;
  float t = uTime;
  float reach = uPointer.z * exp(-pow((X - uPointer.x) / 0.38, 2.0));

  vec3 glow = vec3(0.0);
  float cover = 0.0;
  for (int k = 0; k < 3; k++) {
    if (k >= uLayers) break;
    float layer = float(k);
    float seed = layer * 13.7;
    float pace = t * (1.0 - layer * 0.18);
    float warp = snoise(vec2(X * 0.45 * uScale + pace * 0.02 + seed, pace * 0.05 + seed));
    float wave = snoise(vec2(X * 0.75 * uScale + warp * 0.35 - pace * 0.03 + seed, pace * 0.07 - seed)) * 0.72
      + snoise(vec2(X * 1.6 * uScale + warp * 0.5 + pace * 0.04 - seed, pace * 0.1 + seed * 0.5)) * 0.28;
    float hem = uHeight + layer * 0.07 + wave * 0.15 * uAmplitude;
    hem += reach * 0.08 * (layer < 0.5 ? 1.0 : 0.4);
    hem = mix(-0.25, hem, uReveal);

    float soft = (0.04 + uBlend * 0.16) * (1.0 + layer * 0.9);
    float rise = hem - y;
    float low = -soft - uGlow * 0.14;
    float high = 0.26 + soft * 0.6;
    float body = pow(smootherstep(low, high, rise), 1.5 + uGlow * 0.6);
    float lobes = 0.86 + 0.14 * snoise(vec2(X * 0.9 * uScale - pace * 0.025 + seed, y * 0.3 + pace * 0.04));
    float alpha = body * lobes * (layer < 0.5 ? 1.0 : 0.32 / layer);
    alpha = clamp(alpha * (1.0 + reach * 0.25 * smootherstep(0.9, 0.0, abs(y - hem))), 0.0, 1.0);

    vec3 tint = ramp(u + 0.05 * sin(pace * 0.08 + layer * 2.3) + layer * 0.1 + max(rise, 0.0) * 0.05);
    glow = 1.0 - (1.0 - glow) * (1.0 - tint * alpha);
    cover = 1.0 - (1.0 - cover) * (1.0 - alpha);
  }

  float fade = smootherstep(0.0, 0.7, uReveal) * uOpacity;
  float strength = clamp(uBrightness, 0.0, 2.0);
  glow *= fade * min(strength, 1.0);
  cover *= fade * min(strength, 1.0);
  glow = 1.0 - pow(1.0 - glow, vec3(max(strength, 1.0)));
  float dither = (hash(frag) - 0.5) / 255.0;

  if (uLightMode > 0.5) {
    vec3 tint = cover > 0.0001 ? glow / cover : vec3(0.0);
    cover *= smootherstep(0.0, 0.25, cover);
    float alpha = cover * 0.7;
    outColor = vec4(tint * alpha + dither, clamp(alpha + dither, 0.0, 1.0));
    return;
  }
  outColor = vec4(glow + dither, clamp(cover + dither, 0.0, 1.0));
}
`;

const LIGHT_STOPS = ["#eff6ff", "#2257eb", "#60a5fa", "#eff6ff"];
const DARK_STOPS = ["#242834", "#44526e", "#242834"];

function hexToLinearRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const n = Number.parseInt(full, 16);
  const srgb = [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  return [
    srgb[0] <= 0.04045 ? srgb[0] / 12.92 : ((srgb[0] + 0.055) / 1.055) ** 2.4,
    srgb[1] <= 0.04045 ? srgb[1] / 12.92 : ((srgb[1] + 0.055) / 1.055) ** 2.4,
    srgb[2] <= 0.04045 ? srgb[2] / 12.92 : ((srgb[2] + 0.055) / 1.055) ** 2.4,
  ];
}

function stopsToOklchFlat(stops: string[]): Float32Array {
  const raw: [number, number, number][] = stops.map((hex) => {
    const [r, g, b] = hexToLinearRgb(hex);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
    const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const bLab = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    const C = Math.hypot(a, bLab);
    const h = C > 1e-6 ? Math.atan2(bLab, a) : 0;
    return [L, C, h];
  });

  // Unwrap hue angles smoothly
  for (let i = 1; i < raw.length; i++) {
    let diff = raw[i][2] - raw[i - 1][2];
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    raw[i][2] = raw[i - 1][2] + diff;
  }

  const out = new Float32Array(15);
  for (let i = 0; i < Math.min(raw.length, 5); i++) {
    out[i * 3] = raw[i][0];
    out[i * 3 + 1] = raw[i][1];
    out[i * 3 + 2] = raw[i][2];
  }
  return out;
}

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export const HeroAuroraCanvas = React.memo(function HeroAuroraCanvas({
  level,
  dim,
  active,
  isDark,
}: HeroAuroraCanvasProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const driversRef = React.useRef({ level, dim, active, isDark });
  const startRef = React.useRef<(() => void) | null>(null);

  React.useEffect(() => {
    driversRef.current = { level, dim, active, isDark };
    if (active) startRef.current?.();
  }, [level, dim, active, isDark]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
    });
    if (!gl) return;

    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    if (dbg) {
      const renderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? "");
      if (/swiftshader|llvmpipe|softpipe|software|microsoft basic render/i.test(renderer)) {
        return;
      }
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const vao = gl.createVertexArray();
    const vbo = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const loc = {
      resolution: gl.getUniformLocation(program, "uResolution"),
      time: gl.getUniformLocation(program, "uTime"),
      stops: gl.getUniformLocation(program, "uStops[0]"),
      stopCount: gl.getUniformLocation(program, "uStopCount"),
      amplitude: gl.getUniformLocation(program, "uAmplitude"),
      blend: gl.getUniformLocation(program, "uBlend"),
      height: gl.getUniformLocation(program, "uHeight"),
      scale: gl.getUniformLocation(program, "uScale"),
      glow: gl.getUniformLocation(program, "uGlow"),
      brightness: gl.getUniformLocation(program, "uBrightness"),
      layers: gl.getUniformLocation(program, "uLayers"),
      flip: gl.getUniformLocation(program, "uFlip"),
      pointer: gl.getUniformLocation(program, "uPointer"),
      reveal: gl.getUniformLocation(program, "uReveal"),
      opacity: gl.getUniformLocation(program, "uOpacity"),
      lightMode: gl.getUniformLocation(program, "uLightMode"),
    };

    const lightStopsFlat = stopsToOklchFlat(LIGHT_STOPS);
    const darkStopsFlat = stopsToOklchFlat(DARK_STOPS);
    const dpr = 0.5;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width * dpr));
      height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0, reach: 0, inside: false };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointer.inside = true;
        pointer.targetX = (e.clientX - rect.left - rect.width * 0.5) / Math.max(1, rect.height);
        pointer.targetY = (e.clientY - rect.top) / Math.max(1, rect.height);
      } else {
        pointer.inside = false;
      }
    };

    const onPointerEnd = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        pointer.inside = false;
      }
    };

    const onMouseLeave = () => {
      pointer.inside = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerEnd, { passive: true });
    window.addEventListener("pointercancel", onPointerEnd, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    let rafId = 0;
    let lastTs = 0;
    let elapsed = 0;
    let introElapsed = reducedMotion ? 2.4 : 0;

    const renderFrame = (ts: number) => {
      rafId = 0;
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;

      const { level: lvl, dim: dm, active: isVis, isDark: dark } = driversRef.current;

      if (!reducedMotion) {
        elapsed += dt;
        introElapsed = Math.min(2.4, introElapsed + dt);
      }

      const smooth = 1 - Math.exp(-dt / 0.6);
      pointer.x += (pointer.targetX - pointer.x) * smooth;
      pointer.y += (pointer.targetY - pointer.y) * smooth;
      const targetReach = pointer.inside ? 1 : 0;
      const reachTau = pointer.inside ? 0.9 : 1.4;
      pointer.reach += (targetReach - pointer.reach) * (1 - Math.exp(-dt / reachTau));

      const revealRaw = Math.min(1, introElapsed / 2.4);
      const reveal = 1 - (1 - revealRaw) ** 3;
      const opacity = 0.65 * lvl;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (opacity > 0.001) {
        gl.useProgram(program);
        gl.bindVertexArray(vao);
        gl.uniform2f(loc.resolution, width, height);
        gl.uniform1f(loc.time, elapsed);
        gl.uniform3fv(loc.stops, dark ? darkStopsFlat : lightStopsFlat);
        gl.uniform1i(loc.stopCount, dark ? DARK_STOPS.length : LIGHT_STOPS.length);
        gl.uniform1f(loc.amplitude, 1.0);
        gl.uniform1f(loc.blend, 0.5);
        gl.uniform1f(loc.height, 0.45);
        gl.uniform1f(loc.scale, 1.0);
        gl.uniform1f(loc.glow, 0.6);
        gl.uniform1f(loc.brightness, 0.8 * (1 - 0.5 * dm));
        gl.uniform1i(loc.layers, 1);
        gl.uniform1f(loc.flip, 0.0);
        gl.uniform3f(loc.pointer, pointer.x, pointer.y, pointer.reach);
        gl.uniform1f(loc.reveal, reveal);
        gl.uniform1f(loc.opacity, opacity);
        gl.uniform1f(loc.lightMode, dark ? 0.0 : 1.0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      if (!reducedMotion && isVis && document.visibilityState === "visible") {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const start = () => {
      if (!rafId) {
        lastTs = 0;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };
    startRef.current = start;

    const onVisibility = () => {
      if (document.visibilityState === "visible" && driversRef.current.active) {
        start();
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      startRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(vbo);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="relative h-full w-full overflow-hidden">
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block h-full w-full" />
      </div>
    </div>
  );
});
