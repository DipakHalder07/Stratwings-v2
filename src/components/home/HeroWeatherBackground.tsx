"use client";

import * as React from "react";
import { useThemeMode } from "@/components/layout/ThemeToggle";
import { HeroAuroraCanvas } from "@/components/home/hero-weather/HeroAuroraCanvas";
import { HeroPrecipitationCanvas } from "@/components/home/hero-weather/HeroPrecipitationCanvas";
import { HeroSunRaysCanvas } from "@/components/home/hero-weather/HeroSunRaysCanvas";

type WeatherScene = "aurora" | "rain" | "snow" | "clouds" | "sun";

const SCENES: readonly WeatherScene[] = ["aurora", "rain", "snow", "clouds", "sun"];

interface CloudConfig {
  id: string;
  top: string;
  scale: number;
  duration: string;
  delay: string;
}

const CLOUDS: readonly CloudConfig[] = [
  { id: "c1", top: "8%", scale: 1.1, duration: "70s", delay: "-10s" },
  { id: "c2", top: "22%", scale: 0.8, duration: "90s", delay: "-45s" },
  { id: "c3", top: "4%", scale: 0.7, duration: "110s", delay: "-80s" },
  { id: "c4", top: "30%", scale: 1.0, duration: "80s", delay: "-30s" },
  { id: "c5", top: "14%", scale: 0.6, duration: "120s", delay: "-60s" },
];

function getSceneTargets(scene: WeatherScene) {
  return {
    level: scene === "aurora" || scene === "rain" || scene === "snow" ? 1 : 0,
    dim: scene === "rain" || scene === "snow" ? 1 : 0,
    rays: scene === "sun" ? 1 : 0,
  };
}

function stepTowards(current: number, target: number, step: number): number {
  if (Math.abs(target - current) <= step) return target;
  return current + Math.sign(target - current) * step;
}

export function HeroWeatherBackground() {
  const isDark = useThemeMode() === "dark";
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [scene, setScene] = React.useState<WeatherScene>("aurora");
  const [hasShownSun, setHasShownSun] = React.useState(false);
  const [isInView, setIsInView] = React.useState(true);
  const [drivers, setDrivers] = React.useState(() => getSceneTargets("aurora"));

  const sceneRef = React.useRef<WeatherScene>("aurora");
  const manualRef = React.useRef(false);
  const lastAdvanceRef = React.useRef(0);
  const inViewRef = React.useRef(true);

  const advanceScene = React.useCallback((isManual: boolean) => {
    const idx = SCENES.indexOf(sceneRef.current);
    const next = SCENES[(idx + 1) % SCENES.length];
    sceneRef.current = next;
    if (isManual) {
      manualRef.current = true;
    }
    lastAdvanceRef.current = performance.now();
    setScene(next);
    if (next === "sun") {
      setHasShownSun(true);
    }
  }, []);

  // Track hero visibility so off-screen canvases pause cleanly
  React.useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        inViewRef.current = visible;
        setIsInView(visible);
        if (visible) {
          lastAdvanceRef.current = performance.now();
        }
      },
      { threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-cycle every 3000ms on desktop / 2000ms on mobile (disabled for reduced motion)
  React.useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const mobileMq = window.matchMedia("(max-width: 767px)");
    lastAdvanceRef.current = performance.now();

    const interval = window.setInterval(() => {
      if (manualRef.current || !inViewRef.current || document.visibilityState !== "visible") {
        return;
      }
      const period = mobileMq.matches ? 2000 : 3000;
      if (performance.now() - lastAdvanceRef.current >= period) {
        advanceScene(false);
      }
    }, 250);

    const onPointerDown = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const target = e.target as Element | null;
      if (target?.closest("a, button, input, textarea, select, [role='button'], nav, video")) {
        return;
      }
      const rect = el.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        advanceScene(true);
      }
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [advanceScene]);

  // Smoothly ramp shader uniforms { level, dim, rays } over 1200ms in 50ms linear steps
  React.useEffect(() => {
    const targets = getSceneTargets(scene);
    const step = 50 / 1200;

    const timer = window.setInterval(() => {
      setDrivers((prev) => {
        const nextLevel = stepTowards(prev.level, targets.level, step);
        const nextDim = stepTowards(prev.dim, targets.dim, step);
        const nextRays = stepTowards(prev.rays, targets.rays, step);
        if (
          nextLevel === prev.level &&
          nextDim === prev.dim &&
          nextRays === prev.rays
        ) {
          return prev;
        }
        return { level: nextLevel, dim: nextDim, rays: nextRays };
      });
    }, 50);

    return () => window.clearInterval(timer);
  }, [scene]);

  const showRain = scene === "rain";
  const showSnow = scene === "snow";
  const showClouds = scene === "clouds" || scene === "sun";
  const showSun = scene === "sun";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-scene={scene}
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle permanent Stratwings royal-blue ambient top gradient (light mode only; dark mode relies on the live weather layers) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_80%_65%_at_50%_-12%,rgba(34,87,235,0.14),rgba(59,130,246,0.06)_48%,transparent_76%)] dark:hidden"
      />

      {/* Top 600px Atmospheric Canopy (Aurora, Sky + Drifting Clouds, Sun Orbs) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px]">
        {/* Layer 1: Aurora WebGL2 Canvas */}
        <HeroAuroraCanvas level={drivers.level} dim={drivers.dim} active={isInView} isDark={isDark} />

        {/* Layer 4: Sky Tint + 5 Drifting CSS Clouds */}
        <div
          className={`pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_55%,transparent)] transition-opacity ease-in-out ${
            showClouds ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDuration: "1200ms" }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(212_232_255),rgb(235_245_255/0.75)_45%,transparent)] dark:bg-[linear-gradient(to_bottom,rgb(30_41_59/0.55),rgb(23_32_48/0.3)_45%,transparent)]" />
          <div
            className={`absolute inset-0 transition-opacity duration-[1200ms] ${
              showSun ? "opacity-40" : "opacity-100"
            }`}
          >
            {CLOUDS.map((cloud) => (
              <div
                key={cloud.id}
                className="hero-cloud absolute left-0 h-24 w-72"
                style={
                  {
                    top: cloud.top,
                    "--cloud-scale": cloud.scale,
                    animationDuration: cloud.duration,
                    animationDelay: cloud.delay,
                  } as React.CSSProperties
                }
              >
                <span className="absolute left-6 top-8 h-14 w-40 rounded-full bg-white/90 blur-md dark:bg-slate-400/10 dark:blur-lg" />
                <span className="absolute left-20 top-2 h-20 w-28 rounded-full bg-white/95 blur-md dark:bg-slate-300/10 dark:blur-lg" />
                <span className="absolute left-36 top-7 h-14 w-28 rounded-full bg-white/90 blur-md dark:bg-slate-400/10 dark:blur-lg" />
              </div>
            ))}
          </div>
        </div>

        {/* Layer 5b: Sun Breathing Radial Orbs (light mode only; dark mode renders cool volumetric moonlight shafts) */}
        <div
          className={`pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_55%,transparent)] transition-opacity ease-in-out dark:hidden ${
            showSun ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDuration: "1200ms" }}
        >
          <div className="hero-sun absolute right-[-300px] top-[-320px] size-[820px] rounded-full bg-[radial-gradient(circle,rgb(255_244_204)_0%,rgb(255_229_160/0.7)_30%,rgb(255_222_150/0.25)_55%,transparent_72%)] blur-3xl" />
          <div className="absolute right-[-80px] top-[-140px] size-[360px] rounded-full bg-[radial-gradient(circle,rgb(255_252_235)_0%,rgb(255_240_190/0.6)_45%,transparent_70%)] blur-2xl" />
        </div>
      </div>

      {/* Full-Height Hero Layers (Rain puddles, Snowdrifts, Volumetric Sun Rays) */}
      {/* Layer 2: Rain 2D Canvas */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity ease-in-out ${
          showRain ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDuration: "1200ms" }}
      >
        <HeroPrecipitationCanvas mode="rain" shown={showRain} visible={isInView} isDark={isDark} />
      </div>

      {/* Layer 3: Snow 2D Canvas */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity ease-in-out ${
          showSnow ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDuration: "1200ms" }}
      >
        <HeroPrecipitationCanvas mode="snow" shown={showSnow} visible={isInView} isDark={isDark} />
      </div>

      {/* Layer 5a: Sun Volumetric God Rays WebGL2 Canvas (lazy-mounted on first sun scene) */}
      {hasShownSun ? (
        <div className="pointer-events-none absolute inset-0">
          <HeroSunRaysCanvas rays={drivers.rays} active={isInView} isDark={isDark} />
        </div>
      ) : null}
    </div>
  );
}

