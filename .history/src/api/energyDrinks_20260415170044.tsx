import type { ApiItem } from "../types/productTypes";

export const news: ApiItem[] = [
  {
    id: 1,
    titulo: "Projeto Alpha",
    subtitulo: "Versão recomendada",
    imagem: [
      "/src/assets/img/news/skate-1.jpg",
      "/src/assets/img/news/skate-1.jpg",
    ],
    route: "amazon.com",
    text: [
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
    ],
    date: new Date().toISOString(),
  },
  {
    id: 2,
    titulo: "Projeto Alpha",
    subtitulo: "Versão recomendada",
    imagem: [
      "/src/assets/img/news/grils-1.png",
      "/src/assets/img/news/grils-2.png",
    ],
    route: "amazon.com",
    text: ["Item A", "Item B"],
    date: new Date().toISOString(),
  },
  {
    id: 3,
    titulo: "Projeto Alpha",
    subtitulo: "Versão recomendada",
    imagem: ["/src/assets/img/news/fmx-1.webp"],
    route: "amazon.com",
    text: ["Item A", "Item B"],
    date: new Date().toISOString(),
  },
];
