"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/context";

// A ordem das etapas é dita pelo tamanho: cada peça é mais alta e mais clara que a anterior, até a
// entrega em vermelho. Os tons intermediários são derivados do petróleo (#24606B) e do petróleo suave.
const tiles = [
  "h-[34vw] bg-[#163a41] lg:h-[20svh]",
  "h-[42vw] bg-petroleo lg:h-[28svh]",
  "h-[50vw] bg-[#2f6f7b] lg:h-[36svh]",
  "h-[58vw] bg-[#a9cdd4] lg:h-[45svh]",
  "h-[68vw] bg-petroleo-soft lg:h-[56svh]",
];

/**
 * Como o projeto anda: cinco peças que crescem até a entrega, com o Otto em cada uma.
 * Embaixo de cada peça, os dois lados da etapa: o que é feito e o que o cliente acompanha.
 */
export function Process() {
  const { t } = useLanguage();
  const p = t.process;

  return (
    <section id="process" aria-labelledby="process-title" className="bg-ink py-24 text-paper md:py-32">
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-8">
        {/* No computador, o título ocupa o espaço vazio acima das peças menores. */}
        <div className="lg:absolute lg:top-0 lg:left-8 lg:z-10 lg:w-[52%]">
          <h2 id="process-title" data-reveal className="font-display text-[clamp(40px,6.2vw,96px)] leading-[0.93] font-extrabold tracking-[-0.045em]">
            {p.title}
          </h2>
          <p data-reveal style={{ "--i": 1 } as React.CSSProperties} className="mt-6 max-w-[40ch] text-lg leading-[1.5]">
            {p.lead}
          </p>
        </div>

        <ol className="mt-14 grid gap-12 lg:mt-0 lg:grid-cols-5 lg:gap-x-3 lg:gap-y-0 lg:pt-[max(0px,calc(380px-36svh))]">
          {p.steps.map((step, i) => (
            <li key={step.name} data-reveal style={{ "--i": i } as React.CSSProperties} className="lg:row-span-2 lg:grid lg:grid-rows-subgrid">
              <div className="flex items-end">
                <div className={`relative w-full overflow-hidden rounded-[24px] ${tiles[i]}`}>
                  <Image src={`/otto/otto-${step.pose}.png`} alt="" fill sizes="(min-width: 1024px) 20vw, 90vw" className="object-contain object-bottom px-3 pt-3" />
                </div>
              </div>
              <div className="pt-6 lg:pr-4">
                <h3 className="font-display text-[26px] leading-[1.05] font-extrabold tracking-[-0.02em]">{step.name}</h3>
                <p className="mt-3 text-base leading-[1.5]">{step.body}</p>
                <p className="mt-4 text-base leading-[1.5] text-petroleo-soft">
                  <span className="block font-semibold">{p.youSee}</span>
                  {step.see}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
