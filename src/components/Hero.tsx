"use client";

import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { CourtCard } from "./CourtCard";
import { MagneticButton } from "./MagneticButton";
import { useLanguage } from "@/lib/i18n/context";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

const ease = [0.23, 1, 0.32, 1] as const;

// Poses e cores de cada carta. A metade da equipe é sempre clara ou vermelha, para o Otto preto contrastar.
const faces = [
  { front: { pose: "/otto/otto-01-assinatura-frontal.png", tone: "bg-paper text-ink" }, back: { pose: "/otto/otto-21-preto-assinatura.png", tone: "bg-red text-white" } },
  { front: { pose: "/otto/otto-04-aponta-direita.png", tone: "bg-petroleo text-white" }, back: { pose: "/otto/otto-22-preto-acolhe.png", tone: "bg-paper text-ink" } },
  { front: { pose: "/otto/otto-14-confiante.png", tone: "bg-petroleo-soft text-ink" }, back: { pose: "/otto/otto-23-preto-curioso.png", tone: "bg-red text-white" } },
];

// Lugar de cada carta no leque, da frente para o fundo.
const places = [
  { x: "0%", y: "0%", rotate: -5, scale: 1, zIndex: 3 },
  { x: "14%", y: "-3%", rotate: 9, scale: 0.93, zIndex: 2 },
  { x: "-16%", y: "2%", rotate: -18, scale: 0.89, zIndex: 1 },
];

/** Palavra que gira no título, junto com a carta da frente. */
function RotatingWord({ word }: { word: string }) {
  const reduced = useReducedMotion();
  return (
    <span className="relative inline-block min-h-[1.05em] whitespace-nowrap text-red-on-dark">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          className="inline-block"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12, filter: "blur(6px)" }}
          transition={{ opacity: { duration: 0.15 }, y: { duration: 0.34, ease }, filter: { duration: 0.34, ease } }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Abertura: "Nós criamos" com a palavra que gira e o leque de três cartas em perspectiva.
 * A carta da frente acompanha a palavra. Girar a carta mostra a outra ponta: o que a
 * equipe opera. Mexer na carta para a troca automática, e há um botão para pausá-la.
 */
export function Hero() {
  const { t } = useLanguage();
  const h = t.hero;
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [turned, setTurned] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (reduced || !playing) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % faces.length), 2800);
    return () => window.clearInterval(id);
  }, [reduced, playing]);

  const turn = () => {
    setPlaying(false);
    setTurned((v) => !v);
  };
  const toggle = () => {
    if (!playing) setTurned(false);
    setPlaying((v) => !v);
  };

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 160, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 160, damping: 20 });
  const transform = useMotionTemplate`perspective(1400px) rotateX(${springX}deg) rotateY(${springY}deg)`;

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - rect.left) / rect.width - 0.5) * 14);
    rotateX.set(-((e.clientY - rect.top) / rect.height - 0.5) * 10);
  };
  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section id="top" className="relative overflow-hidden bg-ink text-paper" onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 pt-12 pb-16 md:px-8 lg:min-h-[calc(100svh-72px)] lg:grid-cols-12 lg:gap-6 lg:py-10">
        <div className="relative z-10 lg:col-span-7">
          <h1 className="font-display text-[clamp(44px,6.9vw,120px)] leading-[0.92] font-extrabold tracking-[-0.045em]">
            <span className="sr-only">{h.srTitle}</span>
            <span aria-hidden="true" className="mask-line">
              <span style={{ "--i": 0 } as React.CSSProperties}>{h.line1}</span>
            </span>
            <span aria-hidden="true" className="block">
              <RotatingWord word={h.rotating[index]} />
            </span>
          </h1>

          <div className="after-lines">
            <p className="mt-8 max-w-[42ch] text-lg leading-[1.5] md:text-[22px] md:leading-[1.45]">{h.lead}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <MagneticButton
                href="#contact"
                className="inline-flex min-h-14 items-center rounded-full bg-red px-8 text-lg font-semibold text-white transition-colors duration-200 hover:bg-red-dark"
              >
                {h.cta}
              </MagneticButton>
              <MagneticButton
                href="#work"
                className="inline-flex min-h-14 items-center rounded-full bg-white/10 px-7 text-lg font-semibold text-paper transition-colors duration-200 hover:bg-white/20"
              >
                {h.secondary}
              </MagneticButton>
            </div>
            <p className="mt-6 text-[15px] text-paper/75">{h.where}</p>
          </div>
        </div>

        <div className="deck-in flex flex-col items-center gap-8 lg:col-span-5">
          <motion.div className="relative aspect-[5/7] w-[62vw] max-w-[320px] lg:w-[min(31vw,56svh)] lg:max-w-[480px]" style={reduced ? undefined : { transform }}>
            {h.deck.map((card, i) => {
              const place = (i - index + faces.length) % faces.length;
              const front = place === 0;
              const { zIndex, ...at } = places[place];
              return (
                <motion.div
                  key={i}
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{ zIndex }}
                  initial={false}
                  animate={{ ...at, rotate: at.rotate + (front && turned ? 180 : 0) }}
                  transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 19 }}
                  onClick={front ? turn : undefined}
                >
                  <CourtCard
                    preload={i === 0}
                    front={{ name: card.front, note: card.frontNote, ...faces[i].front }}
                    back={{ name: card.back, note: card.backNote, ...faces[i].back }}
                  />
                </motion.div>
              );
            })}
          </motion.div>

          <div className="relative z-10 flex items-center gap-2">
            <button
              type="button"
              aria-pressed={turned}
              onClick={turn}
              className="inline-flex min-h-12 items-center gap-3 rounded-full bg-paper px-6 text-base font-semibold text-ink transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" className={`h-5 w-5 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${turned ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 8a6.5 6.5 0 0 1 11.5-2M16 12a6.5 6.5 0 0 1-11.5 2M16 2.5V6h-3.5M4 17.5V14h3.5" />
              </svg>
              {h.turnCard}
            </button>
            {!reduced && (
              <button
                type="button"
                aria-label={playing ? h.pause : h.play}
                onClick={toggle}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-colors duration-200 hover:bg-white/20"
              >
                <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor">
                  {playing ? <path d="M6 4h3v12H6zM11 4h3v12h-3z" /> : <path d="M6 3.5v13l10.5-6.5z" />}
                </svg>
              </button>
            )}
          </div>
          <p className="sr-only" aria-live="polite">
            {turned ? `${h.deck[index].back}: ${h.deck[index].backNote}` : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
