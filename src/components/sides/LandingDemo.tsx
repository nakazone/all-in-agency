import Image from "next/image";
import { actionClass, Detail, inputClass, Row, TeamShell, type SidesText, type Visitor } from "./ui";

export const sizes = ["s", "m", "l"] as const;
export type Size = (typeof sizes)[number];

/** Lado do cliente: uma oferta, um formulário curto. */
export function LandingFront({ s, size, setSize, name, setName, onSend }: { s: SidesText; size: Size; setSize: (v: Size) => void; name: string; setName: (v: string) => void; onSend: () => void }) {
  const x = s.lp;
  return (
    <div className="relative flex h-full flex-col bg-paper text-ink">
      <p className="bg-ink px-5 py-3 text-[13px] text-paper md:px-8 md:text-[15px]">{x.ad}</p>
      <div className="relative flex flex-1 flex-col justify-between overflow-hidden">
        <Image src="/demo/kitchen.webp" alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover object-[65%_60%] md:object-[50%_60%]" />
        <div className="relative p-5 md:max-w-[78%] md:pt-9 md:pl-[16%]">
          <p className="max-w-[14ch] text-balance font-display text-[34px] leading-[0.96] font-extrabold tracking-[-0.035em] md:max-w-none md:text-[52px]">{x.title}</p>
          <p className="mt-3 max-w-[24ch] text-base leading-[1.4] md:max-w-none md:text-lg">{x.body}</p>
        </div>
        <form
          className="relative m-3 grid gap-4 rounded-2xl bg-white p-5 md:m-8 md:grid-cols-[1.2fr_1fr_auto] md:items-end"
          onSubmit={(e) => {
            e.preventDefault();
            onSend();
          }}
        >
          <fieldset>
            <legend className="mb-2 text-[15px] font-medium">{x.size}</legend>
            <div className="flex gap-1 rounded-xl bg-paper p-1">
              {sizes.map((v) => (
                <label key={v} className="flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-lg text-[15px] font-medium has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-petroleo">
                  <input type="radio" name="demo-size" value={v} checked={v === size} onChange={() => setSize(v)} className="sr-only" />
                  {x.sizes[v]}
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
    </div>
  );
}

/** Lado da equipe: cada contato mostra a busca que o trouxe. */
export function LandingBack({ s, size, visitor }: { s: SidesText; size: Size; visitor: Visitor | null }) {
  const x = s.lp;
  const detail = (term: string, v: Size) => `${x.termLabel}: ${term} · ${x.sizes[v]}`;
  return (
    <TeamShell side={s.team} brand={x.brand} menu={x.menu} title={x.inbox}>
      <div className={`mt-5 grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] content-start gap-5 ${visitor ? "md:grid-cols-[minmax(0,1fr)_280px]" : ""}`}>
        <ul className="flex flex-col gap-1.5">
          {visitor ? (
            <Row fresh name={visitor.name} detail={detail(x.term, size)} when={s.now} status={s.fresh} />
          ) : (
            <li className="rounded-xl bg-petroleo-soft px-4 py-4 text-[15px]">{x.empty}</li>
          )}
          {x.rows.map((r) => (
            <Row key={r.name} name={r.name} detail={detail(r.term, r.size)} when={r.when} status={r.status} />
          ))}
        </ul>
        {visitor && (
          <div className="hidden flex-col gap-4 md:flex">
            <Image src="/demo/kitchen.webp" alt="" width={560} height={315} className="h-32 w-full rounded-lg object-cover" />
            <Detail items={[{ label: s.source, value: x.sourceValue }, { label: s.next, value: x.nextValue }]} />
          </div>
        )}
      </div>
    </TeamShell>
  );
}
