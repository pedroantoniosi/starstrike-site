import React from "react";
import styles from "./index.module.css";
import type { ApiItem } from "../../types/productTypes";

type Props = {
  item: ApiItem;
};

export default function Card({ item }: Props) {
  switch (item.cardType) {
    case "news":
      return (
        <div
          className={`${styles.cardNews} flex flex-col rounded-2xl overflow-hidden`}
        >
          <img
            className="w-full h-auto object-cover"
            src={item.imagem?.[0]}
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
                {item.date ?? new Date().toLocaleDateString("pt-BR")}
              </span>
              <span className="font-medium text-primary text-sm">
                {item.tag}
              </span>
            </div>
          </div>
        </div>
      );

    case "videos":
      return (
        <div
          className={`${styles.card} relative flex flex-col rounded-2xl overflow-hidden h-[600px] bg-amber-300`}
        >
          <img
            src="/src/assets/img/videos/videos-1.png"
            alt=""
            className="aboslute h-full  object-cover"
          />
          <div
            className={`${styles.caption} flex  flex-col  gap-2 absolute bottom-[0] bg-primary p-4`}
          >
            <h2 className="text-black text-xl font-bold">
              Aqui será o texto do card
            </h2>
            <p className="text-gray-800 font-medium text-dots-2">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis
              officia nulla ipsa.
            </p>
            <div className="flex flex-row gap-2 text-black">
              <span className="font-medium  text-sm">
                {new Date().toLocaleDateString("pt-BR")}
              </span>
              <span className="font-medium text-black text-sm">FMX</span>
            </div>
          </div>
          <div className="absolute  w-full h-full grid place-items-center">
            <button>
              <i className="bi bi-play-circle-fill text-white text-8xl"></i>
            </button>
          </div>
        </div>
      );

    case "default":
      return (
        <div
          className={`${styles.cardNews} flex flex-col rounded-2xl overflow-hidden`}
        >
          <img
            className="w-full h-auto object-cover"
            src={item.imagem?.[0]}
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
                {item.date ?? new Date().toLocaleDateString("pt-BR")}
              </span>
              <span className="font-medium text-primary text-sm">
                {item.tag}
              </span>
            </div>
          </div>
        </div>
      );
  }
}
