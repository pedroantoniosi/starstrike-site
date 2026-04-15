export type ApiItem = {
  id: number;
  titulo: string;
  subtitulo: string;
  imagem: string[];
  route: string;
  text?: string[];
  date?: string;
  tag?: "fmx" | "dsd|";
};
