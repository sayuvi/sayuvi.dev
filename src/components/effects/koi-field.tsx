"use client";

import { type RefObject, useEffect, useRef } from "react";
import { gsap } from "@/animations/core/register";
import { prefersReducedMotion } from "@/animations/core/tokens";
import { POND, POND_SMALL } from "@/lib/koi";
import { createKoiRenderer } from "@/lib/koi-canvas";

const FPS = 30;
const SMALL_SCREEN_PX = 640;
const STILL_FRAME_SECONDS = 3;
const MAX_DPR = 2;

interface KoiFieldProps {
  pondRef: RefObject<HTMLElement | null>;
}

export function KoiField({ pondRef }: KoiFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const pondEl = pondRef.current;
    if (!canvas || !ctx || !pondEl) return;

    const reduced = prefersReducedMotion();
    const renderer = createKoiRenderer(ctx);
    let lastDraw = 0;
    let running = false;

    const measure = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const box = canvas.getBoundingClientRect();
      const area = pondEl.getBoundingClientRect();

      canvas.width = Math.round(box.width * dpr);
      canvas.height = Math.round(box.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      renderer.resize({
        width: box.width,
        height: box.height,
        cell: Number.parseFloat(getComputedStyle(canvas).getPropertyValue("--cell")) || 12,
        pond: { x: area.left - box.left, y: area.top - box.top, w: area.width, h: area.height },
        fish: box.width < SMALL_SCREEN_PX ? POND_SMALL : POND,
      });
      if (reduced) renderer.draw(STILL_FRAME_SECONDS);
    };

    const frame = (seconds: number) => {
      if (seconds - lastDraw < 1 / FPS - 0.002) return;
      lastDraw = seconds;
      renderer.draw(seconds);
    };

    const start = () => {
      if (running || reduced) return;
      running = true;
      gsap.ticker.add(frame);
    };
    const stop = () => {
      running = false;
      gsap.ticker.remove(frame);
    };

    let onScreen = true;
    const sync = () => (onScreen && !document.hidden ? start() : stop());

    measure();
    const intersection = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    const resize = new ResizeObserver(measure);
    intersection.observe(canvas);
    resize.observe(canvas);
    resize.observe(pondEl);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      stop();
      intersection.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [pondRef]);

  return <canvas ref={canvasRef} aria-hidden className="block h-full w-full" />;
}
