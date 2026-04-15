import React from "react";
import styles from "./index.module.css";
import type { ApiItem } from "../../types/types";

type Props = {
  item: ApiItem;
};

export default function Card({ item }: Props) {
  switch (item.cardType) {
    case "news":
      return <NewsLayout item={item} />;

    case "videos":
      return <VideoLayout item={item} />;

    case "default":
      return <DefaultLayout item={item} />;
  }
}
