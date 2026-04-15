import React from 'react'
import styles from "./index.module.css"

type cardProps = {
     id: number;
  titulo: string;
  subtitulo: string;
  imagem: string[];
  route: string;
  text?: string[];
  date?: string;
}

export default function index;() {
  return (
            <div className="grid grid-cols-1 md:grid-cols-2  gap-2">
          {news.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className={`${styles.card} flex flex-col rounded-2xl overflow-hidden`}
            >
              <img
                className="w-full h-auto object-cover"
                src={item.imagem[0]}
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
                    {new Date().toLocaleDateString("pt-BR")}
                  </span>
                  <span className="font-medium text-primary text-sm">FMX</span>
                </div>
              </div>
            </div>
          ))}
        </div>
  )
}
