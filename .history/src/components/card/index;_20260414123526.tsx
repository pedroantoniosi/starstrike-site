import React from "react";
import styles from "./index.module.css";
import type { ApiItem } from "../../types/types";

// 👇 opcional apenas nesse arquivo
type ApiItemOptional = Partial<ApiItem>;

// 👇 props corretas
type Props = {
  item: ApiItemOptional;
};

export default function NewsGrid({ item }: Props) {
  return (
    <div className={`${styles.card} flex flex-col rounded-2xl overflow-hidden`}>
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
  );
}
