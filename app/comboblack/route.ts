import { serveLp } from "@/lib/serve-lp";

// Combo de 5 cursos online do James com 5 anos de acesso. Nasceu como oferta de
// Black Friday (17 a 27/11); desde 01/12 mostra o valor normal, sem nada de Black.
// Fora do sitemap e com noindex no HTML: o tráfego é de anúncio e lista.
export const dynamic = "force-static";

export function GET(req: Request) {
  return serveLp(req, { file: "comboblack.html" });
}
