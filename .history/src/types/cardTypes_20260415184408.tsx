export type ApiItem = {
  id: number;
  titulo: string;
  subtitulo: string;
  imagem: string[];
  route: string;
  text?: string[];
  date: string;
  categoria?: "sports" | "events" | "gaming";
  cardType?: "videos" | "news" | "default";
};
