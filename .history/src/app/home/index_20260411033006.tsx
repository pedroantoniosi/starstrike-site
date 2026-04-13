import styles from "./index.module.css";
export default function Home() {
  return (
    <div className="flex flex-col gap-4">
      <section className={`${styles.heroContainer} min-h-svh`}>
        <h2 className="bg-yellow-300">Olá mundo</h2>
      </section>

      <section>
        <h2 className="text-center text-white text-2xl font-bold">
          Bebidas Energéticas
        </h2>
        <div className={`${styles.slider} flex .flex-col`}>
          <div
            className={`${styles.sliderCard} flex flex-col bg-amber-400 w-full`}
          >
            <div className={`${styles.sliderCaption}`}>
              <h2 className="text-center text-lg text-yellow-400">
                StarStrike Original
              </h2>
            </div>
            <img
              className="m-auto bg-red-600"
              src="/src/assets/starstrike-original.png"
              alt=""
              width={250}
            />
          </div>
        </div>
      </section>

      <section className="p-4">
        <h2 className="text-center text-white text-2xl font-bold">
          Ultimas Noticcias
        </h2>
        <div className="grid grid-col-1 md:grid-col-2">
          <div
            className={`${styles.card} flex flex-col rounded-2xl overflow-hidden`}
          >
            <img src="/src/assets/fmx.png" alt="" />
            <div
              className={`${styles.caption} border-t-4 border-yellow-300 p-2 flex flex-col gap-2`}
            >
              <h2 className="text-white text-xl font-bold">
                Aqui será o texto do card
              </h2>
              <p className="text-gray-400 font-medium">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Veritatis officia nulla ipsa.
              </p>
              <div className="flex flex-row ">
                <span className="font-medium text-yellow-300 text-sm">
                  {new Date().toLocaleDateString("pt-BR")}
                </span>
                <span className="font-medium text-yellow-300 text-sm">FMX</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-center text-white text-2xl font-bold">Eventos</h2>
        <img src="/src/assets/bike.webp" alt="" />
      </section>
    </div>
  );
}
