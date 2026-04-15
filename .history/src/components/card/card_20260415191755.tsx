import React from "react";
import styles from "./index.module.css";
import type { ApiItem } from "../../types/cardTypes";

type Props = {
  item: ApiItem;
};



export default function Card({ item }: Props) {
  switch (item.cardType) {
    case "news":
      return (/* news */);

    case "videos":
      return (/* videos */);

    default:
      return null;
  }
}