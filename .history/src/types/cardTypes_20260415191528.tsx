export type ApiItem = {
  id: number;
  titulo: string;
  subtitulo: string;
  imagem: string[];
  route: string;
  text?: string[];
  data: string;
  categoria?: "sports" | "events" | "gaming";
  cardType?: "videos" | "news" | "default";
};
