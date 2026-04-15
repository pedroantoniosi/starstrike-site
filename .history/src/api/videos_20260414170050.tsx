import type { ApiItem } from "../types/types";

export const videos: ApiItem[] = [
  {
    id: 1,
    titulo: "Projeto Alhpa",
    subtitulo: "Versão recomendada",
    imagem: [
      "/src/assets/img/news/skate-1.jpg",
      "/src/assets/img/news/skate-1.jpg",
    ],
    route: "",
    text: ["Feature 1", "Feature 2", "Feature 3"],
    date: new Date().toISOString(),
  },
];
