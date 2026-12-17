"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/context";
import { useHand } from "@/lib/hand";

// Cada carta tem a metade de cima clara, onde o Otto aparece, e a de baixo em cor cheia.
const tones = [
  { top: "bg-petroleo-soft", base: "bg-red text-white", button: "bg-white text-ink" },
  { top: "bg-petroleo-soft", base: "bg-petroleo text-white", button: "bg-white text-ink" },
  { top: "bg-petroleo-soft", base: "bg-ink text-paper", button: "bg-white text-ink" },
  { top: "bg-petroleo-soft", base: "bg-white text-ink", button: "bg-ink text-white" },
];
// Leque: rotação e altura de cada carta, com as de fora mais baixas, como numa mão.
const fan = ["lg:-rotate-[7deg] lg:translate-y-10", "lg:-rotate-[2.5deg] lg:translate-y-1", "lg:rotate-[2.5deg] lg:translate-y-1", "lg:rotate-[7deg] lg:translate-y-10"];

/**
 * "Monte sua mão": os serviços são cartas. Escolher uma carta a levanta e a põe na mão;
 * a mão segue com a mensagem do formulário de contato. Sem script, as cartas e o
 * texto continuam lá, e o contato funciona do mesmo jeito.
 */
export function Hand() {
  const { t } = useLanguage();
  const { hand, toggle, has } = useHand();
  const h = t.hand;
  const names = h.cards.filter((c) => hand.includes(c.id)).map((c) => c.name);

  return (
    <section id="services" aria-labelledby="hand-title" className="overflow-hidden bg-paper py-24 text-ink md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="hand-title" data-reveal className="font-display text-[clamp(40px,6.2vw,96px)] leading-[0.93] font-extrabold tracking-[-0.045em] lg:col-span-8">
            {h.title}
          </h2>
          <p data-reveal style={{ "--i": 1 } as React.CSSProperties} className="max-w-[40ch] text-lg leading-[1.5] lg:col-span-4">
            {h.lead}
          </p>
        </div>

        {/* Celular: cartas empilhadas. Computador: uma mão aberta, com as cartas sobrepostas. */}
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:flex lg:justify-center lg:gap-0 lg:px-6 lg:pb-16">
          {h.cards.map((card, i) => {
            const picked = has(card.id);
            const tone = tones[i];
            return (
              <li key={card.id} data-reveal style={{ "--i": i + 2 } as React.CSSProperties} className={`relative lg:w-[26%] lg:flex-none lg:not-first:-ml-3 ${picked ? "lg:z-10" : ""} hover:z-20 focus-within:z-20`}>
                <article
                  className={`relative flex h-full flex-col overflow-hidden rounded-[24px] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${tone.top} ${fan[i]} ${
                    picked ? "lg:-translate-y-10 lg:rotate-0" : "lg:hover:-translate-y-4"
                  }`}
                >
                  <div className="relative aspect-[5/4]">
                    <Image
                      src={`/otto/otto-${card.pose}.png`}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 90vw"
                      className={`object-contain object-bottom px-4 pt-5 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${picked ? "scale-110 -rotate-6" : ""}`}
                    />
                  </div>
                  {/* O corte diagonal repete o da carta da abertura. */}
                  <div className={`relative -mt-10 flex flex-1 flex-col px-6 pt-20 pb-6 [clip-path:polygon(0_56px,100%_0,100%_100%,0_100%)] ${tone.base}`}>
                    <h3 className="font-display text-[clamp(28px,2.5vw,38px)] leading-[0.98] font-extrabold tracking-[-0.03em]">{card.name}</h3>
                    <p className="mt-4 mb-7 text-base leading-[1.5]">{card.body}</p>
                    <button
                      type="button"
                      aria-pressed={picked}
                      onClick={() => toggle(card.id)}
                      className={`mt-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition-transform duration-200 active:scale-[0.97] ${tone.button}`}
                    >
                      {picked && (
                        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 8.5l3.2 3L13 4.5" />
                        </svg>
                      )}
                      {picked ? h.added : h.add}
                      <span className="sr-only">: {card.name}</span>
                    </button>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center sm:gap-8">
          <p className="text-lg" aria-live="polite">
            <span className="font-semibold">{h.summaryLabel}: </span>
            {names.length ? names.join(" + ") : h.summaryEmpty}
          </p>
          <a
            href="#contact"
            className={`inline-flex min-h-12 w-fit items-center rounded-full px-6 text-base font-semibold transition-[background-color,color,transform] duration-200 active:scale-[0.97] ${
              names.length ? "bg-red text-white hover:bg-red-dark" : "bg-white text-ink hover:bg-petroleo-soft"
            }`}
          >
            {h.talk}
          </a>
        </div>
      </div>
    </section>
  );
}
