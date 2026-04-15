import type { ApiItem } from "../types/productTypes";

export const drinks: ApiItem[] = [
  {
    id: 1,
    titulo: "StarStrike Original 500ml",
    subtitulo: "Versão recomendada",
    imagem: ["/src/assets/img/drinks/starstrike-original.png"],
    route: "amazon.com",
    date: new Date().toISOString(),
  },
  {
    id: 2,
    titulo: "StarStrike Zero 500ml",
    subtitulo: "Versão recomendada",
    imagem: ["/src/assets/img/drinks/StarStrike-zero.png"],
    route: "amazon.com",
    date: new Date().toISOString(),
  },
  {
    id: 3,
    titulo: "StarStrike Frutas Vermelhas 500ml",
    subtitulo: "Versão recomendada",
    imagem: ["/src/assets/img/drinks/StarStrike-red.png"],
    route: "amazon.com",
    date: new Date().toISOString(),
  },
];
