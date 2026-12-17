import Image from "next/image";

export type CourtEnd = {
  name: string;
  note: string;
  pose: string;
  /** Classes de fundo e texto da metade. */
  tone: string;
};

/** Vermelho: cabeça para cima, tentáculos cortados pela diagonal. Preto: cabeça no centro, tentáculos para cima. */
const artClass = {
  red: "top-[17%] left-[4%] w-[92%]",
  black: "top-[2%] left-[24%] w-[74%]",
};

function End({ end, art, preload }: { end: CourtEnd; art: "red" | "black"; preload?: boolean }) {
  return (
    <div className={`absolute inset-0 [clip-path:polygon(0_0,100%_0,100%_41%,0_59%)] ${end.tone}`}>
      <div className={`absolute aspect-square ${artClass[art]}`}>
        <Image src={end.pose} alt="" fill preload={preload} sizes="(min-width: 1024px) 34vw, 70vw" className="object-contain" />
      </div>
      <div className="absolute top-[5%] left-[7%] max-w-[62%]">
        <p className="font-display text-[clamp(22px,2.3vw,36px)] leading-[0.98] font-extrabold tracking-[-0.03em]">{end.name}</p>
        <p className="mt-1.5 text-[13px] leading-[1.3] lg:text-[15px]">{end.note}</p>
      </div>
    </div>
  );
}

/**
 * Carta de duas pontas, como as figuras do baralho: as metades são o mesmo recorte e a
 * segunda está girada 180 graus, então a carta lê igual dos dois lados. Em cima fica o lado
 * do cliente, com o Otto vermelho; na outra ponta, o lado da equipe, com o Otto preto.
 */
export function CourtCard({ front, back, preload }: { front: CourtEnd; back: CourtEnd; preload?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[24px]">
      <End end={front} art="red" preload={preload} />
      <div className="absolute inset-0 rotate-180">
        <End end={back} art="black" preload={preload} />
      </div>
    </div>
  );
}
