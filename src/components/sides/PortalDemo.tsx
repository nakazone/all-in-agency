import Image from "next/image";
import { actionClass, TeamShell, type SidesText, type Visitor } from "./ui";

/** Miniatura da página que está em aprovação: o próprio site da demonstração. */
function PagePreview({ s }: { s: SidesText }) {
  return (
    <div className="relative h-full min-h-[150px] overflow-hidden rounded-xl bg-paper">
      <Image src="/demo/room-oak.webp" alt="" fill sizes="(min-width: 768px) 560px, 90vw" className="object-cover object-[50%_80%]" />
      <div className="absolute inset-x-0 top-0 bg-white px-4 py-2.5 font-display text-[15px] font-extrabold">{s.site.brand}</div>
    </div>
  );
}

/** Lado do cliente: o portal pede uma decisão. */
export function PortalFront({ s, visitor, onSend }: { s: SidesText; visitor: Visitor | null; onSend: () => void }) {
  const x = s.app;
  return (
    <div className="flex h-full flex-col bg-paper text-ink">
      <div className="flex items-center justify-between bg-white px-5 py-3.5 md:px-8">
        <span className="font-display text-xl font-extrabold">{x.portal}</span>
        <span className="hidden gap-7 text-[15px] md:flex">
          {x.menu.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
      </div>
      <div className="grid min-h-0 flex-1 gap-5 p-5 md:grid-cols-[1.25fr_1fr] md:gap-8 md:p-8">
        <PagePreview s={s} />
        <div className="flex flex-col md:justify-center">
          <p className="text-[15px] text-gray">{x.project}</p>
          <p className="mt-1 font-display text-[28px] leading-[1.02] font-extrabold tracking-[-0.025em] md:text-[36px]">{x.version}</p>
          <p className={`mt-4 w-fit rounded-lg px-3 py-1.5 text-[15px] font-semibold ${visitor ? "bg-petroleo text-white" : "bg-red-soft text-red-dark"}`}>{visitor ? x.approved : x.waiting}</p>
          <p className="mt-4 max-w-[36ch] text-base leading-[1.5]">{x.body}</p>
          <button type="button" onClick={onSend} className={`mt-6 w-fit ${actionClass}`}>{x.cta}</button>
        </div>
      </div>
    </div>
  );
}

/** Lado da equipe: a etapa aprovada muda de coluna na hora. */
export function PortalBack({ s, visitor }: { s: SidesText; visitor: Visitor | null }) {
  const x = s.app;
  const home = {
    title: x.cards.home,
    note: visitor ? `${x.approvedBy} ${visitor.name}, ${s.now}` : x.waitingFor,
    fresh: Boolean(visitor),
  };
  const columns = [
    visitor ? [{ title: x.cards.contact, note: x.waitingFor }] : [home, { title: x.cards.contact, note: x.waitingFor }],
    visitor ? [home, { title: x.cards.logo, note: x.doneNote }] : [{ title: x.cards.logo, note: x.doneNote }],
    [{ title: x.cards.form, note: x.buildNote }],
  ];
  return (
    <TeamShell side={s.team} brand="All In" menu={x.teamMenu} title={x.board}>
      <div className="mt-5 grid min-h-0 flex-1 gap-3 md:grid-cols-3">
        {columns.map((cards, i) => (
          <div key={x.columns[i]} className="rounded-2xl bg-paper p-3">
            <p className="px-1 text-[15px] font-semibold">{x.columns[i]}</p>
            <ul className="mt-2 flex flex-col gap-2 md:mt-3">
              {cards.map((c) => (
                <li key={c.title} className={`rounded-xl p-3 md:p-4 ${"fresh" in c && c.fresh ? "bg-red text-white" : "bg-white"}`}>
                  <p className="text-base leading-[1.25] font-semibold">{c.title}</p>
                  <p className={`mt-1 text-[13px] md:text-[15px] ${"fresh" in c && c.fresh ? "text-white" : "text-gray"}`}>{c.note}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </TeamShell>
  );
}
