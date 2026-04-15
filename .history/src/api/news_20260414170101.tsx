import type { ApiItem } from "../types/types";

export const news: ApiItem[] = [
  {
    id: 1,
    titulo: "Projeto Alpha",
    subtitulo: "Versão recomendada",
    imagem: [
      "/src/assets/img/news/skate-1.jpg",
      "/src/assets/img/news/skate-1.jpg",
    ],
    route: "",
    text: ["Feature 1", "Feature 2", "Feature 3"],
    date: new Date().toISOString(),
  },
  {
    id: 2,
    titulo: "Projeto Delta",
    subtitulo: "Versão recomendada",
    imagem: [
      "/src/assets/img/news/grils-1.png",
      "/src/assets/img/news/grils-2.png",
    ],
    route: "",
    text: ["Item A", "Item B"],
    date: new Date().toISOString(),
  },
  {
    id: 3,
    titulo: "Projeto Delta",
    subtitulo: "Versão recomendada",
    imagem: ["/src/assets/img/news/fmx-1.webp"],
    route: "",
    text: ["Item A", "Item B"],
    date: new Date().toISOString(),
  },
];
