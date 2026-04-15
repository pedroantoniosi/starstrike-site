export type ApiItem = {
  id: number;
  titulo: string;
  subtitulo: string;
  imagem: string[];
  route: string;
  text?: string[];
  date: string;
  categoria?: "Sports" | "Events" | "Gaming";
  cardType?: "videos" | "news" | "default";
};
