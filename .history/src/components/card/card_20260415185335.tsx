import React from "react";
import styles from "./index.module.css";
import type { ApiItem } from "../../types/cardTypes";

type Props = {
  item: ApiItem;
};

export default function Card({ item }: Props) {
  switch (item.cardType) {
    case "videos":
      return (
        <div
          className={`${styles.card} relative flex flex-col rounded-2xl overflow-hidden h-[600px] bg-amber-300`}
        >
          <img
            src={item.imagem?.[0] ?? "/fallback.jpg"}
            alt={item.titulo}
            className="absolute w-full h-full object-cover"
          />

          <div
            className={`${styles.caption} flex flex-col gap-2 absolute bottom-0 bg-primary p-4`}
          >
            <h2 className="text-black text-xl font-bold">{item.titulo}</h2>
            <p className="text-gray-800 font-medium text-dots-2">
              {item.subtitulo}
            </p>
            <div className="flex flex-row gap-2 text-black">
              <span className="font-medium text-sm">{item.data}</span>
              <span className="font-medium text-sm">{item.categoria}</span>
            </div>
          </div>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <button aria-label="Play video" className="pointer-events-auto">
              <i className="bi bi-play-circle-fill text-white text-8xl"></i>
            </button>
          </div>
        </div>
      );

    case "news":
    case "default":
      return (
        <div
          className={`${styles.cardNews} flex flex-col rounded-2xl overflow-hidden`}
        >
          <img
            className="w-full h-auto object-cover"
            src={item.imagem?.[0] ?? "/fallback.jpg"}
            alt={item.titulo}
          />
          <div
            className={`${styles.caption} border-t-4 border-primary p-2 flex flex-col gap-2`}
          >
            <h2 className="text-white text-xl font-bold">{item.titulo}</h2>
            <p className="text-gray-400 font-medium text-dots-2">
              {item.subtitulo}
            </p>
            <div className="flex flex-row gap-2">
              <span className="font-medium text-primary text-sm">
                {item.data}
              </span>
              <span className="font-medium text-primary text-sm">
                {item.categoria}
              </span>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}
