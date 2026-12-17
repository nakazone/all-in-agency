import Image from "next/image";
import type { ReactNode } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export type SidesText = Dictionary["sides"];

/** Pedido feito pelo visitante em uma demonstração. Vive só na página. */
export type Visitor = { name: string };

export const inputClass =
  "h-12 w-full rounded-lg border border-line-control bg-white px-4 text-base text-ink outline-none focus-visible:border-ink";
export const actionClass =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-red px-6 text-base font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-red-dark active:scale-[0.97]";

/** Moldura do lado da equipe: menu em carvão e a área de trabalho. */
export function TeamShell({ side, brand, menu, title, children }: { side: string; brand: string; menu: readonly string[]; title: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col bg-white text-ink">
    <div className="flex min-h-0 flex-1">
      <div className="hidden w-[200px] shrink-0 flex-col gap-1 bg-ink p-5 text-[15px] text-paper/80 md:flex">
        <span className="mb-5 px-3 font-display text-xl font-extrabold text-paper">{brand}</span>
        {menu.map((m, i) => (
          <span key={m} className={`rounded-lg px-3 py-2.5 ${i === 0 ? "bg-white/10 font-semibold text-paper" : ""}`}>
            {m}
          </span>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-5 md:p-8">
        <p className="font-display text-2xl font-extrabold tracking-[-0.02em] md:text-[28px]">{title}</p>
        {children}
      </div>
    </div>
      {/* Ponta da carta: é o que aparece, de cabeça para baixo, enquanto o lado do cliente está em pé. */}
      <div className="relative flex h-24 shrink-0 items-center justify-between overflow-hidden bg-red px-5 text-white md:px-8">
        <p className="font-display text-[26px] font-extrabold tracking-[-0.03em] md:text-[34px]">{side}</p>
        <Image src="/otto/otto-21-preto-assinatura.png" alt="" width={320} height={320} className="absolute -bottom-3 right-3 w-[132px] md:right-8 md:w-[150px]" />
      </div>
    </div>
  );
}

/** Linha de lista do lado da equipe. A do visitante fica destacada. */
export function Row({ fresh, thumb, name, detail, when, status }: { fresh?: boolean; thumb?: ReactNode; name: string; detail: string; when: string; status: string }) {
  return (
    <li className={`flex items-center gap-4 rounded-xl px-3 py-3 ${fresh ? "bg-red-soft" : "odd:bg-paper"}`}>
      {thumb}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-base font-semibold">{name}</span>
        <span className="block truncate text-[15px] text-gray">{detail}</span>
      </span>
      <span className="shrink-0 text-right">
        <span className={`block text-[15px] font-semibold ${fresh ? "text-red-dark" : ""}`}>{status}</span>
        <span className="block text-[13px] text-gray">{when}</span>
      </span>
    </li>
  );
}

/** Ficha do pedido do visitante, ao lado da lista. */
export function Detail({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="grid gap-4 rounded-2xl bg-petroleo-soft p-5">
      {items.map((x) => (
        <div key={x.label}>
          <dt className="text-[13px] text-ink/80">{x.label}</dt>
          <dd className="text-base leading-[1.35] font-semibold">{x.value}</dd>
        </div>
      ))}
    </dl>
  );
}
