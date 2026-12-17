"use client";

import Image from "next/image";
import Link from "next/link";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "@/lib/i18n/context";
import { legalContent, legalPaths, type LegalKey } from "@/lib/content/legal";

const linkClass =
  "group relative inline-flex min-h-11 w-fit items-center text-lg text-paper/80 transition-colors duration-200 hover:text-paper";
// Sublinhado que cresce da esquerda ao passar o mouse ou focar.
const underline =
  "after:absolute after:bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-red-on-dark after:transition-transform after:duration-300 group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100";

/**
 * Fechamento: colunas de navegação, serviços e contato, o ambigrama em tamanho cheio e a
 * barra com os direitos, os documentos legais e o "voltar ao topo". Os links da home levam
 * "/" para servirem também nas outras páginas.
 */
export function Footer() {
  const { t, locale } = useLanguage();
  const f = t.footer;
  const nav = [
    { label: t.nav.services, href: "/#services" },
    { label: t.nav.ugc, href: "/ugc" },
    { label: t.nav.work, href: "/#work" },
    { label: t.nav.process, href: "/#process" },
    { label: t.nav.about, href: "/#about" },
    { label: t.nav.contact, href: "/#contact" },
  ];
  const legal = (Object.keys(legalPaths) as LegalKey[]).map((k) => ({ label: legalContent[locale][k].title, href: legalPaths[k] }));

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-8">
        {/* Colunas */}
        <div className="grid gap-12 pt-20 sm:grid-cols-2 md:pt-28 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col gap-5 lg:col-span-4">
            <p className="max-w-[24ch] font-display text-[22px] lg:text-[26px] leading-[1.15] font-extrabold tracking-[-0.02em]">{f.line}</p>
            <LanguageToggle className="w-fit" />
          </div>

          <nav aria-label={f.navTitle} className="lg:col-span-2 lg:col-start-6">
            <h2 className="text-[15px] font-semibold text-paper/60">{f.navTitle}</h2>
            <ul className="mt-3 flex flex-col">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`${linkClass} ${underline}`}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="text-[15px] font-semibold text-paper/60">{f.servicesTitle}</h2>
            <ul className="mt-3 flex flex-col">
              {t.hand.cards.map((c) => (
                <li key={c.id}>
                  <Link href="/#services" className={`${linkClass} ${underline}`}>
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/ugc" className={`${linkClass} ${underline}`}>
                  {t.nav.ugc}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 lg:col-start-10">
            <h2 className="text-[15px] font-semibold text-paper/60">{f.contactTitle}</h2>
            <ul className="mt-3 flex flex-col">
              <li>
                <a href={`mailto:${t.contact.email}`} className={`${linkClass} ${underline} break-all`}>
                  {t.contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${t.contact.phone.replace(/\s/g, "")}`} className={`${linkClass} ${underline}`}>
                  {t.contact.phone}
                </a>
              </li>
              <li className="pt-2 text-[15px] text-paper/70">{t.contact.places}</li>
            </ul>
          </div>
        </div>

        {/* O ambigrama fecha a página em tamanho cheio. Com o mouse em cima, gira e continua legível. */}
        <div className="group/mark flex justify-center py-20 md:py-28" aria-hidden="true">
          <Image
            src="/brand/logo-negativo.svg"
            alt=""
            width={354}
            height={198}
            unoptimized
            className="h-auto w-full max-w-[820px] transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.2,1)] motion-safe:group-hover/mark:rotate-180"
          />
        </div>

        {/* Barra final */}
        <div className="flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <p className="text-[15px] text-paper/70">
              © {new Date().getFullYear()} All In. {f.rights}
            </p>
            <ul className="flex flex-wrap gap-x-5">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center text-[15px] text-paper/70 underline-offset-4 hover:text-paper hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <a
            href="#top"
            className="group inline-flex min-h-11 w-fit items-center gap-3 rounded-full bg-white/10 px-5 text-[15px] font-semibold transition-colors duration-200 hover:bg-white/20"
          >
            {f.top}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-1">
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
