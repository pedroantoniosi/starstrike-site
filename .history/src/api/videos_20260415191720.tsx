import type { ApiItem } from "../types/cardTypes";

export const videos: ApiItem[] = [
  {
    id: 1,
    titulo: "Projeto Alpha",
    subtitulo: "Versão recomendada",
    imagem: ["/src/assets/img/videos/videos-1.png", "/src/assets/img/videos/"],
    route: "",
    data: new Date().toISOString(),
    categoria: "sports",
    cardType: "videos",
  },
  {
    id: 2,
    titulo: "Projeto Alpha",
    subtitulo: "Versão recomendada",
    imagem: ["/src/assets/img/videos/videos-1.png", "/src/assets/img/videos/"],
    route: "",
    data: new Date().toISOString(),
    categoria: "sports",
    cardType: "videos",
  },
];
