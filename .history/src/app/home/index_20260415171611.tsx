import styles from "./index.module.css";
import { news } from "../../api/news";
import { Slider } from "../../components/slider";

export default function Home() {
  return (
    <div className="flex flex-col gap-4">
      <section className={`${styles.heroContainer} min-h-svh`}>
        <h2 className="bg-primary  p-2">Olá mundo</h2>
      </section>

      {/* Bebidas */}
      <section>
        <h2 className="text-center text-white text-2xl font-bold">
          Bebidas Energéticas
        </h2>
        <div className={`${styles.slider} flex .flex-col`}>
          <div className={`${styles.sliderCard} flex flex-col w-full`}>
            <div className={`${styles.sliderCaption}`}>
              <h2 className="text-center text-lg text-primary font-medium">
                StarStrike Original
              </h2>
            </div>
            <img
              className="mx-auto"
              src="/src/assets/img/drinks/starstrike-original.png"
              alt=""
              width={250}
            />
          </div>
        </div>
      </section>

      {/* Noticias */}
      <section className="p-4">
        <h2 className="text-center text-white text-2xl font-bold">
          Ultimas Noticcias
        </h2>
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
      </section>

      {/* Videos */}
      <section className="p-4">
        <h2 className="text-center text-white text-2xl font-bold">Videos</h2>
        <div className="grid grid-col-1 md:grid-col-2">
          <Slider>
            <div className="embla__slide">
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
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Veritatis officia nulla ipsa.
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
            </div>
            <div className="embla__slide">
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
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Veritatis officia nulla ipsa.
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
            </div>
            <div className="embla__slide">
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
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Veritatis officia nulla ipsa.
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
            </div>
          </Slider>
        </div>
      </section>

      {/* Eventos */}
      <section>
        <h2 className="text-center text-white text-2xl font-bold">Eventos</h2>
        <img src="/src/assets/img/bike.webp" alt="" />
      </section>

      {/* Newsletter */}
      <section className="flex flex-col justify-center content-center bg-primary min-h-[400px] flex flex-col gap-6 p-4 ">
        <h2 className="text-center font-bold text-2xl">
          Fique por dentro de tudo!
        </h2>
        <p className="text-center text-lg">
          Inscreva-se na nossa newsletter e não perca nenhuma novidade.
        </p>
        <form
          action=""
          className="flex justify-between gap-2 bg-black text-white rounded-md"
        >
          <input
            placeholder="Endereço de Email"
            type="text"
            className="p-3 w-full text-white outline-none border-none"
          />
          <button className="p-3">
            <i className="bi bi-arrow-right text-2xl text-white w-[250]"></i>
          </button>
        </form>
      </section>
    </div>
  );
}
