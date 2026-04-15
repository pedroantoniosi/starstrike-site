import type { ApiItem } from "../types/productTypes";

export const news: ApiItem[] = [
  {
    id: 1,
    titulo: "StarStrike Orignal 500ml",
    subtitulo: "Versão recomendada",
    imagem: ["/src/assets/img/news/skate-1.jpg"],
    route: "amazon.com",
    date: new Date().toISOString(),
  },
  {
    id: 2,
    titulo: "StarStrike Zero 500ml",
    subtitulo: "Versão recomendada",
    imagem: ["/src/assets/img/news/grils-1.png"],
    route: "amazon.com",
    date: new Date().toISOString(),
  },
  {
    id: 3,
    titulo: "StarStrike Frutas Vermelhas 500ml",
    subtitulo: "Versão recomendada",
    imagem: ["/src/assets/img/news/fmx-1.webp"],
    route: "amazon.com",
    date: new Date().toISOString(),
  },
];
