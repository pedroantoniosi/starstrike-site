import React from "react";
import styles from "./index.module.css";
import type { ApiItem } from "../../types/cardTypes";

// 👇 opcional apenas nesse arquivo
type ApiItemOptional = Partial<ApiItem>;

// 👇 props corretas
type Props = {
  item: ApiItemOptional;
};

export default function CardDrinks({ item }: Props) {
  return (
    <div className={`${styles.sliderCard} flex flex-col w-full`}>
      <div className={`${styles.sliderCaption}`}>
        <h2 className="text-center text-lg text-primary font-medium">
          {item.titulo}
        </h2>
      </div>
      <img
        className="mx-auto"
        src={item.imagem?.[0]}
        alt={item.titulo}
        width={250}
      />
    </div>
  );
}
