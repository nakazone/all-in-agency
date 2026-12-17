"use client";

import { useMotionValueEvent, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Quadros do giro em public/otto/giro, do Otto vermelho (000) ao preto (último). */
const COUNT = 61;
const SIZE = 640;
const src = (i: number) => `/otto/giro/${String(i).padStart(3, "0")}.webp`;

/**
 * Giro contínuo do Otto, do vermelho ao preto, conduzido pela rolagem. São quadros desenhados
 * num canvas: avançar um vídeo pela rolagem engasga. Os quadros só baixam quando a seção se
 * aproxima; até todos chegarem, ou se algum falhar, aparece o conteúdo de reserva.
 */
export function OttoTurn({ progress, children }: { progress: MotionValue<number>; children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const images = useRef<HTMLImageElement[]>([]);
  const drawn = useRef(-1);
  const [ready, setReady] = useState(false);

  const draw = (v: number) => {
    const i = Math.round(Math.min(1, Math.max(0, v)) * (COUNT - 1));
    const ctx = canvas.current?.getContext("2d");
    const image = images.current[i];
    if (!ctx || !image || i === drawn.current) return;
    drawn.current = i;
    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.drawImage(image, 0, 0, SIZE, SIZE);
  };

  useEffect(() => {
    const el = canvas.current;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    // Quem pediu para economizar dados fica com os desenhos de reserva.
    if (!el || connection?.saveData) return;
    let alive = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const list = Array.from({ length: COUNT }, (_, i) => {
          const image = new Image();
          image.src = src(i);
          return image;
        });
        Promise.all(list.map((image) => image.decode())).then(
          () => {
            if (!alive) return;
            images.current = list;
            draw(progress.get());
            setReady(true);
          },
          () => {
            // Sem todos os quadros, os desenhos de reserva continuam na tela.
          },
        );
      },
      { rootMargin: "150% 0px" },
    );
    io.observe(el);
    return () => {
      alive = false;
      io.disconnect();
    };
  }, [progress]);

  useMotionValueEvent(progress, "change", draw);

  return (
    <>
      {!ready && children}
      <canvas ref={canvas} width={SIZE} height={SIZE} className={`absolute inset-0 h-full w-full ${ready ? "" : "invisible"}`} />
    </>
  );
}
