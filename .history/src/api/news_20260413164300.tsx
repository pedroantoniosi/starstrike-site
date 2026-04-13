import type { ApiItem } from "../app/types/types";

export const news: ApiItem[] = [
  {
    titulo: "Noticias 1",
    subtitulo: "Subtitulo 1",
    imagem: "/src/assets/img/news/news-1.jpg",
    route: "https://example.com/gamma",
    text: ["Feature 1", "Feature 2", "Feature 3"],
  },
  {
    titulo: "Projeto Delta",
    subtitulo: "Outra versão com conteúdo",
    imagem: "https://via.placeholder.com/200",
    route: "https://example.com/delta",
    text: ["Item A", "Item B"],
  },
];
