"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n/context";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { LandingBack, LandingFront, type Size } from "./sides/LandingDemo";
import { PortalBack, PortalFront } from "./sides/PortalDemo";
import { SiteBack, SiteFront, type Floor } from "./sides/SiteDemo";
import type { Visitor } from "./sides/ui";

const kinds = ["site", "lp", "app"] as const;
type Kind = (typeof kinds)[number];

const none: Record<Kind, Visitor | null> = { site: null, lp: null, app: null };

/**
 * "Todo projeto tem dois lados": uma carta grande com o lado do cliente numa ponta e o da
 * equipe na outra, de cabeça para baixo. Agir no lado do cliente gira a carta 180 graus e
 * mostra o resultado no lado da equipe. Nada é enviado: tudo vive no estado da página.
 */
export function Sides() {
  const { t } = useLanguage();
  const s = t.sides;
  const reduced = useReducedMotion();
  const [kind, setKind] = useState<Kind>("site");
  const [turned, setTurned] = useState(false);
  const [sent, setSent] = useState(none);
  const [name, setName] = useState("");
  const [floor, setFloor] = useState<Floor>("oak");
  const [size, setSize] = useState<Size>("m");
  const teamButton = useRef<HTMLButtonElement>(null);

  const send = () => {
    setSent((prev) => ({ ...prev, [kind]: { name: name.trim() || s.you } }));
    setTurned(true);
    // O lado do cliente fica inerte ao virar: o foco segue para o lado que apareceu.
    teamButton.current?.focus({ preventScroll: true });
  };
  const choose = (k: Kind) => {
    setKind(k);
    setTurned(false);
  };

  const fields = { s, name, setName, onSend: send };
  const front = {
    site: <SiteFront {...fields} floor={floor} setFloor={setFloor} />,
    lp: <LandingFront {...fields} size={size} setSize={setSize} />,
    app: <PortalFront s={s} visitor={sent.app} onSend={send} />,
  }[kind];
  const back = {
    site: <SiteBack s={s} floor={floor} visitor={sent.site} />,
    lp: <LandingBack s={s} size={size} visitor={sent.lp} />,
    app: <PortalBack s={s} visitor={sent.app} />,
  }[kind];

  const pill = "inline-flex min-h-12 items-center justify-center rounded-full px-2 text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 sm:px-6 sm:text-base";

  return (
    <section id="work" aria-labelledby="work-title" className="overflow-hidden bg-petroleo pt-24 text-white md:pt-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="work-title" data-reveal className="font-display text-[clamp(40px,6.2vw,96px)] leading-[0.93] font-extrabold tracking-[-0.045em] text-balance lg:col-span-8">
            {s.title}
          </h2>
          <p data-reveal style={{ "--i": 1 } as React.CSSProperties} className="max-w-[40ch] text-lg leading-[1.5] lg:col-span-4">
            {s.lead}
          </p>
        </div>

        <div data-reveal style={{ "--i": 2 } as React.CSSProperties} className="relative z-10 mt-12 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label={s.pick} className="flex w-full rounded-full bg-ink/30 p-1 sm:w-fit">
            {kinds.map((k) => (
              <button key={k} type="button" aria-pressed={k === kind} onClick={() => choose(k)} className={`flex-1 sm:flex-none ${pill} ${k === kind ? "bg-white text-ink" : "hover:bg-white/10"}`}>
                {s.tabs[k]}
              </button>
            ))}
          </div>
          <div role="group" aria-label={s.sideLabel} className="flex w-full rounded-full bg-ink/30 p-1 sm:w-fit">
            {[false, true].map((side) => (
              <button key={String(side)} ref={side ? teamButton : undefined} type="button" aria-pressed={side === turned} onClick={() => setTurned(side)} className={`flex-1 sm:flex-none ${pill} ${side === turned ? "bg-red text-white" : "hover:bg-white/10"}`}>
                {side ? s.team : s.customer}
              </button>
            ))}
          </div>
        </div>

        {/* A carta: duas pontas iguais em tamanho. A seção corta a de baixo, que aparece invertida. */}
        <div data-reveal style={{ "--i": 3 } as React.CSSProperties} className="mt-6 h-[782px] [clip-path:inset(-100vh_-100vw_0_-100vw)] md:h-[686px]">
          <motion.div
            className="relative h-[1368px] md:h-[1176px]"
            initial={false}
            animate={{ rotate: turned ? 180 : 0, scale: reduced ? 1 : turned ? [1, 0.72, 1] : [1, 0.721, 1] }}
            transition={reduced ? { duration: 0 } : { duration: 0.95, ease: [0.65, 0, 0.2, 1] }}
          >
            <div data-ui inert={turned} className="absolute inset-x-0 top-0 h-[680px] overflow-hidden rounded-[24px] md:h-[584px]">{front}</div>
            <div data-ui inert={!turned} className="absolute inset-x-0 bottom-0 h-[680px] rotate-180 overflow-hidden rounded-[24px] md:h-[584px]">{back}</div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 bg-ink text-paper">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-8 md:px-8 lg:flex-row lg:items-baseline lg:justify-between lg:gap-12">
          <p className="max-w-[62ch] text-lg leading-[1.5]" aria-live="polite">{s.about[kind]}</p>
          <p className="text-[15px] text-paper/75">{s.note}</p>
        </div>
      </div>
    </section>
  );
}
