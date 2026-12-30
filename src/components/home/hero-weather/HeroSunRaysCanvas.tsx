"use client";

import * as React from "react";

interface HeroSunRaysCanvasProps {
  rays: number;
  active: boolean;
  isDark: boolean;
}

const VERTEX_SHADER = `#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uBlend;
uniform float uIntensity;
uniform float uSpread;
uniform float uDensity;
uniform float uSharpness;
uniform float uFalloff;
uniform float uGlow;
uniform float uSaturation;
uniform float uDust;
uniform float uOpacity;
uniform float uReveal;
uniform float uLight;
uniform vec3 uFrame;
uniform float uAim;
uniform vec3 uFocus;
uniform float uSway;
uniform float uFadeBottom;
uniform float uLightInk;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}

float shafts(float u, float t, float seed, float aa) {
  float sway = (0.4 * sin(t * 0.31 + seed) + 0.24 * sin(t * 0.17 + seed * 2.3)) * uSway;
  float n = 0.7 * noise(vec2(u + sway + seed, t * 0.3)) + 0.3 * noise(vec2(u * 2.4 + sway * 1.5 + seed * 1.7, t * 0.45 + 3.0));
  float width = mix(0.5, 0.1, uSharpness);
  float s = mix(smoothstep(0.5 - width, 0.5 + width, n), 0.5, aa);
  return mix(0.05, 1.0, s);
}

float motes(vec2 p, float cell, float t, float seed) {
  p += vec2(t * 0.021, -t * 0.013) + seed * 7.31;
  vec2 grid = p / cell;
  vec2 id = floor(grid);
  vec2 f = grid - id;
  float h = hash(id + seed);
  if (h > 0.5) return 0.0;
  vec2 center = 0.25 + 0.5 * vec2(hash(id + 1.7 + seed), hash(id + 3.1 + seed));
  center += 0.1 * vec2(sin(t * 0.7 + h * 31.0), cos(t * 0.6 + h * 23.0));
  float size = mix(0.035, 0.09, hash(id + 5.3 + seed));
  float edge = length(fwidth(grid)) * 0.7;
  float twinkle = 0.55 + 0.45 * sin(t * 1.9 + h * 41.0);
  return (1.0 - smoothstep(size - edge, size + edge, length(f - center))) * twinkle;
}

void main() {
  float aspect = uResolution.x / uResolution.y;
  vec2 q = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  if (uFrame.x > 0.5) q.x = -q.x;
  if (uFrame.y > 0.5) q.y = -q.y;
  vec2 source = uFrame.z > 0.5 ? vec2(aspect * 0.5 + 0.42, 0.3) : vec2(aspect * 0.5 + 0.1, 0.62);
  float heading = (uFrame.z > 0.5 ? 3.42 : -2.48) + uAim + 0.035 * sin(uTime * 0.21) * uSway;
  vec2 v = q - source;
  float r = length(v);
  float angle = mod(atan(v.y, v.x) - heading + 3.14159265, 6.28318531) - 3.14159265;
  float t = uTime;
  float u = angle * uDensity;
  float aa = smoothstep(0.12, 0.45, fwidth(u));
  float offset = uSpread * 0.22;
  float fanA = exp(-pow((angle + offset) / uSpread, 2.0) * 1.4);
  float fanB = exp(-pow((angle - offset) / (uSpread * 1.15), 2.0) * 1.4);
  float focus = 1.0 + uFocus.z * exp(-pow((angle - uFocus.x) / uFocus.y, 2.0));
  float lightA = fanA * shafts(u, t, 0.0, aa) * focus;
  float lightB = fanB * shafts(u * 0.83, t * 0.6, 17.0, aa) * focus;
  float reach = 1.0 / (1.0 + pow(r / 0.4, uFalloff));
  vec3 glowColor = mix(uColorA, uColorB, uBlend);
  vec3 light = (uColorA * lightA * (1.0 - uBlend) + uColorB * lightB * uBlend) * 2.0 * reach;
  light += glowColor * uGlow * exp(-pow(r / 0.4, 2.0));
  if (uDust > 0.0) {
    float sparkle = motes(q, 0.06, t, 0.0) + 0.7 * motes(q, 0.038, t * 0.8, 9.0);
    light += mix(glowColor, vec3(1.0), 0.6) * sparkle * (lightA + lightB) * reach * uDust * 2.5;
  }
  light *= uIntensity * (1.0 - smoothstep(uReveal * 2.6 - 0.45, uReveal * 2.6, r)) * smoothstep(0.0, 0.35, uReveal);
  float lift = gl_FragCoord.y / uResolution.y;
  light *= mix(1.0, smoothstep(0.0, 0.55, lift) * smoothstep(0.0, 0.55, lift), uFadeBottom);
  float gray = dot(light, vec3(0.2126, 0.7152, 0.0722));
  light = max(mix(vec3(gray), light, uSaturation), 0.0);
  float peak = max(light.r, max(light.g, light.b));
  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  if (uLight > 0.5) {
    vec3 ink = pow(light / max(peak, 1e-4), vec3(2.0)) * uLightInk;
    float alpha = clamp(pow(1.0 - exp(-peak * 2.6), 2.5) * 0.9 * uOpacity + grain, 0.0, 1.0);
    fragColor = vec4(pow(ink, vec3(1.0 / 2.2)) * alpha, alpha);
    return;
  }
  float mapped = 1.0 - exp(-peak);
  vec3 tone = light * (mapped / max(peak, 1e-4));
  tone = mix(tone, vec3(mapped), smoothstep(0.7, 1.0, mapped) * 0.55);
  vec3 shown = clamp(tone * uOpacity, 0.0, 1.0);
  float alpha = max(shown.r, max(shown.g, shown.b));
  vec3 color = clamp(shown * alpha + grain, 0.0, 1.0);
  fragColor = vec4(min(color, vec3(alpha)), alpha);
}
`;

function hexToRgb01(hex: string): [number, number, number] {
  const n = Number.parseInt(hex.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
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

const LIGHT_COLOR_A = hexToRgb01("#ffd27a");
const LIGHT_COLOR_B = hexToRgb01("#ffe9c2");
const DARK_COLOR_A = hexToRgb01("#eaebff");
const DARK_COLOR_B = hexToRgb01("#edf0f5");

export const HeroSunRaysCanvas = React.memo(function HeroSunRaysCanvas({
  rays,
  active,
  isDark,
}: HeroSunRaysCanvasProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const stateRef = React.useRef({ rays, active, isDark });
  const startRef = React.useRef<(() => void) | null>(null);

  React.useEffect(() => {
    stateRef.current = { rays, active, isDark };
    if (active) startRef.current?.();
  }, [rays, active, isDark]);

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
      powerPreference: "high-performance",
    });
    if (!gl) return;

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
    gl.bindVertexArray(vao);

    const loc = {
      resolution: gl.getUniformLocation(program, "uResolution"),
      time: gl.getUniformLocation(program, "uTime"),
      colorA: gl.getUniformLocation(program, "uColorA"),
      colorB: gl.getUniformLocation(program, "uColorB"),
      blend: gl.getUniformLocation(program, "uBlend"),
      intensity: gl.getUniformLocation(program, "uIntensity"),
      spread: gl.getUniformLocation(program, "uSpread"),
      density: gl.getUniformLocation(program, "uDensity"),
      sharpness: gl.getUniformLocation(program, "uSharpness"),
      falloff: gl.getUniformLocation(program, "uFalloff"),
      glow: gl.getUniformLocation(program, "uGlow"),
      saturation: gl.getUniformLocation(program, "uSaturation"),
      dust: gl.getUniformLocation(program, "uDust"),
      opacity: gl.getUniformLocation(program, "uOpacity"),
      reveal: gl.getUniformLocation(program, "uReveal"),
      light: gl.getUniformLocation(program, "uLight"),
      frame: gl.getUniformLocation(program, "uFrame"),
      aim: gl.getUniformLocation(program, "uAim"),
      focus: gl.getUniformLocation(program, "uFocus"),
      sway: gl.getUniformLocation(program, "uSway"),
      fadeBottom: gl.getUniformLocation(program, "uFadeBottom"),
      lightInk: gl.getUniformLocation(program, "uLightInk"),
    };

    let width = 1;
    let height = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const budgetDpr = Math.sqrt(2_400_000 / Math.max(1, rect.width * rect.height));
      const dpr = Math.min(1, window.devicePixelRatio || 1, budgetDpr);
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

    const spring = { aim: 0, vel: 0, targetAim: 0, focusAngle: 0, focusStrength: 0, inside: false };
    const k = 18;
    const damping = 2 * Math.sqrt(k);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        spring.inside = true;
        const aspect = rect.width / Math.max(1, rect.height);
        const qx = (e.clientX - rect.left - 0.5 * rect.width) / Math.max(1, rect.height);
        const qy = (rect.height - (e.clientY - rect.top) - 0.5 * rect.height) / Math.max(1, rect.height);
        const srcX = aspect * 0.5 + 0.1;
        const srcY = 0.62;
        const baseHeading = -2.48;
        let angle = Math.atan2(qy - srcY, qx - srcX) - baseHeading;
        while (angle > Math.PI) angle -= Math.PI * 2;
        while (angle < -Math.PI) angle += Math.PI * 2;
        spring.targetAim = Math.max(-0.45, Math.min(0.45, angle * 0.5));
        spring.focusAngle = angle - spring.aim;
      } else {
        spring.inside = false;
        spring.targetAim = 0;
      }
    };

    const onPointerEnd = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        spring.inside = false;
        spring.targetAim = 0;
      }
    };

    const onMouseLeave = () => {
      spring.inside = false;
      spring.targetAim = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerEnd, { passive: true });
    window.addEventListener("pointercancel", onPointerEnd, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    let rafId = 0;
    let lastTs = 0;
    let elapsed = 0;
    let introElapsed = reducedMotion ? 1.6 : 0;

    const renderFrame = (ts: number) => {
      rafId = 0;
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;

      const { rays: rayLevel, active: isVis, isDark: dark } = stateRef.current;

      if (!reducedMotion) {
        elapsed += dt * (dark ? 1.5 : 2.5) * 0.4;
        introElapsed = Math.min(1.6, introElapsed + dt);
      }

      const acc = k * (spring.targetAim - spring.aim) - damping * spring.vel;
      spring.vel += acc * dt;
      spring.aim += spring.vel * dt;
      const focusTarget = spring.inside ? 0.35 : 0;
      spring.focusStrength += (focusTarget - spring.focusStrength) * (1 - Math.exp(-dt / 0.35));

      const revealRaw = Math.min(1, introElapsed / 1.6);
      const reveal = 1 - (1 - revealRaw) ** 3;
      const opacity = rayLevel * (dark ? 1.0 : 0.42);
      const cA = dark ? DARK_COLOR_A : LIGHT_COLOR_A;
      const cB = dark ? DARK_COLOR_B : LIGHT_COLOR_B;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (opacity > 0.001) {
        gl.useProgram(program);
        gl.bindVertexArray(vao);
        gl.uniform2f(loc.resolution, width, height);
        gl.uniform1f(loc.time, elapsed);
        gl.uniform3f(loc.colorA, cA[0], cA[1], cA[2]);
        gl.uniform3f(loc.colorB, cB[0], cB[1], cB[2]);
        gl.uniform1f(loc.blend, dark ? 0.7 : 0.55);
        gl.uniform1f(loc.intensity, 1.6 * 0.75);
        gl.uniform1f(loc.spread, (dark ? 3.0 : 3.4) * 0.225);
        gl.uniform1f(loc.density, dark ? 5.0 : 12.0);
        gl.uniform1f(loc.sharpness, dark ? 0.5 : 0.8);
        gl.uniform1f(loc.falloff, 1.1);
        gl.uniform1f(loc.glow, dark ? 1.4 * 1.2 : 1.2);
        gl.uniform1f(loc.saturation, 1.0);
        gl.uniform1f(loc.dust, dark ? 0.47 : 0.5);
        gl.uniform1f(loc.opacity, opacity);
        gl.uniform1f(loc.reveal, reveal);
        gl.uniform1f(loc.light, dark ? 0.0 : 1.0);
        gl.uniform3f(loc.frame, 0.0, 0.0, 0.0);
        gl.uniform1f(loc.aim, spring.aim);
        gl.uniform3f(loc.focus, spring.focusAngle, 0.35, spring.focusStrength);
        gl.uniform1f(loc.sway, 1.0);
        gl.uniform1f(loc.fadeBottom, 1.0);
        gl.uniform1f(loc.lightInk, 1.0);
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
      if (document.visibilityState === "visible" && stateRef.current.active) {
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
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div className="pointer-events-none relative h-full w-full overflow-hidden">
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block h-full w-full" />
    </div>
  );
});
