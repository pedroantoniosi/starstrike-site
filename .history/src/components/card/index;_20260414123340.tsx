import React from "react";
import styles from "./index.module.css";
import type { ApiItem } from "../../types/types";

// 👇 versão opcional LOCAL (não afeta outros arquivos)
type ApiItemOptional = Partial<ApiItem>;

// 👇 tipagem das props
type Props = {
  data: ApiItemOptional[];
};

export default function NewsGrid({ data }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
      {data.slice(0, 3).map((item, index) => (
        <div
          key={item.id ?? index}
          className={`${styles.card} flex flex-col rounded-2xl overflow-hidden`}
        >
          <img
            className="w-full h-auto object-cover"
            src={item.imagem?.[0] ?? ""}
            alt={item.titulo ?? "imagem"}
          />

          <div
            className={`${styles.caption} border-t-4 border-primary p-2 flex flex-col gap-2`}
          >
            <h2 className="text-white text-xl font-bold">
              {item.titulo ?? "Sem título"}
            </h2>

            <p className="text-gray-400 font-medium text-dots-2">
              {item.subtitulo ?? "Sem subtítulo"}
            </p>

            <div className="flex flex-row gap-2">
              <span className="font-medium text-primary text-sm">
                {item.date ?? new Date().toLocaleDateString("pt-BR")}
              </span>
              <span className="font-medium text-primary text-sm">FMX</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
