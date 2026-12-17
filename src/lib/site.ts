/**
 * Endereço público do site, usado em links canônicos, sitemap, dados estruturados e imagem de
 * compartilhamento. Vale também nas prévias, para que só o domínio real seja indexado.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://go-all.in").replace(/\/$/, "");
