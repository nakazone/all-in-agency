"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useRef, useState } from "react";
import { OttoTurn } from "./OttoTurn";
import { useLanguage } from "@/lib/i18n/context";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

// O giro do Otto em quatro desenhos: vermelho, giro de marca, transição e preto. Girar a imagem
// vermelha não produz a preta: são desenhos diferentes (regra da referência da marca).
const frames = [
  { src: "/otto/otto-01-assinatura-frontal.png", from: -1, to: 0.3, turn: [0, 48] },
  { src: "/otto/otto-27-giro-de-marca.webp", from: 0.3, to: 0.58, turn: [-40, 170] },
  { src: "/otto/otto-24-preto-transicao.webp", from: 0.58, to: 0.76, turn: [-22, 6] },
  { src: "/otto/otto-21-preto-assinatura.png", from: 0.76, to: 2, turn: [-8, 0] },
];

function Frame({ progress, frame }: { progress: MotionValue<number>; frame: (typeof frames)[number] }) {
  const { from, to, turn } = frame;
  // Corte seco entre os desenhos: com os dois visíveis ao mesmo tempo, o Otto fica transparente.
  const opacity = useTransform(progress, (v): number => (v >= from && v < to ? 1 : 0));
  const rotate = useTransform(progress, [Math.max(from, 0), Math.min(to, 1)], turn);
  return (
    <motion.div style={{ opacity, rotate }} className="absolute inset-0">
      <Image src={frame.src} alt="" fill sizes="(min-width: 1024px) 45vw, 80vw" className="object-contain" />
    </motion.div>
  );
}

/**
 * Sobre: a rolagem gira o logo 180 graus (ele continua legível) e leva o Otto do vermelho ao
 * preto. O botão faz o mesmo percurso para quem não quer rolar. Com movimento reduzido, a
 * seção não fica presa na tela e o botão troca os dois estados direto.
 */
export function About() {
  const { t } = useLanguage();
  const a = t.about;
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [turned, setTurned] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.5 });
  const progress = useTransform(smooth, [0.12, 0.82], [0, 1]);
  const logoTurn = useTransform(progress, [0.05, 0.9], [0, 180]);
  useMotionValueEvent(progress, "change", (v) => {
    if (!reduced) setTurned(v > 0.5);
  });

  const onTurn = () => {
    const el = ref.current;
    if (reduced || !el) {
      setTurned((v) => !v);
      return;
    }
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: turned ? top : top + el.offsetHeight - window.innerHeight, behavior: "smooth" });
  };

  return (
    <section id="about" ref={ref} aria-labelledby="about-title" className={`bg-petroleo-soft text-ink ${reduced ? "" : "h-[280svh]"}`}>
      <div className={`flex items-center overflow-hidden ${reduced ? "py-24" : "sticky top-[72px] h-[calc(100svh-72px)]"}`}>
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-6 px-5 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="about-title" className="font-display text-[clamp(40px,6.2vw,96px)] leading-[0.93] font-extrabold tracking-[-0.045em]">
              <span className="block">{a.line1}</span>
              <span className="block">{a.line2}</span>
            </h2>
            {/* Os dois textos dividem o mesmo lugar: o primeiro com a marca em pé, o segundo com ela girada. */}
            <div className="mt-5 grid max-w-[46ch] lg:mt-8">
              {a.blocks.map((b, i) => {
                const on = (i === 1) === turned;
                return (
                  <div key={b.title} className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-300 ${on ? "visible opacity-100" : "invisible opacity-0"}`} aria-hidden={!on}>
                    <h3 className="font-display text-[26px] leading-[1.05] font-extrabold tracking-[-0.02em]">{b.title}</h3>
                    <p className="mt-2 text-base leading-[1.5] lg:mt-3 lg:text-lg">{b.body}</p>
                  </div>
                );
              })}
            </div>
            <button
              type="button"
              aria-pressed={turned}
              onClick={onTurn}
              className="mt-5 inline-flex min-h-12 items-center rounded-full bg-red px-6 text-base font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-red-dark active:scale-[0.97] lg:mt-8"
            >
              {turned ? a.turned : a.turn}
            </button>
          </div>

          <div className="flex items-center justify-center gap-4 lg:col-span-7 lg:gap-6">
            <motion.div className="w-[42%] shrink-0" style={reduced ? { rotate: turned ? 180 : 0 } : { rotate: logoTurn }}>
              <Image src="/brand/logo-principal.svg" alt="All In" width={354} height={198} unoptimized className="h-auto w-full" />
            </motion.div>
            <div className="relative aspect-square w-[min(52%,26svh)] shrink-0 lg:w-[min(54%,62svh)]" aria-hidden="true">
              {reduced ? (
                <Image src={turned ? frames[3].src : frames[0].src} alt="" fill sizes="45vw" className="object-contain" />
              ) : (
                <OttoTurn progress={progress}>
                  {frames.map((f) => (
                    <Frame key={f.src} progress={progress} frame={f} />
                  ))}
                </OttoTurn>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
