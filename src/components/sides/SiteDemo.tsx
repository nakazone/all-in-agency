import Image from "next/image";
import { actionClass, Detail, inputClass, Row, TeamShell, type SidesText, type Visitor } from "./ui";

export const floors = ["oak", "walnut", "tile"] as const;
export type Floor = (typeof floors)[number];

const Swatch = ({ floor, className = "h-11 w-11" }: { floor: Floor; className?: string }) => (
  <Image src={`/demo/floor-${floor}.webp`} alt="" width={240} height={240} className={`shrink-0 rounded-lg object-cover ${className}`} />
);

/** Lado do cliente: escolher um piso troca o piso da sala, e o pedido leva a escolha junto. */
export function SiteFront({ s, floor, setFloor, name, setName, onSend }: { s: SidesText; floor: Floor; setFloor: (f: Floor) => void; name: string; setName: (v: string) => void; onSend: () => void }) {
  const x = s.site;
  return (
    <div className="relative flex h-full flex-col bg-paper text-ink">
      <div className="relative z-10 flex items-center justify-between bg-white px-5 py-3.5 md:px-8">
        <span className="font-display text-xl font-extrabold">{x.brand}</span>
        <span className="hidden gap-7 text-[15px] md:flex">
          {x.nav.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
      </div>
      <div className="relative flex-1 overflow-hidden">
        {floors.map((f) => (
          <Image
            key={f}
            src={`/demo/room-${f}.webp`}
            alt=""
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            className={`object-cover object-[50%_70%] transition-opacity duration-500 ${f === floor ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        {/* O título mora na mesma superfície branca do formulário: legível com qualquer piso. */}
        <p className="absolute bottom-0 left-0 max-w-[92%] rounded-tr-[24px] bg-white pt-4 pr-6 pl-5 font-display text-[26px] leading-[1] font-extrabold tracking-[-0.03em] md:max-w-none md:pt-6 md:pr-9 md:pl-8 md:text-[44px]">{x.title}</p>
      </div>
      <form
        className="relative z-10 grid gap-4 bg-white p-5 md:grid-cols-[1.5fr_1fr_auto] md:items-end md:gap-6 md:px-8 md:py-6"
        onSubmit={(e) => {
          e.preventDefault();
          onSend();
        }}
      >
        <fieldset>
          <legend className="mb-2 text-[15px] font-medium">{x.choose}</legend>
          <div className="flex gap-2">
            {floors.map((f) => (
              <label key={f} className="relative flex flex-1 cursor-pointer flex-col gap-1.5 rounded-xl bg-paper p-1.5 text-[13px] leading-[1.2] sm:flex-row sm:items-center sm:gap-3 sm:text-[15px] font-medium has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-petroleo">
                <input type="radio" name="demo-floor" value={f} checked={f === floor} onChange={() => setFloor(f)} className="sr-only" />
                <Swatch floor={f} className="h-10 w-full sm:h-11 sm:w-11" />
                <span className="px-0.5 pb-0.5 sm:p-0">{x.floors[f]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="text-[15px] font-medium">
          <span className="mb-2 block">{s.firstName}</span>
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={24} autoComplete="off" className={inputClass} />
        </label>
        <button type="submit" className={actionClass}>{x.cta}</button>
      </form>
    </div>
  );
}

/** Lado da equipe: o pedido já entra com o piso escolhido. */
export function SiteBack({ s, floor, visitor }: { s: SidesText; floor: Floor; visitor: Visitor | null }) {
  const x = s.site;
  return (
    <TeamShell side={s.team} brand={x.brand} menu={x.menu} title={x.inbox}>
      <div className={`mt-5 grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] content-start gap-5 ${visitor ? "md:grid-cols-[minmax(0,1fr)_280px]" : ""}`}>
        <ul className="flex flex-col gap-1.5">
          {visitor ? (
            <Row fresh thumb={<Swatch floor={floor} />} name={visitor.name} detail={x.floors[floor]} when={s.now} status={s.fresh} />
          ) : (
            <li className="rounded-xl bg-petroleo-soft px-4 py-4 text-[15px]">{x.empty}</li>
          )}
          {x.rows.map((r) => (
            <Row key={r.name} thumb={<Swatch floor={r.floor} />} name={r.name} detail={x.floors[r.floor]} when={r.when} status={r.status} />
          ))}
        </ul>
        {visitor && (
          <div className="hidden flex-col gap-4 md:flex">
            <Swatch floor={floor} className="h-32 w-full" />
            <Detail items={[{ label: s.source, value: x.sourceValue }, { label: s.next, value: x.nextValue }]} />
          </div>
        )}
      </div>
    </TeamShell>
  );
}
