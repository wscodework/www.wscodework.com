"use client";
import { useId } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { cn } from "@/lib/utils";

type ParticlesProps = {
  id?: string;
  className?: string;
  background?: string;
  minSize?: number;
  maxSize?: number;
  speed?: number;
  particleColor?: string;
  particleDensity?: number;
};
export const SparklesCore = ({ id, className, background = "transparent", minSize = 0.5, maxSize = 2, speed = 1, particleColor = "#ffffff", particleDensity = 70 }: ParticlesProps) => {
  const generatedId = useId();
  return <ParticlesProvider init={loadSlim}>
    <div className={cn("h-full w-full", className)}>
      <Particles id={id || generatedId} className="h-full w-full" options={{
        background: { color: { value: background } },
        fullScreen: { enable: false },
        fpsLimit: 45,
        detectRetina: true,
        particles: {
          color: { value: particleColor },
          number: { value: particleDensity, density: { enable: true } },
          opacity: { value: { min: 0.15, max: 0.7 }, animation: { enable: true, speed, sync: false } },
          size: { value: { min: minSize, max: maxSize } },
          move: { enable: true, speed: 0.35, direction: "none", outModes: { default: "out" } },
          shape: { type: "circle" }
        }
      }} />
    </div>
  </ParticlesProvider>;
};

